import * as assert from 'assert';
import * as vscode from 'vscode';
import { Project } from '../extension';
import { addScannedProjects } from '../utils/scanForProjects';

suite('scanForProjects Tests', () => {
    const configTarget = vscode.ConfigurationTarget.Global;
    let originalProjects: Project[];

    const windowApi = vscode.window as unknown as {
        showQuickPick: unknown;
        showInformationMessage: unknown;
    };
    let originalQuickPick: unknown;
    let originalInfo: unknown;

    setup(() => {
        originalProjects = vscode.workspace.getConfiguration('awesomeProjects').get<Project[]>('projects') || [];
        originalQuickPick = windowApi.showQuickPick;
        originalInfo = windowApi.showInformationMessage;
        windowApi.showInformationMessage = async () => undefined;
    });

    teardown(async () => {
        windowApi.showQuickPick = originalQuickPick;
        windowApi.showInformationMessage = originalInfo;
        await vscode.workspace.getConfiguration('awesomeProjects').update('projects', originalProjects, configTarget);
    });

    test('addScannedProjects keeps project changes made while the selection dialog was open', async () => {
        const config = vscode.workspace.getConfiguration('awesomeProjects');
        const existing: Project = { id: 'existing-id', name: 'Existing', path: '/tmp/awesome-existing' };
        await config.update('projects', [existing], configTarget);

        windowApi.showQuickPick = async (items: unknown[]) => {
            // e.g. a running timer books time on the project while the user is still choosing
            await vscode.workspace.getConfiguration('awesomeProjects')
                .update('projects', [{ ...existing, timeSpentSeconds: 120 }], configTarget);
            return [items[0]];
        };

        await addScannedProjects([{ path: '/tmp/awesome-new-project', group: '' }]);

        const result = vscode.workspace.getConfiguration('awesomeProjects').get<Project[]>('projects') || [];
        assert.strictEqual(result.length, 2);
        assert.strictEqual(result.find(p => p.id === 'existing-id')?.timeSpentSeconds, 120);
        assert.ok(result.some(p => p.path === '/tmp/awesome-new-project'));
    });
});
