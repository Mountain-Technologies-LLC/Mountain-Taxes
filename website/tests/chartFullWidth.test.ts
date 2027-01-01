/**
 * Chart section layout tests
 * The Tax Comparison Chart section breaks out of the centered .container
 * and spans the full width of #app.
 */

import fs from 'fs';
import path from 'path';

describe('Chart section full width', () => {
    const html = fs.readFileSync(path.join(__dirname, '../index.html'), 'utf-8');
    const mainTs = fs.readFileSync(path.join(__dirname, '../src/main.ts'), 'utf-8');

    test('chart section uses the full-width class and not the constrained row', () => {
        const match = mainTs.match(/<section class="([^"]*)" aria-labelledby="chart-heading">/);
        expect(match).not.toBeNull();
        const classes = (match as RegExpMatchArray)[1].split(' ');
        expect(classes).toContain('chart-section-full');
        expect(classes).not.toContain('row');
    });

    test('#app is a size container so the section can match its width', () => {
        expect(html).toMatch(/#app\s*{[^}]*container-type:\s*inline-size/);
    });

    test('full-width section spans the width of #app and recenters itself', () => {
        const rule = html.match(/\.chart-section-full\s*{([^}]*)}/);
        expect(rule).not.toBeNull();
        expect((rule as RegExpMatchArray)[1]).toMatch(/width:\s*100cqw/);
        expect((rule as RegExpMatchArray)[1]).toMatch(/margin-left:\s*calc\(50% - 50cqw\)/);
    });
});
