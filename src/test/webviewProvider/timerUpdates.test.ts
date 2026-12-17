import * as assert from 'assert';
import * as vscode from 'vscode';
import { ProjectsWebviewProvider } from '../../webviewProvider';
import * as projectListModule from '../../template/project/projectlist';
import { makeContext, makeView } from './providerTestUtils';

suite('WebviewProvider Timer Update Tests', () => {
    const mutableProjectList = projectListModule as unknown as { getProjectListHtml: typeof projectListModule.getProjectListHtml };
    let originalGetProjectListHtml: typeof projectListModule.getProjectListHtml;

    setup(() => {
        originalGetProjectListHtml = mutableProjectList.getProjectListHtml;
        mutableProjectList.getProjectListHtml = async () => '<div></div>';
    });

    teardown(() => {
        mutableProjectList.getProjectListHtml = originalGetProjectListHtml;
    });

    async function startRunningTimer() {
        const context = makeContext();
        const provider = new ProjectsWebviewProvider(context.extensionUri, context);
        provider.timeTrackingService.addTimeToProject = async () => {};
        const { view, posted } = makeView();
        await provider.resolveWebviewView(view, {} as vscode.WebviewViewResolveContext, {} as vscode.CancellationToken);
        await provider.timeTrackingService.startSession('proj-1', '/workspace/a');
        await new Promise(resolve => setTimeout(resolve, 100));
        posted.length = 0;
        return { provider, view, posted };
    }

    const fireUiTick = (provider: ProjectsWebviewProvider) =>
        (provider.timeTrackingService as unknown as { _uiTick: () => void })._uiTick();

    test('per-second updates only carry the running timer, not the whole session history', async () => {
        const { provider, posted } = await startRunningTimer();
        try {
            fireUiTick(provider);
            await new Promise(resolve => setTimeout(resolve, 50));

            assert.strictEqual(posted.length, 1);
            const message = posted[0] as Record<string, unknown>;
            assert.strictEqual(message.command, 'timeTrackingState');
            assert.ok(message.activeSession);
            assert.ok(!('sessionsByProject' in message));
        } finally {
            await provider.timeTrackingService.stopSession();
            provider.dispose();
        }
    });

    test('per-second updates are skipped while the sidebar is hidden', async () => {
        const { provider, view, posted } = await startRunningTimer();
        try {
            (view as unknown as { visible: boolean }).visible = false;
            fireUiTick(provider);
            await new Promise(resolve => setTimeout(resolve, 50));

            assert.strictEqual(posted.length, 0);
        } finally {
            await provider.timeTrackingService.stopSession();
            provider.dispose();
        }
    });
});
