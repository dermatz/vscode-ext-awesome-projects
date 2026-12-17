import * as assert from 'assert';
import * as vscode from 'vscode';
import * as path from 'path';
import { ProjectsWebviewProvider } from '../../webviewProvider';
import * as projectListModule from '../../template/project/projectlist';
import { TIME_TRACKING_STATE_KEY } from '../../timeTrackingService';
import { TimeTrackingState } from '../../types/timeTracking';

suite('WebviewProvider Session Deletion Tests', () => {
    function makeContext(store: Record<string, unknown>): vscode.ExtensionContext {
        const root = path.join(__dirname, '../../..');
        return {
            extensionUri: vscode.Uri.file(root),
            extensionPath: root,
            subscriptions: [],
            globalState: {
                get: (key: string, defaultValue?: unknown) => (key in store ? store[key] : defaultValue),
                update: (key: string, value: unknown) => {
                    store[key] = value;
                    return Promise.resolve();
                },
                setKeysForSync: () => {}
            }
        } as unknown as vscode.ExtensionContext;
    }

    function makeView(): { view: vscode.WebviewView; send: (message: unknown) => void } {
        let handler: ((message: unknown) => void) | undefined;
        const view = {
            webview: {
                html: '',
                options: {},
                onDidReceiveMessage: (cb: (message: unknown) => void) => {
                    handler = cb;
                    return { dispose: () => {} };
                },
                postMessage: () => Promise.resolve(true)
            },
            onDidChangeVisibility: () => ({ dispose: () => {} }),
            onDidDispose: () => ({ dispose: () => {} }),
            visible: true
        } as unknown as vscode.WebviewView;
        return { view, send: message => handler?.(message) };
    }

    test('confirming the delete dialog removes the session', async () => {
        const store: Record<string, unknown> = {};
        const now = new Date().toISOString();
        const state: TimeTrackingState = {
            sessionsByProject: {
                'proj-1': [{
                    id: 'session-1',
                    projectId: 'proj-1',
                    title: 'Finished work',
                    startTime: now,
                    endTime: now,
                    durationSeconds: 60,
                    branchLog: [],
                    createdAt: now,
                    updatedAt: now
                }]
            }
        };
        store[TIME_TRACKING_STATE_KEY] = state;

        const mutableProjectList = projectListModule as unknown as { getProjectListHtml: typeof projectListModule.getProjectListHtml };
        const originalGetProjectListHtml = mutableProjectList.getProjectListHtml;
        const originalWarning = vscode.window.showWarningMessage;
        const originalInfo = vscode.window.showInformationMessage;
        mutableProjectList.getProjectListHtml = async () => '<div></div>';
        (vscode.window as unknown as { showWarningMessage: () => Promise<string> }).showWarningMessage = async () => 'Delete';
        (vscode.window as unknown as { showInformationMessage: () => Promise<undefined> }).showInformationMessage = async () => undefined;

        const context = makeContext(store);
        const provider = new ProjectsWebviewProvider(context.extensionUri, context);
        try {
            const { view, send } = makeView();
            await provider.resolveWebviewView(view, {} as vscode.WebviewViewResolveContext, {} as vscode.CancellationToken);

            send({ command: 'confirmDeleteTimeTrackingSession', sessionId: 'session-1' });
            await new Promise(resolve => setTimeout(resolve, 200));

            assert.strictEqual(provider.timeTrackingService.getSessionsByProject('proj-1').length, 0);
        } finally {
            provider.dispose();
            mutableProjectList.getProjectListHtml = originalGetProjectListHtml;
            (vscode.window as unknown as { showWarningMessage: typeof originalWarning }).showWarningMessage = originalWarning;
            (vscode.window as unknown as { showInformationMessage: typeof originalInfo }).showInformationMessage = originalInfo;
        }
    });
});
