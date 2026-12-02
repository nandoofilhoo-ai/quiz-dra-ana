const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const root = path.resolve(__dirname, '..');
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const styles = fs.readFileSync(path.join(root, 'themes.css'), 'utf8');

test('uses only the centered, static white blazer portrait in the sidebar', () => {
    assert.match(html, /<img class="aside-portrait" src="assets\/visuals\/ana-magalhaes-2029\.webp"/);
    assert.equal((html.match(/class="aside-portrait/g) || []).length, 1);
    assert.doesNotMatch(html, /aside-carousel/);
    assert.ok(fs.existsSync(path.join(root, 'assets/visuals/ana-magalhaes-2029.webp')));
    assert.match(styles, /html\[data-quiz-theme="sculpted"\] \.aside-portrait\s*\{[^}]*object-position:\s*center\s+\d+%/s);
    assert.doesNotMatch(styles, /\.aside-portrait\.is-visible/);
});
