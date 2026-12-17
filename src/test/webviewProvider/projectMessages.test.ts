import * as assert from 'assert';
import * as vscode from 'vscode';
import { ProjectsWebviewProvider } from '../../webviewProvider';
import * as projectListModule from '../../template/project/projectlist';
import { Project } from '../../extension';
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

    suite('adding a project from the sidebar', () => {
        const configTarget = vscode.ConfigurationTarget.Global;
        const projectFolder = vscode.Uri.file('/tmp/awesome-sidebar-add');
        const windowApi = vscode.window as unknown as {
            showOpenDialog: unknown;
            showInputBox: unknown;
            showErrorMessage: unknown;
        };
        const mutableProjectList = projectListModule as unknown as { getProjectListHtml: typeof projectListModule.getProjectListHtml };
        let original: { openDialog: unknown; inputBox: unknown; error: unknown; projectList: typeof projectListModule.getProjectListHtml; projects: Project[] };
        let errors: string[];

        setup(async () => {
            original = {
                openDialog: windowApi.showOpenDialog,
                inputBox: windowApi.showInputBox,
                error: windowApi.showErrorMessage,
                projectList: mutableProjectList.getProjectListHtml,
                projects: vscode.workspace.getConfiguration('awesomeProjects').get<Project[]>('projects') || []
            };
            errors = [];
            mutableProjectList.getProjectListHtml = async () => '<div></div>';
            windowApi.showOpenDialog = async () => [projectFolder];
            windowApi.showErrorMessage = async (message: string) => { errors.push(message); };
            await vscode.workspace.getConfiguration('awesomeProjects').update('projects', [], configTarget);
        });

        teardown(async () => {
            windowApi.showOpenDialog = original.openDialog;
            windowApi.showInputBox = original.inputBox;
            windowApi.showErrorMessage = original.error;
            mutableProjectList.getProjectListHtml = original.projectList;
            await vscode.workspace.getConfiguration('awesomeProjects').update('projects', original.projects, configTarget);
        });

        async function sendAddProject(): Promise<Project[]> {
            const context = makeContext();
            const provider = new ProjectsWebviewProvider(context.extensionUri, context);
            try {
                const { view, send } = makeView();
                await provider.resolveWebviewView(view, {} as vscode.WebviewViewResolveContext, {} as vscode.CancellationToken);
                send({ command: 'addProject' });
                await new Promise(resolve => setTimeout(resolve, 400));
            } finally {
                provider.dispose();
            }
            return vscode.workspace.getConfiguration('awesomeProjects').get<Project[]>('projects') || [];
        }

        test('cancelling the name prompt adds nothing and shows no error', async () => {
            windowApi.showInputBox = async () => undefined;

            const projects = await sendAddProject();

            assert.strictEqual(projects.length, 0);
            assert.deepStrictEqual(errors, []);
        });

        test('a folder that is already a project is not added a second time', async () => {
            await vscode.workspace.getConfiguration('awesomeProjects')
                .update('projects', [{ id: 'dup', name: 'Existing', path: projectFolder.fsPath }], configTarget);
            windowApi.showInputBox = async () => 'Same folder again';

            const projects = await sendAddProject();

            assert.strictEqual(projects.length, 1);
            assert.strictEqual(errors.length, 1);
            assert.ok(errors[0].includes('already exists'));
        });
    });
});
