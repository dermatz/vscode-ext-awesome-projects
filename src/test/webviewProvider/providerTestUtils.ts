import * as vscode from 'vscode';
import * as path from 'path';

export function makeContext(store: Record<string, unknown> = {}): vscode.ExtensionContext {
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

export function makeView(): { view: vscode.WebviewView; send: (message: unknown) => void; posted: unknown[]; disposeView: () => void } {
    const posted: unknown[] = [];
    let handler: ((message: unknown) => void) | undefined;
    let disposeHandler: (() => void) | undefined;
    const view = {
        webview: {
            html: '',
            options: {},
            onDidReceiveMessage: (cb: (message: unknown) => void) => {
                handler = cb;
                return { dispose: () => { handler = undefined; } };
            },
            postMessage: (message: unknown) => {
                posted.push(message);
                return Promise.resolve(true);
            }
        },
        onDidChangeVisibility: () => ({ dispose: () => {} }),
        onDidDispose: (cb: () => void) => {
            disposeHandler = cb;
            return { dispose: () => { disposeHandler = undefined; } };
        },
        visible: true,
        badge: undefined
    } as unknown as vscode.WebviewView;
    return { view, send: message => handler?.(message), posted, disposeView: () => disposeHandler?.() };
}
