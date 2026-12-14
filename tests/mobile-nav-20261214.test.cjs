// Run: node --test tests/mobile-nav-20261214.test.cjs
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const root = path.resolve(__dirname, '..');
const read = (f) => fs.readFileSync(path.join(root, f), 'utf8');

test('mobile nav files are linked and precached', () => {
  const html = read('index.html');
  const sw = read('sw.js');
  for (const f of ['./css/layout-ux.css?v=', './js/mobile-nav.js?v=']) {
    const m = html.match(new RegExp(f.replace(/[.?]/g, '\\$&') + '[^"]+'));
    assert.ok(m, f + ' linked in index.html');
    assert.ok(sw.includes('"' + m[0] + '"'), m[0] + ' precached in sw.js');
  }
});

test('bottom nav has at most 5 tabs, each pointing at an existing section', () => {
  const js = read('js/mobile-nav.js');
  const html = read('index.html');
  const hrefs = [...js.matchAll(/href: '#([\w-]+)'/g)].map((m) => m[1]);
  assert.ok(hrefs.length >= 3 && hrefs.length <= 5, 'tab count ' + hrefs.length);
  for (const id of hrefs) assert.match(html, new RegExp('id="' + id + '"'), '#' + id + ' exists');
});

test('menu follows page order and includes 當日美食', () => {
  const html = read('index.html');
  const menu = html.match(/<nav aria-label="網站主選單"[^>]*>(.*?)<\/nav>/)[1];
  const ids = [...menu.matchAll(/href="#([\w-]+)"/g)].map((m) => m[1]);
  assert.ok(ids.includes('day-discover'));
  const positions = ids.map((id) => html.indexOf('id="' + id + '"'));
  positions.forEach((p, i) => assert.ok(p > 0, ids[i] + ' exists'));
  for (let i = 1; i < positions.length; i++) {
    assert.ok(positions[i] > positions[i - 1], ids[i] + ' comes after ' + ids[i - 1] + ' on the page');
  }
});

test('folds respect print, focus and touch-size rules', () => {
  const css = read('css/layout-ux.css');
  const js = read('js/mobile-nav.js');
  assert.match(css, /@media print[\s\S]*\.mfold\s*\{[^}]*max-height:\s*none/);
  assert.match(css, /\.mfold-toggle\s*\{[^}]*min-height:\s*48px/);
  assert.match(css, /safe-area-inset-bottom/);
  assert.match(js, /focusin/);
  assert.match(js, /beforeprint/);
});

test('desktop readability rules stay scoped to >= 768px', () => {
  const all = read('css/layout-ux.css');
  const css = all.slice(all.indexOf('/* ===== desktop-ux ===== */'), all.indexOf('/* ===== trip-summary ===== */'));
  assert.ok(css.length > 100, 'desktop section found');
  const html = read('index.html');
  assert.match(html, /href="\.\/css\/layout-ux\.css\?v=[\w-]+"/);
  // Every rule sits inside a media query, so phones are untouched.
  const outside = css.replace(/\/\*[\s\S]*?\*\//g, '').replace(/@media[^{]*\{(?:[^{}]*\{[^{}]*\})*[^{}]*\}/g, '').trim();
  assert.equal(outside, '');
  assert.match(css, /\.checklist-categories\s*\{[^}]*columns:\s*2/);
  assert.match(css, /break-inside:\s*avoid/);
});
