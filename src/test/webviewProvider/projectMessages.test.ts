import * as assert from 'assert';
import * as vscode from 'vscode';
import { ProjectsWebviewProvider } from '../../webviewProvider';
import * as projectListModule from '../../template/project/projectlist';
import { makeContext, makeView } from './providerTestUtils';

suite('WebviewProvider Project Message Tests', () => {
    test('a failing "relocate project" is reported to the user instead of being lost', async () => {
        const mutableProjectList = projectListModule as unknown as { getProjectListHtml: typeof projectListModule.getProjectListHtml };
        const originalGetProjectListHtml = mutableProjectList.getProjectListHtml;
        const windowApi = vscode.window as unknown as { showOpenDialog: unknown; showErrorMessage: unknown };
        const originalOpenDialog = windowApi.showOpenDialog;
        const originalError = windowApi.showErrorMessage;

        const errors: string[] = [];
        mutableProjectList.getProjectListHtml = async () => '<div></div>';
        windowApi.showOpenDialog = async () => { throw new Error('dialog exploded'); };
        windowApi.showErrorMessage = async (message: string) => { errors.push(message); };

        const context = makeContext();
        const provider = new ProjectsWebviewProvider(context.extensionUri, context);
        try {
            const { view, send } = makeView();
            await provider.resolveWebviewView(view, {} as vscode.WebviewViewResolveContext, {} as vscode.CancellationToken);

            send({ command: 'relocateProject', projectId: 'some-project' });
            await new Promise(resolve => setTimeout(resolve, 100));

            assert.strictEqual(errors.length, 1);
            assert.ok(errors[0].includes('Failed to relocate project'));
        } finally {
            provider.dispose();
            mutableProjectList.getProjectListHtml = originalGetProjectListHtml;
            windowApi.showOpenDialog = originalOpenDialog;
            windowApi.showErrorMessage = originalError;
        }
    });
});
