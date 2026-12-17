/**
 * Converts the URL forms Git understands (SSH shorthand, ssh:// and git://) to https
 * so they can be opened in a browser. Other values are returned trimmed and otherwise unchanged.
 */
export function convertGitUrlToHttps(gitUrl: string): string {
    const url = gitUrl.trim().replace(/\.git$/, '');

    // git@host:owner/repo
    const scpLike = url.match(/^[\w.-]+@([^:/\s]+):(?!\/)(.+)$/);
    if (scpLike) {
        return `https://${scpLike[1]}/${scpLike[2]}`;
    }

    // ssh://git@host[:port]/owner/repo
    const sshProtocol = url.match(/^ssh:\/\/(?:[^@/]+@)?([^/:]+)(?::\d+)?\/(.+)$/);
    if (sshProtocol) {
        return `https://${sshProtocol[1]}/${sshProtocol[2]}`;
    }

    if (url.startsWith('git://')) {
        return url.replace(/^git:\/\//, 'https://');
    }

    return url;
}
