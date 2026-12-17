import * as vscode from 'vscode';
import { Project } from './extension';
import { loadResourceFile } from './template/utils/resourceLoader';
import { getHeaderHtml } from './template/webview/header';
import { getFooterHtml } from './template/webview/footer';
import { getProjectListHtml } from './template/project/projectlist';
import { scanForGitProjects, addScannedProjects } from './utils/scanForProjects';
import { openProjectInNewWindow, openUrl, openRemoteProject } from './template/project/utils/projectOpener';
import { WebviewMessage } from './types/webviewMessages';
import { getProjectId } from './template/project/utils/project-id';
import { getTablerIconSvg } from './template/project/utils/tablerIcons';
import { escHtml } from './template/utils/escaping';
import { TimeTrackingService } from './timeTrackingService';

import * as path from 'path';

/**
 * Project Components
 */

export class ProjectsWebviewProvider implements vscode.WebviewViewProvider {
    public static readonly viewType = 'awesomeProjectsView';
    private _view?: vscode.WebviewView;
    private _disposables: vscode.Disposable[] = [];
    private _viewDisposables: vscode.Disposable[] = [];
    private _messageHandlers: ((message: WebviewMessage) => void)[] = [];
    private _isFirstLoad: boolean = true;
    private _cachedCss: string = '';
    private _cachedHeaderHtml: string = '';
    private _cachedFooterHtml: string = '';
    private _cssLoaded: boolean = false;
    private _headerLoaded: boolean = false;
    private _footerLoaded: boolean = false;
    private _cachedConfiguration?: vscode.WorkspaceConfiguration;
    private _configurationLoaded: boolean = false;
    private _suppressRefresh: boolean = false;
    private _lastActiveSessionId?: string;
    public readonly timeTrackingService: TimeTrackingService;

    constructor(
        private readonly _extensionUri: vscode.Uri,
        private readonly _context: vscode.ExtensionContext
    ) {
        this.timeTrackingService = new TimeTrackingService(_context);
        this._disposables.push(this.timeTrackingService);
        this._disposables.push(
            vscode.workspace.onDidChangeConfiguration(e => {
                if (e.affectsConfiguration('awesomeProjects.timeTracking.badgeEnabled')) {
                    this._updateTimerBadge();
                }
                if (e.affectsConfiguration('awesomeProjects.projects') ||
                    e.affectsConfiguration('awesomeProjects.groups.sortOrder') ||
                    e.affectsConfiguration('awesomeProjects.groups.groupBy') ||
                    e.affectsConfiguration('awesomeProjects.appearance.quickActionButtonDisplay') ||
                    e.affectsConfiguration('awesomeProjects.groupSortOrder') ||
                    e.affectsConfiguration('awesomeProjects.quickActionButtonDisplay') ||
                    e.affectsConfiguration('awesomeProjects.projects.hideMissing')) {
                    this._configurationLoaded = false;
                    this._cachedConfiguration = undefined;
                    const hideMissing = vscode.workspace.getConfiguration('awesomeProjects').get<boolean>('projects.hideMissing') ?? false;
                    vscode.commands.executeCommand('setContext', 'awesomeProjects.hideMissing', hideMissing);
                    if (!this._suppressRefresh) {
                        this.refresh();
                    }
                }
            })
        );
    }

    public getView(): vscode.WebviewView | undefined {
        return this._view;
    }

    private _setupWebviewListeners(webviewView: vscode.WebviewView): void {
        // The view can be resolved again (e.g. after it was moved or closed); never keep listeners of the old one
        this._disposeViewListeners();
        this._viewDisposables.push(
            webviewView.webview.onDidReceiveMessage(message => {
                this._handleWebviewMessage(message);
            }),
            this.timeTrackingService.onDidChangeTimer(async () => {
                this._updateTimerBadge();
                await this._postTimeTrackingState();
            }),
            this.timeTrackingService.onDidChangeUiTimer(async () => {
                // The per-second display update is pointless while the sidebar is hidden
                if (!this._view?.visible) {
                    return;
                }
                await this._postTimeTrackingState();
            }),
            webviewView.onDidDispose(() => {
                if (this._view === webviewView) {
                    this._view = undefined;
                    this._lastActiveSessionId = undefined;
                }
                this._disposeViewListeners();
            })
        );
        this._updateTimerBadge();
    }

