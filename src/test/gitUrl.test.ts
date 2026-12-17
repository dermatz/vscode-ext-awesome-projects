import * as assert from 'assert';
import * as vscode from 'vscode';
import { Project } from '../extension';
import { convertGitUrlToHttps, parseRemoteUrl } from '../utils/gitUrl';

suite('gitUrl Tests', () => {
    test('convertGitUrlToHttps converts SSH and git URLs to https', () => {
        assert.strictEqual(convertGitUrlToHttps('git@github.com:owner/repo.git'), 'https://github.com/owner/repo');
        assert.strictEqual(convertGitUrlToHttps('ssh://git@gitlab.com:2222/group/repo.git'), 'https://gitlab.com/group/repo');
        assert.strictEqual(convertGitUrlToHttps('git://github.com/owner/repo.git'), 'https://github.com/owner/repo');
    });

    test('convertGitUrlToHttps leaves https URLs and host:port values alone', () => {
        assert.strictEqual(convertGitUrlToHttps(' https://github.com/owner/repo '), 'https://github.com/owner/repo');
        assert.strictEqual(convertGitUrlToHttps('http://localhost:3000/repo'), 'http://localhost:3000/repo');
    });

    test('convertGitUrlToHttps removes credentials embedded in the URL', () => {
        assert.strictEqual(
            convertGitUrlToHttps('https://user:secret-token@github.com/owner/repo.git'),
            'https://github.com/owner/repo'
        );
    });

    test('parseRemoteUrl prefers the origin remote over other remotes', () => {
        const config = [
            '[core]',
            '\trepositoryformatversion = 0',
            '[remote "upstream"]',
            '\turl = git@github.com:upstream/repo.git',
            '[remote "origin"]',
            '\turl = git@github.com:me/repo.git',
            '\tfetch = +refs/heads/*:refs/remotes/origin/*'
        ].join('\n');
        assert.strictEqual(parseRemoteUrl(config), 'git@github.com:me/repo.git');
    });

    test('parseRemoteUrl falls back to the first remote and ignores submodule URLs', () => {
        const config = [
            '[submodule "lib"]',
            '\turl = https://example.com/lib.git',
            '[remote "fork"]',
            '\turl = https://example.com/fork.git'
        ].join('\n');
        assert.strictEqual(parseRemoteUrl(config), 'https://example.com/fork.git');
        assert.strictEqual(parseRemoteUrl('[core]\n\tbare = false'), undefined);
    });

    test('addRemoteProject accepts an SSH repository URL and stores the https URL', async () => {
        const configTarget = vscode.ConfigurationTarget.Global;
        const config = vscode.workspace.getConfiguration('awesomeProjects');
        const originalProjects = config.get<Project[]>('projects') || [];
        const windowApi = vscode.window as unknown as { showInputBox: unknown; showErrorMessage: unknown };
        const originalInputBox = windowApi.showInputBox;
        const originalError = windowApi.showErrorMessage;

        const answers = ['git@github.com:owner/awesome-repo.git', 'awesome-repo'];
        windowApi.showInputBox = async () => answers.shift();
        windowApi.showErrorMessage = async () => undefined;

        try {
            await config.update('projects', [], configTarget);
            await vscode.commands.executeCommand('awesome-projects.addRemoteProject');

            const saved = vscode.workspace.getConfiguration('awesomeProjects').get<Project[]>('projects') || [];
            assert.strictEqual(saved.length, 1);
            assert.strictEqual(saved[0].remoteUrl, 'https://github.com/owner/awesome-repo');
            assert.strictEqual(saved[0].name, 'awesome-repo');
        } finally {
            windowApi.showInputBox = originalInputBox;
            windowApi.showErrorMessage = originalError;
            await vscode.workspace.getConfiguration('awesomeProjects').update('projects', originalProjects, configTarget);
        }
    });
});
