import * as assert from 'assert';
import * as vscode from 'vscode';
import { ProjectsWebviewProvider } from '../../webviewProvider';
import * as projectListModule from '../../template/project/projectlist';
import { TIME_TRACKING_STATE_KEY } from '../../timeTrackingService';
import { TimeTrackingState } from '../../types/timeTracking';
import { makeContext, makeView } from './providerTestUtils';

suite('WebviewProvider Session Deletion Tests', () => {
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
