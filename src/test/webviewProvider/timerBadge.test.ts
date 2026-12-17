import * as assert from 'assert';
import * as vscode from 'vscode';
import { ProjectsWebviewProvider } from '../../webviewProvider';
import * as projectListModule from '../../template/project/projectlist';
import { makeContext, makeView } from './providerTestUtils';

suite('WebviewProvider Timer Badge Tests', () => {
    const configTarget = vscode.ConfigurationTarget.Global;
    const mutableProjectList = projectListModule as unknown as { getProjectListHtml: typeof projectListModule.getProjectListHtml };
    let originalGetProjectListHtml: typeof projectListModule.getProjectListHtml;
    let originalBadgeSetting: boolean | undefined;

    setup(() => {
        originalGetProjectListHtml = mutableProjectList.getProjectListHtml;
        mutableProjectList.getProjectListHtml = async () => '<div></div>';
        originalBadgeSetting = vscode.workspace.getConfiguration('awesomeProjects').inspect<boolean>('timeTracking.badgeEnabled')?.globalValue;
    });

    teardown(async () => {
        mutableProjectList.getProjectListHtml = originalGetProjectListHtml;
        await vscode.workspace.getConfiguration('awesomeProjects').update('timeTracking.badgeEnabled', originalBadgeSetting, configTarget);
    });

    async function createProvider(): Promise<{ provider: ProjectsWebviewProvider; view: vscode.WebviewView }> {
        const context = makeContext();
        const provider = new ProjectsWebviewProvider(context.extensionUri, context);
        provider.timeTrackingService.addTimeToProject = async () => {};
        const { view } = makeView();
        await provider.resolveWebviewView(view, {} as vscode.WebviewViewResolveContext, {} as vscode.CancellationToken);
        return { provider, view };
    }

    test('shows a badge while a timer is running and removes it when stopped', async () => {
        const { provider, view } = await createProvider();
        try {
            const currentBadge = () => view.badge;
            assert.strictEqual(currentBadge(), undefined);

            await provider.timeTrackingService.startSession('proj-1', '/workspace/a');
            assert.strictEqual(currentBadge()?.value, 1);

            await provider.timeTrackingService.stopSession();
            assert.strictEqual(currentBadge(), undefined);
        } finally {
            provider.dispose();
        }
    });

    test('does not show a badge when timeTracking.badgeEnabled is off', async () => {
        await vscode.workspace.getConfiguration('awesomeProjects').update('timeTracking.badgeEnabled', false, configTarget);
        const { provider, view } = await createProvider();
        try {
            await provider.timeTrackingService.startSession('proj-1', '/workspace/a');
            assert.strictEqual(view.badge, undefined);
        } finally {
            await provider.timeTrackingService.stopSession();
            provider.dispose();
        }
    });
});
