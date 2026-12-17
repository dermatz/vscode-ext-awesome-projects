import * as assert from 'assert';
import { renderVersionSections } from '../whatsNewPanel';

suite('whatsNewPanel Tests', () => {
    test('the Time Tracking highlight is still shown when a newer patch release exists', () => {
        const html = renderVersionSections([
            { version: '0.31.1', date: '2026-10-20', changes: { Maintenance: ['bump a dependency'] } },
            { version: '0.31.0', date: '2026-09-10', changes: { Features: ['add time tracking suite'] } }
        ]);

        assert.strictEqual(html.split('Time Tracking is here').length - 1, 1);
    });

    test('the Time Tracking highlight is not shown for other versions', () => {
        const html = renderVersionSections([
            { version: '0.32.0', date: '2026-11-01', changes: { Features: ['something else'] } }
        ]);

        assert.ok(!html.includes('Time Tracking is here'));
    });
});
