import * as assert from 'assert';
import * as fs from 'fs';
import * as os from 'os';
import * as path from 'path';
import { getChangesSinceLastTag } from '../utils/changelogParser';

suite('changelogParser Tests', () => {
    let tmpDir: string;

    setup(() => {
        tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'awesome-changelog-'));
    });

    teardown(() => {
        fs.rmSync(tmpDir, { recursive: true, force: true });
    });

    test('escapes HTML in changelog entries but still renders links and code', () => {
        fs.writeFileSync(path.join(tmpDir, 'CHANGELOG.md'), [
            '## [1.0.0](https://example.com/compare) (2026-01-01)',
            '',
            '### Features',
            '',
            '* show <img src=x onerror=alert(1)> safely ([#12](https://example.com/pull/12)) and `code`',
            ''
        ].join('\n'));

        const [version] = getChangesSinceLastTag({ extensionPath: tmpDir });
        const entry = version.changes['Features'][0];

        assert.ok(entry.includes('&lt;img src=x onerror=alert(1)&gt;'));
        assert.ok(!entry.includes('<img'));
        assert.ok(entry.includes('<a href="https://example.com/pull/12">#12</a>'));
        assert.ok(entry.includes('<code>code</code>'));
    });
});
