import * as assert from 'assert';
import * as fs from 'fs';
import * as os from 'os';
import * as path from 'path';
import * as vscode from 'vscode';
import { openProjectInNewWindow } from '../template/project/utils/projectOpener';

suite('projectOpener Tests', () => {
    test('openProjectInNewWindow keeps special characters in the folder path', async () => {
        const root = fs.mkdtempSync(path.join(os.tmpdir(), 'awesome-open-'));
        const projectPath = path.join(root, 'Work (Client) & Sons; $HOME');
        fs.mkdirSync(projectPath);

        const commandsApi = vscode.commands as unknown as { executeCommand: unknown };
        const originalExecuteCommand = commandsApi.executeCommand;
        const calls: unknown[][] = [];
        commandsApi.executeCommand = async (...args: unknown[]) => {
            calls.push(args);
            return undefined;
        };

        try {
            await openProjectInNewWindow(projectPath, true);
        } finally {
            commandsApi.executeCommand = originalExecuteCommand;
            fs.rmSync(root, { recursive: true, force: true });
        }

        const openCall = calls.find(args => args[0] === 'vscode.openFolder');
        assert.ok(openCall, 'vscode.openFolder should be called');
        assert.strictEqual((openCall[1] as vscode.Uri).fsPath, projectPath);
    });
});
