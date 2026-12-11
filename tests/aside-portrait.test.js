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


test('loads the premium layer last and keeps portrait and quiz in one block', () => {
    const premium = fs.readFileSync(path.join(root, 'premium.css'), 'utf8');
    const themesAt = html.indexOf('href="themes.css"');
    const premiumAt = html.indexOf('href="premium.css"');
    assert.ok(themesAt > -1 && premiumAt > themesAt, 'premium.css must load after themes.css');
    assert.match(premium, /body \.shell\s*\{[^}]*gap:\s*0[^}]*border:\s*1px solid/s);
    assert.match(premium, /#quizContainer#quizContainer\.card \.entry-options\s*\{[^}]*grid-template-columns:\s*minmax\(0, 1fr\)/s);
    assert.match(premium, /\.entry-options \.opt\[data-branch="outro"\]\s*\{[^}]*grid-column:\s*1 \/ -1/s);
});

test('shows the portrait on top of the first phone screen and collapses it afterwards', () => {
    const premium = fs.readFileSync(path.join(root, 'premium.css'), 'utf8');
    const phone = premium.slice(premium.lastIndexOf('@media (max-width: 600px)'));
    assert.match(phone, /\.shell > \.aside\s*\{[^}]*display:\s*block/s);
    assert.match(phone, /\.shell > \.aside \.aside-portrait\s*\{[^}]*height:\s*22rem/s);
    assert.match(phone, /\.shell:not\(:has\(#step1\.active\)\) > \.aside \.aside-portrait/);
});

test('defaults to the wine surface and offers a wine/light switch', () => {
    const toggle = fs.readFileSync(path.join(root, 'surface-toggle.js'), 'utf8');
    assert.match(html, /<html[^>]+data-quiz-surface="wine"/);
    assert.match(html, /class="surface-toggle"[\s\S]*?data-surface="wine"[\s\S]*?data-surface="light"/);
    assert.ok(html.indexOf('surface-toggle.js') < html.indexOf('</head>'), 'toggle script runs before first paint');
    assert.match(toggle, /SURFACES = \['wine', 'light'\]/);
});

test('identifies the law firm, OAB registration and CNPJ in the footer', () => {
    const foot = html.match(/<div class="foot">([\s\S]*?)<\/div>/);
    assert.ok(foot, 'footer must exist');
    assert.match(foot[1], /Ana Maria Magalhães Advocacia/);
    assert.match(foot[1], /OAB\/BA nº 75\.942/);
    assert.match(foot[1], /CNPJ 68\.297\.341\/0001-04/);
    assert.match(foot[1], /LGPD/);
});

test('lists the answers of every question in a single column', () => {
    const premium = fs.readFileSync(path.join(root, 'premium.css'), 'utf8');
    assert.match(premium, /#quizContainer#quizContainer\.card \.opts\s*\{[^}]*grid-template-columns:\s*minmax\(0, 1fr\)/s);
    assert.doesNotMatch(premium, /\.opts\s*\{[^}]*(?:auto-fit|repeat\()/s);
});