    private _disposeViewListeners(): void {
        this._viewDisposables.forEach(d => d.dispose());
        this._viewDisposables = [];
    }

    private _updateTimerBadge(): void {
        if (!this._view) {
            return;
        }
        const enabled = vscode.workspace.getConfiguration('awesomeProjects').get<boolean>('timeTracking.badgeEnabled', true);
        const isRunning = enabled && !!this.timeTrackingService.getActiveSession();
        if (isRunning === !!this._view.badge) {
            return;
        }
        this._view.badge = isRunning ? { value: 1, tooltip: 'Time tracking is running' } : undefined;
    }

    private _getLoadDelay(): number {
        const debugDelay = process.env.AWESOME_PROJECTS_DEBUG_SLOW_LOAD
            ? parseInt(process.env.AWESOME_PROJECTS_DEBUG_SLOW_LOAD, 10)
            : 100;
        return isNaN(debugDelay) ? 100 : Math.max(100, debugDelay);
    }

    private _getLoadingHtml(): string {
        return `
            <!DOCTYPE html>
            <html>
            <head>
                <style>${this._cachedCss}</style>
            </head>
            <body class="loading-view">
                ${this._cachedHeaderHtml}
                <main class="loading-content">
                    <div class="loading-brand"></div>
                    <div class="loading-title">Loading projects<span class="loading-dots"></span></div>
                    <div class="loading-skeletons">
                        <div class="loading-skeleton"></div>
                        <div class="loading-skeleton"></div>
                        <div class="loading-skeleton"></div>
                    </div>
                </main>
            </body>
            </html>
        `;
    }

    public async resolveWebviewView(
        webviewView: vscode.WebviewView,
        _context: vscode.WebviewViewResolveContext,
        _token: vscode.CancellationToken,
    ): Promise<void> {
        this._view = webviewView;
        webviewView.webview.options = {
            enableScripts: true,
            localResourceRoots: [this._extensionUri]
        };

        // Preload static resources (CSS, header, footer) so that CSS is loaded at least once during initialization.
        // This also ensures tests observing CSS load count during resolveWebviewView can detect the initial load.
        await this._loadStaticResources();

        if (this._isFirstLoad) {
            webviewView.webview.html = this._getLoadingHtml();
            const loadDelay = this._getLoadDelay();

            setTimeout(async () => {
                if (this._view !== webviewView) {
                    return;
                }
                const html = await this._getHtmlForWebview();
                if (this._view !== webviewView) {
                    return;
                }
                webviewView.webview.html = html;
                this._isFirstLoad = false;
            }, loadDelay);
        } else {
            webviewView.webview.html = await this._getHtmlForWebview();
        }

        this._setupWebviewListeners(webviewView);
    }


    private _handleWebviewMessage(message: WebviewMessage): void {
        // Forward all messages to message handlers first
        this.handleMessage(message);

        const handler = this._messageHandlerMap.get(message.command);
        if (handler) {
            handler.call(this, message);
        }
    }

