const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const root = path.resolve(__dirname, '..');
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const styles = fs.readFileSync(path.join(root, 'themes.css'), 'utf8');

test('keeps the main triage copy in the sidebar without secondary promotional blocks', () => {
    const sidebar = html.match(/<aside class="aside">([\s\S]*?)<\/aside>/)?.[1];
    assert.ok(sidebar, 'sidebar should exist');
    assert.match(sidebar, /<img class="aside-portrait"/);
    assert.match(sidebar, /class="brand brand-aside"/);
    assert.match(sidebar, /<div class="aside-main">[\s\S]*?<h1 class="aside-title"><span>Problema com o banco\.<\/span>\s*<em>Entenda se o seu caso merece acompanhamento do especialista\.<\/em>/);
    assert.doesNotMatch(sidebar, /aside-proof|aside-signals|aside-foot|brand-tag/);
    assert.match(html, /<h2 class="q-title">O que est\u00e1 acontecendo com voc\u00ea\?<\/h2>/);
    assert.match(html, /<strong>Empresa endividada<\/strong>/);
});

test('fades the portrait into a dark wine area', () => {
    const overlay = styles.match(/html\[data-quiz-theme="sculpted"\] \.aside::before\s*\{([^}]+)\}/s)?.[1];
    assert.ok(overlay, 'sidebar overlay should exist');
    assert.match(overlay, /linear-gradient\(180deg,[\s\S]*rgba\(59, 17, 25, 0\.98\)\s+58%/);
});

test('centers the sidebar and quiz together in the desktop viewport', () => {
    const shell = styles.match(/html\[data-quiz-theme="sculpted"\] \.shell\s*\{([^}]+)\}/s)?.[1];
    assert.ok(shell, 'quiz shell style should exist');
    assert.match(shell, /margin-inline:\s*auto/);
});

test('shifts the desktop portrait crop toward the right', () => {
    assert.match(styles, /html\[data-quiz-theme="sculpted"\] \.aside-portrait\s*\{[^}]*height:\s*clamp\(34rem,\s*58vh,\s*48rem\)[^}]*object-position:\s*25%\s+26%/s);
});

test('gives the sidebar copy enough width to wrap into readable lines', () => {
    assert.match(styles, /html\[data-quiz-theme="sculpted"\] \.aside-main\s*\{[^}]*margin:\s*clamp\(16rem,\s*48vh,\s*30rem\)/s);
    assert.match(styles, /html\[data-quiz-theme="sculpted"\] \.aside-title\s*\{[^}]*max-width:\s*100%/s);
    assert.match(styles, /html\[data-quiz-theme="sculpted"\] \.aside-title em\s*\{[^}]*max-inline-size:\s*100%[^}]*text-wrap:\s*pretty/s);
});

test('shows only the quiz on phone-sized screens and lets it fill the viewport', () => {
    const phoneStyles = styles.slice(styles.lastIndexOf('@media (max-width: 600px)'));
    assert.match(phoneStyles, /\.aside\s*\{\s*display:\s*none\s*;/s);
    assert.match(phoneStyles, /\.card\s*\{[^}]*min-height:\s*calc\(100dvh - 0\.9rem\)/s);
});

