import * as assert from 'assert';
import * as vscode from 'vscode';
import { ProjectsWebviewProvider } from '../../webviewProvider';
import * as projectListModule from '../../template/project/projectlist';
import { makeContext, makeView } from './providerTestUtils';

suite('WebviewProvider View Lifecycle Tests', () => {
    const mutableProjectList = projectListModule as unknown as { getProjectListHtml: typeof projectListModule.getProjectListHtml };
    let originalGetProjectListHtml: typeof projectListModule.getProjectListHtml;

    setup(() => {
        originalGetProjectListHtml = mutableProjectList.getProjectListHtml;
        mutableProjectList.getProjectListHtml = async () => '<div>Projects</div>';
    });

    teardown(() => {
        mutableProjectList.getProjectListHtml = originalGetProjectListHtml;
    });

    const resolve = (provider: ProjectsWebviewProvider, view: vscode.WebviewView) =>
        provider.resolveWebviewView(view, {} as vscode.WebviewViewResolveContext, {} as vscode.CancellationToken);

    const fireUiTick = (provider: ProjectsWebviewProvider) =>
        (provider.timeTrackingService as unknown as { _uiTick: () => void })._uiTick();

    function createProvider(): ProjectsWebviewProvider {
        const context = makeContext();
        const provider = new ProjectsWebviewProvider(context.extensionUri, context);
        provider.timeTrackingService.addTimeToProject = async () => {};
        return provider;
    }

    test('a disposed view is forgotten and receives no further timer updates', async () => {
        const provider = createProvider();
        const { view, posted, disposeView } = makeView();
        try {
            await resolve(provider, view);
            await provider.timeTrackingService.startSession('proj-1', '/workspace/a');
            await new Promise(r => setTimeout(r, 100));

            disposeView();
            posted.length = 0;
            fireUiTick(provider);
            await new Promise(r => setTimeout(r, 50));

            assert.strictEqual(provider.getView(), undefined);
            assert.strictEqual(posted.length, 0);
        } finally {
            await provider.timeTrackingService.stopSession();
            provider.dispose();
        }
    });

    test('resolving the view again does not duplicate timer listeners', async () => {
        const provider = createProvider();
        const first = makeView();
        const second = makeView();
        try {
            await resolve(provider, first.view);
            await resolve(provider, second.view);
            await provider.timeTrackingService.startSession('proj-1', '/workspace/a');
            await new Promise(r => setTimeout(r, 100));

            first.posted.length = 0;
            second.posted.length = 0;
            fireUiTick(provider);
            await new Promise(r => setTimeout(r, 50));

            assert.strictEqual(first.posted.length, 0);
            assert.strictEqual(second.posted.length, 1);
        } finally {
            await provider.timeTrackingService.stopSession();
            provider.dispose();
        }
    });

    test('the delayed first render is not written into a view that was already disposed', async () => {
        const provider = createProvider();
        const { view, disposeView } = makeView();
        try {
            await resolve(provider, view);
            const loadingHtml = view.webview.html;
            assert.ok(loadingHtml.includes('Loading projects'));

            disposeView();
            await new Promise(r => setTimeout(r, 400));

            assert.strictEqual(view.webview.html, loadingHtml);
        } finally {
            provider.dispose();
        }
    });
});