    private readonly _messageHandlerMap = new Map<string, (message: WebviewMessage) => void | Promise<void>>([
        ['addProject', this._handleProjectLifecycleMessage],
        ['addRemoteProject', this._handleProjectLifecycleMessage],
        ['updateProject', this._handleProjectLifecycleMessage],
        ['previewIcon', this._handleProjectLifecycleMessage],
        ['relocateProject', this._handleProjectLifecycleMessage],
        ['sortProjects', this._handleProjectLifecycleMessage],
        ['scanProjects', this._handleProjectLifecycleMessage],
        ['openProject', this._handleProjectOpenMessage],
        ['openProjectNewWindow', this._handleProjectOpenMessage],
        ['openRemoteProject', this._handleProjectOpenMessage],
        ['openWorkspace', this._handleProjectOpenMessage],
        ['projectSelected', this._handleProjectOpenMessage],
        ['showInFileManager', this._handleProjectOpenMessage],
        ['openInTerminal', this._handleProjectOpenMessage],
        ['openUrl', this._handleProjectOpenMessage],
        ['startTimeTracking', this._handleTimeTrackingSessionMessage],
        ['stopTimeTracking', this._handleTimeTrackingSessionMessage],
        ['getTimeTrackingState', this._handleTimeTrackingSessionMessage],
        ['openTimeTrackingReport', this._handleTimeTrackingSessionMessage],
        ['updateTimeTrackingSession', this._handleTimeTrackingEditMessage],
        ['confirmDeleteTimeTrackingSession', this._handleTimeTrackingEditMessage],
        ['deleteTimeTrackingSession', this._handleTimeTrackingEditMessage],
        ['clearTimeTracking', this._handleTimeTrackingEditMessage],
        ['toggleGroupCollapse', this._handleGroupMessage]
    ]);

    private async _addProjectFromDialog(): Promise<void> {
        const folderUri = await vscode.window.showOpenDialog({ canSelectFolders: true, canSelectMany: false });
        if (!folderUri || !folderUri[0]) {
            return;
        }
        try {
            const projectPath = folderUri[0].fsPath;
            const configuration = this.getCachedConfiguration();
            const projects: Project[] = configuration.get('projects') || [];

            const name = await vscode.window.showInputBox({
                prompt: 'Enter project name',
                value: path.basename(projectPath)
            }) || path.basename(projectPath) || '';

            const newProject: Project = {
                id: getProjectId({ path: projectPath, name, color: null } as Project),
                path: projectPath,
                name,
                color: null
            };

            await configuration.update(
                'projects',
                [...projects, newProject],
                vscode.ConfigurationTarget.Global
            );

            // Invalidate cache after update
            this._configurationLoaded = false;
            this._cachedConfiguration = undefined;
            const updatedProjects = this.getCachedConfiguration().get<Project[]>('projects');
            if (updatedProjects?.some(p => p.path === newProject.path)) {
                this.refresh();
            } else {
                throw new Error('Failed to save project to settings');
            }
        } catch (error) {
            vscode.window.showErrorMessage(`Failed to add project: ${error}`);
        }
    }

    private async _scanProjectsFromDialog(): Promise<void> {
        const folderUri = await vscode.window.showOpenDialog({
            canSelectFolders: true,
            canSelectMany: false,
            title: 'Select folder to scan for Git projects'
        });
        if (!folderUri || !folderUri[0]) {
            return;
        }
        try {
            this._setLoading(true);
            const config = this.getCachedConfiguration();
            const scanDepth = config.get<number>('scan.depth', 5);
            const excludePatterns = config.get<string[]>('scan.excludePatterns', ['node_modules', 'vendor', 'dist', 'build']);
            const projects = await scanForGitProjects(folderUri[0].fsPath, scanDepth, excludePatterns);
            await addScannedProjects(projects);
            this.refresh();
        } catch (error) {
            vscode.window.showErrorMessage(`Failed to scan for projects: ${error}`);
        } finally {
            this._setLoading(false);
        }
    }

