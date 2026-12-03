const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const root = path.resolve(__dirname, '..');
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const styles = fs.readFileSync(path.join(root, 'themes.css'), 'utf8');

test('keeps the single static portrait above a separate lower copy block', () => {
    assert.match(html, /<img class="aside-portrait"[\s\S]*?<div class="aside-copy">[\s\S]*?<div class="brand brand-aside">[\s\S]*?<div class="aside-main">[\s\S]*?<div class="aside-foot">[\s\S]*?<\/div>\s*<\/div>\s*<\/aside>/);
    assert.equal((html.match(/class="aside-portrait/g) || []).length, 1);
    assert.doesNotMatch(html, /aside-carousel/);
    assert.ok(fs.existsSync(path.join(root, 'assets/visuals/ana-magalhaes-2029.webp')));
    assert.match(styles, /html\[data-quiz-theme="sculpted"\] \.aside-portrait\s*\{[^}]*height:\s*60%/s);
    assert.match(styles, /html\[data-quiz-theme="sculpted"\] \.aside-copy\s*\{[^}]*margin-top:\s*auto/s);
    assert.match(styles, /html\[data-quiz-theme="sculpted"\] \.aside-portrait\s*\{[^}]*object-position:\s*center\s+top/s);
});

test('fades the portrait into a dark wine copy area', () => {
    const overlay = styles.match(/html\[data-quiz-theme="sculpted"\] \.aside::before\s*\{([^}]+)\}/s)?.[1];
    assert.ok(overlay, 'sidebar overlay should exist');
    assert.match(overlay, /linear-gradient\(180deg,[\s\S]*rgba\(59, 17, 25, 0\.98\)\s+58%/);
});

test('centers the sidebar and quiz together in the desktop viewport', () => {
    const shell = styles.match(/html\[data-quiz-theme="sculpted"\] \.shell\s*\{([^}]+)\}/s)?.[1];
    assert.ok(shell, 'quiz shell style should exist');
    assert.match(shell, /margin-inline:\s*auto/);
});
