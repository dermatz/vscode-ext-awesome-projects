/**
 * Converts the URL forms Git understands (SSH shorthand, ssh:// and git://) to https
 * so they can be opened in a browser. Credentials embedded in http(s) URLs
 * (https://user:token@host/...) are removed. Other values are returned trimmed and otherwise unchanged.
 */
export function convertGitUrlToHttps(gitUrl: string): string {
    const url = gitUrl.trim().replace(/\.git$/, '').replace(/^(https?:\/\/)[^@/\s]+@/, '$1');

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

/**
 * Reads the remote URL from the contents of a .git/config file.
 * Prefers the "origin" remote and falls back to the first remote that has a URL.
 */
export function parseRemoteUrl(gitConfig: string): string | undefined {
    let currentRemote: string | undefined;
    let firstRemoteUrl: string | undefined;

    for (const rawLine of gitConfig.split(/\r?\n/)) {
        const line = rawLine.trim();
        const section = line.match(/^\[(.+)\]$/);
        if (section) {
            currentRemote = section[1].match(/^remote\s+"([^"]+)"$/)?.[1];
            continue;
        }
        const url = currentRemote !== undefined ? line.match(/^url\s*=\s*(.+)$/)?.[1].trim() : undefined;
        if (!url) {
            continue;
        }
        if (currentRemote === 'origin') {
            return url;
        }
        firstRemoteUrl = firstRemoteUrl ?? url;
    }
    return firstRemoteUrl;
}