    private async _handleProjectLifecycleMessage(message: WebviewMessage): Promise<void> {
        switch (message.command) {
            case 'addProject':
                await this._addProjectFromDialog();
                break;
            case 'addRemoteProject':
                vscode.commands.executeCommand('awesome-projects.addRemoteProject');
                break;
            case 'updateProject':
                if (message.projectId !== undefined && message.updates !== undefined) {
                    this._updateProject(message.projectId, message.updates);
                }
                break;
            case 'previewIcon':
                if (message.projectId !== undefined && message.iconName !== undefined) {
                    this._previewIcon(message.projectId, message.iconName);
                }
                break;
            case 'relocateProject':
                this._relocateProject(message.projectId!);
                break;
            case 'sortProjects':
                if (message.sortedProjectIds !== undefined) {
                    this._sortProjectsByIds(message.sortedProjectIds);
                }
                break;
            case 'scanProjects':
                await this._scanProjectsFromDialog();
                break;
        }
    }

    private readonly _openMessageHandlers = new Map<string, (message: WebviewMessage) => void>([
        ['openProject', m => { if (m.projectPath !== undefined) { openProjectInNewWindow(m.projectPath); } }],
        ['openProjectNewWindow', m => { if (m.projectPath !== undefined) { openProjectInNewWindow(m.projectPath, true); } }],
        ['openRemoteProject', m => { if (m.remoteUrl !== undefined) { openRemoteProject(m.remoteUrl, m.forceNewWindow ?? false); } }],
        ['openWorkspace', m => { if (m.projectPath !== undefined) { openProjectInNewWindow(m.projectPath); } }],
        ['projectSelected', m => { vscode.window.showInformationMessage(`Project selected: ${m.path}`); }],
        ['showInFileManager', m => { if (m.project?.path) { vscode.commands.executeCommand('revealFileInOS', vscode.Uri.file(m.project.path)); } }],
        ['openInTerminal', m => { if (m.projectPath !== undefined) { const terminal = vscode.window.createTerminal({ cwd: m.projectPath, name: path.basename(m.projectPath) }); terminal.show(); } }],
        ['openUrl', m => { if (m.url !== undefined) { openUrl(m.url); } }]
    ]);

    private _handleProjectOpenMessage(message: WebviewMessage): void {
        const handler = this._openMessageHandlers.get(message.command);
        if (handler) {
            handler(message);
        }
    }

    private async _handleTimeTrackingSessionMessage(message: WebviewMessage): Promise<void> {
        switch (message.command) {
                        case 'startTimeTracking':
                                if (message.projectId && message.projectPath) {
                                    try {
                                        await this.timeTrackingService.startSession(
                                            message.projectId,
                                            message.projectPath,
                                            message.sessionTitle
                                        );
                                        vscode.window.showInformationMessage('Timer started');
                                    } catch (error) {
                                        vscode.window.showErrorMessage(`Failed to start timer: ${error}`);
                                    }
                                }
                                break;
                            case 'stopTimeTracking':
                                try {
                                    const stopped = await this.timeTrackingService.stopSession();
                                    if (stopped) {
                                        const minutes = Math.ceil(stopped.durationSeconds / 60);
                                        vscode.window.showInformationMessage(
                                            `Timer stopped: ${minutes} min on ${stopped.title}`
                                        );
                                    }
                                } catch (error) {
                                    vscode.window.showErrorMessage(`Failed to stop timer: ${error}`);
                                }
                                break;
                            case 'getTimeTrackingState':
                                void this._postTimeTrackingState();
                                break;
                            case 'openTimeTrackingReport':
                                vscode.commands.executeCommand('awesome-projects.openTimeTrackingReport', {
                                    reportPeriod: message.reportPeriod,
                                    customStartDate: message.customStartDate,
                                    customEndDate: message.customEndDate
                                });
                                break;
        }
    }

