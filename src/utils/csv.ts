/**
 * Escapes a value for a CSV cell. Values that spreadsheet apps would interpret as a
 * formula (starting with = + - @ or a control character) are prefixed with a single quote.
 */
export function escapeCsvValue(value: string): string {
    const safe = /^[=+\-@\t\r]/.test(value) ? `'${value}` : value;
    if (/[",\r\n]/.test(safe)) {
        return `"${safe.replace(/"/g, '""')}"`;
    }
    return safe;
}
