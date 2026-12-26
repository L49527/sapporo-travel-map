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

test('redundant stay strip and mobile dayNav are removed; #daySheet shows stay tags and .trip-line shows hotel names', () => {
  const html = read('index.html');
  const css = read('css/layout-ux.css');
  const js = read('js/mobile-nav.js');
  assert.doesNotMatch(html, /id="stays"/);
  assert.doesNotMatch(html, /id="stayTimeline"/);
  assert.equal((html.match(/class="trip-hotel"/g) || []).length, 5);
  assert.match(html, /<a href="#dayStayCard">住宿<\/a>/);
  assert.match(css, /#dayNav,\s*\.day-sidebar\s*\{\s*display:\s*none\s*!important;\s*\}/);
  assert.match(css, /\.day-sheet-stay\s*\{/);
  assert.match(js, /day-sheet-stay/);
});

test('app.js init() runs end-to-end without throwing and populates #dayNav, #dayImage, #dayTimeline, #dayStayCard, and #budgetParts', () => {
  const vm = require('node:vm');
  const html = read('index.html');
  const appSrc = read('js/app.js');
  const elements = new Map();
  const makeEl = (id = '') => ({
    id,
    value: '1000',
    hidden: false,
    disabled: false,
    textContent: '',
    innerHTML: '',
    className: '',
    href: '',
    src: '',
    alt: '',
    dataset: {},
    attributes: {},
    classList: {
      _set: new Set(),
      toggle(c, f) { const on = f === undefined ? !this._set.has(c) : Boolean(f); on ? this._set.add(c) : this._set.delete(c); return on; },
      add(c) { this._set.add(c); },
      remove(c) { this._set.delete(c); },
      contains(c) { return this._set.has(c); }
    },
    setAttribute(k, v) { this.attributes[k] = String(v); if (k === 'src') this.src = String(v); },
    getAttribute(k) { return k === 'src' ? (this.src || null) : (this.attributes[k] ?? null); },
    removeAttribute(k) { delete this.attributes[k]; },
    addEventListener() {},
    querySelectorAll() { return []; },
    querySelector() { return null; },
    scrollIntoView() {},
    focus() {},
    select() {}
  });
  for (const m of html.matchAll(/\bid="([^"]+)"/g)) {
    elements.set(m[1], makeEl(m[1]));
  }
  let domReady = null;
  const ctx = vm.createContext({
    console,
    URL,
    URLSearchParams,
    CustomEvent: class CustomEvent { constructor(type, init) { this.type = type; this.detail = init?.detail; } },
    location: { search: '', href: 'https://example.com/', protocol: 'https:', hostname: 'example.com' },
    history: { state: null, replaceState() {} },
    localStorage: { getItem() { return null; }, setItem() {} },
    navigator: {},
    innerWidth: 1280,
    matchMedia: () => ({ matches: false, addEventListener() {} }),
    setTimeout: () => 1,
    clearTimeout() {},
    setInterval: () => 1,
    clearInterval() {},
    dispatchEvent() {},
    addEventListener() {},
    document: {
      hidden: false,
      body: { appendChild() {} },
      getElementById: (id) => elements.get(id) || null,
      querySelector: (sel) => sel.startsWith('#') && /^#[\w-]+$/.test(sel) ? (elements.get(sel.slice(1)) || null) : null,
      querySelectorAll: () => [],
      addEventListener: (ev, fn) => { if (ev === 'DOMContentLoaded') domReady = fn; }
    }
  });
  ctx.window = ctx;
  vm.runInContext(appSrc, ctx);
  assert.equal(typeof domReady, 'function', 'DOMContentLoaded handler registered');
  assert.doesNotThrow(() => domReady(), 'DOMContentLoaded / init() runs cleanly');
  assert.equal((elements.get('dayNav').innerHTML.match(/data-day="/g) || []).length, 9, '#dayNav renders 9 day buttons');
  assert.ok(elements.get('dayImage').src.length > 0, '#dayImage receives initial src');
  assert.ok(elements.get('dayDesc').textContent.length > 0, '#dayDesc populated');
  assert.ok(elements.get('dayTimeline').innerHTML.includes('time-step'), '#dayTimeline populated');
  assert.ok(elements.get('dayStayCard').innerHTML.includes('THE GATE HOTEL'), '#dayStayCard populated');
  assert.ok(elements.get('budgetParts').innerHTML.includes('NT$'), '#budgetParts populated');
  assert.doesNotThrow(() => ctx.selectDay(4), 'selectDay(4) switches cleanly');
  assert.ok(elements.get('dayStayCard').innerHTML.includes('洞爺湖萬世閣'), 'Day 5 stay card renders');
});