    private readonly _editMessageHandlers = new Map<string, (message: WebviewMessage) => Promise<void>>([
        ['updateTimeTrackingSession', async m => {
            if (m.sessionId) {
                try {
                    await this.timeTrackingService.updateSession(m.sessionId, {
                        title: m.sessionTitle,
                        description: m.sessionDescription,
                        startTime: m.sessionStartTime,
                        endTime: m.sessionEndTime,
                        durationSeconds: m.sessionDurationSeconds
                    });
                    this.refresh();
                } catch (error) {
                    vscode.window.showErrorMessage(`Failed to update session: ${error}`);
                }
            }
        }],
        ['confirmDeleteTimeTrackingSession', async m => {
            if (m.sessionId) {
                try {
                    const state = this.timeTrackingService.getState();
                    const sessionToDelete = Object.values(state.sessionsByProject)
                        .flat()
                        .find(s => s.id === m.sessionId);

                    const title = sessionToDelete?.title || 'this session';
                    const confirm = await vscode.window.showWarningMessage(
                        `Delete session "${title}"? This cannot be undone.`,
                        { modal: true },
                        'Delete'
                    );
                    if (confirm === 'Delete') {
                        await this._handleTimeTrackingEditMessage({ command: 'deleteTimeTrackingSession', sessionId: m.sessionId });
                    }
                } catch (error) {
                    vscode.window.showErrorMessage(`Failed to delete session: ${error}`);
                }
            }
        }],
        ['deleteTimeTrackingSession', async m => {
            if (m.sessionId) {
                try {
                    const deleted = await this.timeTrackingService.deleteSession(m.sessionId);
                    if (deleted) {
                        this.refresh();
                        const undo = 'Undo';
                        const selection = await vscode.window.showInformationMessage(
                            `Deleted session: ${deleted.title}`,
                            undo
                        );
                        if (selection === undo) {
                            await this.timeTrackingService.addSession(deleted.projectId, {
                                title: deleted.title,
                                description: deleted.description,
                                startTime: deleted.startTime,
                                endTime: deleted.endTime,
                                durationSeconds: deleted.durationSeconds,
                                branch: deleted.branchLog.map(b => b.branch).join(' → ')
                            });
                            this.refresh();
                        }
                    }
                } catch (error) {
                    vscode.window.showErrorMessage(`Failed to delete session: ${error}`);
                }
            }
        }],
        ['clearTimeTracking', async m => {
            if (m.projectId) {
                try {
                    const confirm = 'Delete all';
                    const selection = await vscode.window.showWarningMessage(
                        `Delete all time tracking sessions for this project? This cannot be undone.`,
                        { modal: true },
                        confirm
                    );
                    if (selection === confirm) {
                        const clearedCount = await this.timeTrackingService.clearAllSessions(m.projectId);
                        vscode.window.showInformationMessage(`Cleared ${clearedCount} time tracking sessions.`);
                        this.refresh();
                    }
                } catch (error) {
                    vscode.window.showErrorMessage(`Failed to clear sessions: ${error}`);
                }
            }
        }]
    ]);

    private async _handleTimeTrackingEditMessage(message: WebviewMessage): Promise<void> {
        const handler = this._editMessageHandlers.get(message.command);
        if (handler) {
            await handler.call(this, message);
        }
    }

    private async _handleGroupMessage(message: WebviewMessage): Promise<void> {
        switch (message.command) {
                        case 'toggleGroupCollapse':
                                if (message.groupName !== undefined && message.isCollapsed !== undefined) {
                                    const collapsedGroups = this._context.globalState.get<Record<string, boolean>>('collapsedGroups', {});
                                    if (message.isCollapsed) {
                                        collapsedGroups[message.groupName] = true;
                                    } else {
                                        delete collapsedGroups[message.groupName];
                                    }
                                    await this._context.globalState.update('collapsedGroups', collapsedGroups);
                                }
                                break;
        }
    }

    public onDidReceiveMessage(handler: (message: WebviewMessage) => void): vscode.Disposable {
        this._messageHandlers.push(handler);
        return {
            dispose: () => {
                const index = this._messageHandlers.indexOf(handler);
                if (index !== -1) {
                    this._messageHandlers.splice(index, 1);
                }
            }
        };
    }

