import * as assert from 'assert';
import { escapeCsvValue } from '../utils/csv';

suite('csv Tests', () => {
    test('escapeCsvValue quotes values with commas, quotes and line breaks', () => {
        assert.strictEqual(escapeCsvValue('plain'), 'plain');
        assert.strictEqual(escapeCsvValue('a,b'), '"a,b"');
        assert.strictEqual(escapeCsvValue('say "hi"'), '"say ""hi"""');
        assert.strictEqual(escapeCsvValue('line1\r\nline2'), '"line1\r\nline2"');
        assert.strictEqual(escapeCsvValue('line1\rline2'), '"line1\rline2"');
    });

    test('escapeCsvValue defuses spreadsheet formulas', () => {
        assert.strictEqual(escapeCsvValue('=HYPERLINK("http://evil","x")'), '"\'=HYPERLINK(""http://evil"",""x"")"');
        assert.strictEqual(escapeCsvValue('+1+1'), "'+1+1");
        assert.strictEqual(escapeCsvValue('@SUM(A1)'), "'@SUM(A1)");
        assert.strictEqual(escapeCsvValue('-2+3'), "'-2+3");
    });
});