    private handleMessage(message: WebviewMessage): void {
        if (!message || typeof message !== 'object' || !message.command) {
            return;
        }
        this._messageHandlers.forEach(handler => handler(message));
    }

    private async _updateProject(projectId: string, updates: Partial<Project>) {
        try {
            const configuration = this.getCachedConfiguration();
            const projects = [...(configuration.get<Project[]>('projects') || [])];
            const projectIndex = projects.findIndex(p => getProjectId(p) === projectId);

            if (projectIndex !== -1) {
                // Normalize path if it's being updated
                if (updates.path) {
                    updates.path = path.normalize(updates.path);
                }

                projects[projectIndex] = {
                    ...projects[projectIndex],
                    ...updates,
                };

                await configuration.update('projects', projects, vscode.ConfigurationTarget.Global);
                // Invalidate cache after update
                this._configurationLoaded = false;
                this._cachedConfiguration = undefined;
                this.refresh();
            }
        } catch (error) {
            vscode.window.showErrorMessage(`Failed to update project: ${error}`);
        }
    }

    private _previewIcon(projectId: string, iconName: string) {
        const svg = getTablerIconSvg(this._context, iconName);
        const html = svg ?? escHtml(iconName);
        this._view?.webview.postMessage({
            command: 'updateIconPreview',
            projectId,
            iconHtml: html
        });
    }

    private async _relocateProject(projectId: string) {
        try {
            const folderUri = await vscode.window.showOpenDialog({
                canSelectFolders: true,
                canSelectMany: false,
                title: 'Select new folder location for this project'
            });
            if (!folderUri || !folderUri[0]) { return; }

            const newPath = folderUri[0].fsPath;
            const configuration = this.getCachedConfiguration();
            const projects = [...(configuration.get<Project[]>('projects') || [])];
            const project = projects.find(p => getProjectId(p) === projectId);
            if (!project) { return; }

            // Auto-detect group from new path: find common root with other projects
            const otherPaths = projects.filter(p => getProjectId(p) !== projectId).map(p => p.path);
            let newGroup: string | undefined;
            if (otherPaths.length > 0) {
                const allPaths = [...otherPaths, newPath];
                const dirParts = allPaths.map(p => path.dirname(p).split(path.sep));
                const first = dirParts[0];
                let commonLength = 0;
                for (let i = 0; i < first.length; i++) {
                    if (dirParts.every(p => p[i] === first[i])) { commonLength = i + 1; } else { break; }
                }
                const commonRoot = first.slice(0, commonLength).join(path.sep);
                const relative = path.relative(commonRoot, newPath);
                const parts = relative.split(path.sep);
                newGroup = parts.length > 1 ? parts[0] : undefined;
            }

            await this._updateProject(projectId, {
                path: newPath,
                group: newGroup ?? project.group
            });
        } catch (error) {
            vscode.window.showErrorMessage(`Failed to relocate project: ${error}`);
        }
    }

    private async _sortProjectsByIds(sortedProjectIds: string[]) {
        try {
            const configuration = this.getCachedConfiguration();
            const projects = configuration.get<Project[]>('projects') || [];

            const sorted: Project[] = [];
            for (const id of sortedProjectIds) {
                const project = projects.find(p => (p.id ?? '') === id);
                if (project) {
                    sorted.push(project);
                }
            }
            for (const project of projects) {
                if (!sortedProjectIds.includes(project.id ?? '')) {
                    sorted.push(project);
                }
            }

            await configuration.update('projects', sorted, vscode.ConfigurationTarget.Global);
            this._configurationLoaded = false;
            this._cachedConfiguration = undefined;
            this.refresh();
        } catch (error) {
            vscode.window.showErrorMessage(`Failed to sort projects: ${error}`);
        }
    }

    private _setLoading(isLoading: boolean) {
        if (this._view) {
            this._view.webview.postMessage({ command: 'setLoading', isLoading });
        }
    }

    public async refresh() {
        if (this._view) {
            this._view.webview.html = await this._getHtmlForWebview();
        }
    }

    private async _postTimeTrackingState(): Promise<void> {
        if (!this._view) {
            return;
        }
        const active = this.timeTrackingService.getActiveSession();
        const activeSessionFull = active
            ? this.timeTrackingService.getActiveSessionFull()
            : undefined;
        const activeSession = active && activeSessionFull
            ? { ...activeSessionFull, lastTickAt: active.lastTickAt, accumulatedSeconds: active.accumulatedSeconds }
            : undefined;
        const activeSessionId = activeSession?.id;

        if (activeSessionId !== this._lastActiveSessionId) {
            this._lastActiveSessionId = activeSessionId;
            this._view.webview.html = await this._getHtmlForWebview();
            return;
        }

        this._view.webview.postMessage({
            command: 'timeTrackingState',
            activeSession
        });
    }

    public invalidateCache() {
        this._configurationLoaded = false;
        this._cachedConfiguration = undefined;
    }

    public dispose() {
        this._disposeViewListeners();
        while (this._disposables.length) {
            const disposable = this._disposables.pop();
            if (disposable) {
                disposable.dispose();
            }
        }
    }

    /**
     * Get cached configuration to avoid repeated calls to workspace.getConfiguration
     */
    public getCachedConfiguration(): vscode.WorkspaceConfiguration {
        if (!this._configurationLoaded || !this._cachedConfiguration) {
            this._cachedConfiguration = vscode.workspace.getConfiguration('awesomeProjects');
            this._configurationLoaded = true;
        }
        return this._cachedConfiguration;
    }

    /**
     * Loads static resources (CSS, header, footer) only once
     * @private
     */
    private async _loadStaticResources(): Promise<void> {
        // Load CSS only once
        if (!this._cssLoaded) {
            try {
                let cssContent = '';
                try {
                    cssContent = await loadResourceFile(this._context, 'dist/css/webview.css');
                } catch {
                    // Fallback to src directory
                    cssContent = await loadResourceFile(this._context, 'src/css/webview.css');
                }
                this._cachedCss = cssContent;
                this._cssLoaded = true;
            } catch (error) {
                console.error('Failed to load CSS:', error);
                // Don't mark as loaded if CSS couldn't be loaded
                // this._cssLoaded = true;
            }
        }

        // Load header only once
        if (!this._headerLoaded) {
            try {
                this._cachedHeaderHtml = await getHeaderHtml(this._context);
                this._headerLoaded = true;
            } catch (error) {
                console.error('Failed to load header HTML:', error);
                // Don't mark as loaded if header couldn't be loaded
            }
        }

        // Load footer only once
        if (!this._footerLoaded) {
            try {
                this._cachedFooterHtml = await getFooterHtml(this._context);
                this._footerLoaded = true;
            } catch (error) {
                console.error('Failed to load footer HTML:', error);
                // Don't mark as loaded if footer couldn't be loaded
            }
        }
    }

    private async _getBodyClass(): Promise<string> {
        const config = this.getCachedConfiguration();
        const quickActionDisplay = config.get<string>('appearance.quickActionButtonDisplay')
            ?? config.get<string>('quickActionButtonDisplay', 'hover');
        return quickActionDisplay === 'hidden'
            ? 'hide-quick-action-buttons'
            : quickActionDisplay === 'hover'
                ? 'hover-quick-action-buttons'
                : '';
    }

    private _getVsCodeApiScript(): string {
        return `
            const vscode = acquireVsCodeApi();
            window.vscodeApi = vscode;
        `;
    }

    private _getThemeColorScript(): string {
        return `
            function applyThemeColorInputs() {
                document.querySelectorAll('.project-color-input').forEach(input => {
                    if (input.getAttribute('data-uses-theme-color') === 'true') {
                        const themeColor = getComputedStyle(document.documentElement)
                            .getPropertyValue('--vscode-list-activeSelectionBackground')
                            .trim();
                        if (themeColor.startsWith('rgb')) {
                            const rgb = themeColor.match(/\d+/g);
                            if (rgb && rgb.length === 3) {
                                const hex = '#' + rgb.map(x => parseInt(x).toString(16).padStart(2, '0')).join('');
                                input.value = hex;
                            }
                        } else if (themeColor.startsWith('#')) {
                            input.value = themeColor;
                        }
                    }
                });
            }
        `;
    }

    private _getDropdownBehaviorScript(): string {
        return `
            function setupDropdownBehavior() {
                document.addEventListener('click', (event) => {
                    if (!event.target.closest('.project-item-wrapper')) {
                        document.querySelectorAll('.settings-dropdown.show').forEach(el => {
                            el.classList.remove('show');
                            el.previousElementSibling.classList.remove('active');
                        });
                    }
                });

                document.querySelectorAll('.settings-dropdown').forEach(dropdown => {
                    dropdown.addEventListener('click', (event) => {
                        event.stopPropagation();
                    });
                });
            }
        `;
    }

    private _getWindowMessageScript(): string {
        return `
            function handleWindowMessage(event, loadingSpinner, loadingBackdrop) {
                const message = event.data;
                if (message.command === 'setLoading') {
                    if (message.isLoading) {
                        loadingBackdrop?.classList.remove('hidden');
                        loadingSpinner?.classList.remove('hidden');
                    } else {
                        loadingBackdrop?.classList.add('hidden');
                        loadingSpinner?.classList.add('hidden');
                    }
                } else if (message.command === 'updateIconPreview') {
                    if (typeof updateIconPreview === 'function') {
                        updateIconPreview(message.projectId, message.iconHtml);
                    }
                } else if (message.command === 'timeTrackingState') {
                    if (typeof updateTimeTrackingDisplay === 'function') {
                        updateTimeTrackingDisplay(message);
                    }
                }
            }
        `;
    }

    private _getDomReadyScript(): string {
        return `
            document.addEventListener('DOMContentLoaded', () => {
                const loadingSpinner = document.getElementById('loading-spinner');
                const loadingBackdrop = document.getElementById('loading-backdrop');

                applyThemeColorInputs();
                setupDropdownBehavior();

                window.addEventListener('message', event => {
                    handleWindowMessage(event, loadingSpinner, loadingBackdrop);
                });
            });
        `;
    }

    private _getClientScript(): string {
        return [
            this._getVsCodeApiScript(),
            this._getThemeColorScript(),
            this._getDropdownBehaviorScript(),
            this._getWindowMessageScript(),
            this._getDomReadyScript()
        ].join('\n');
    }

    private async _getHtmlForWebview(): Promise<string> {
        await this._loadStaticResources();

        const currentWorkspace = vscode.workspace.workspaceFolders?.[0]?.uri.fsPath || '';
        const collapsedGroups = this._context.globalState.get<Record<string, boolean>>('collapsedGroups', {});
        const projectListHtml = await getProjectListHtml(
            this._context,
            currentWorkspace,
            this.getCachedConfiguration(),
            collapsedGroups,
            this.timeTrackingService
        );
        const bodyClass = await this._getBodyClass();
        const clientScript = this._getClientScript();

        return `<!DOCTYPE html>
            <html>
            <head>
                <style>${this._cachedCss}</style>
                <script>${clientScript}</script>
            </head>
            <body class="${bodyClass}">
                ${this._cachedHeaderHtml}
                <div class="projects-wrapper">
                    <div id="loading-backdrop" class="loading-backdrop hidden">
                        <div id="loading-spinner" class="loading-spinner"></div>
                    </div>
                    ${projectListHtml}
                </div>
                ${this._cachedFooterHtml}
            </body>
            </html>`;
    }
}
