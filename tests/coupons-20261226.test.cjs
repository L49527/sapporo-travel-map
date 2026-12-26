const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const root = path.resolve(__dirname, '..');
const read = (f) => fs.readFileSync(path.join(root, f), 'utf8');

const REQUIRED_STORES = [
  'biccamera',
  'donki',
  'satudora',
  'tsuruha',
  'matsumoto',
  'sundrug',
  'cocokara',
  'sugi',
  'daimaru',
  'alpen'
];

function loadCouponsModule(extraWin = {}) {
  const code = read('js/coupons.js');
  const win = { ...extraWin };
  const ctx = {
    window: win,
    document: {
      querySelector: () => null,
      getElementById: () => null,
      body: { contains: () => false, appendChild: () => {} },
      activeElement: null
    },
    HTMLElement: function HTMLElement() {},
    console
  };
  vm.runInNewContext(code, ctx, { filename: 'js/coupons.js' });
  return win;
}

test('index.html and sw.js link and precache coupons.css and coupons.js with matching ?v=', () => {
  const html = read('index.html');
  const sw = read('sw.js');

  const cssMatch = html.match(/href="\.\/css\/coupons\.css\?v=([^"]+)"/);
  const jsMatch = html.match(/src="\.\/js\/coupons\.js\?v=([^"]+)"/);
  assert.ok(cssMatch, 'index.html must link ./css/coupons.css?v=...');
  assert.ok(jsMatch, 'index.html must load ./js/coupons.js?v=...');

  const cssEntry = `./css/coupons.css?v=${cssMatch[1]}`;
  const jsEntry = `./js/coupons.js?v=${jsMatch[1]}`;

  assert.ok(sw.includes(`"${cssEntry}"`), `sw.js must precache ${cssEntry}`);
  assert.ok(sw.includes(`"${jsEntry}"`), `sw.js must precache ${jsEntry}`);
});

test('js/coupons.js contains all 10 finalized stores (daikoku/edion/mitsui removed) and expected shop mappings', () => {
  const win = loadCouponsModule();
  assert.ok(Array.isArray(win.HOKKAIDO_COUPONS), 'window.HOKKAIDO_COUPONS must be an array');
  assert.equal(typeof win.openCouponDialog, 'function', 'window.openCouponDialog must be a function');
  assert.equal(typeof win.getCouponIdsForShop, 'function', 'window.getCouponIdsForShop must be a function');

  const ids = win.HOKKAIDO_COUPONS.map((c) => c.id);
  for (const storeId of REQUIRED_STORES) {
    assert.ok(ids.includes(storeId), `missing required store coupon: ${storeId}`);
  }
  assert.ok(!ids.includes('daikoku'), 'daikoku must be removed');
  assert.ok(!ids.includes('edion'), 'edion must be removed');
  assert.ok(!ids.includes('mitsui'), 'mitsui must be removed');
  assert.equal(ids.length, REQUIRED_STORES.length, 'expected exactly 10 store coupons');

  assert.deepEqual(Array.from(win.getCouponIdsForShop('daimaru')), ['daimaru']);
  assert.deepEqual(Array.from(win.getCouponIdsForShop('tokyu')), ['biccamera']);
  assert.deepEqual(Array.from(win.getCouponIdsForShop('parco')), ['cocokara']);
  const tanuki = Array.from(win.getCouponIdsForShop('tanukikoji'));
  assert.equal(tanuki.length, 7);
  assert.ok(tanuki.includes('cocokara'));
  assert.ok(tanuki.includes('sugi'));
  assert.ok(!tanuki.includes('daikoku'));
  assert.deepEqual(Array.from(win.getCouponIdsForShop('alpenOtaru')), ['alpen']);
  assert.deepEqual(Array.from(win.getCouponIdsForShop('alpenMiyanosawa')), ['alpen']);
  assert.deepEqual(Array.from(win.getCouponIdsForShop('alpenKosei')), ['alpen']);
  assert.deepEqual(Array.from(win.getCouponIdsForShop('alpenTsukisamu')), ['alpen']);
});

test('every coupon has brand colors, discount/tip copy, top 2026/11 tax-refund note, and safe external links', () => {
  const src = read('js/coupons.js');
  const win = loadCouponsModule();

  assert.match(src, /TAX_REFUND_NOTE\s*=\s*'[^']*2026\/11[^']*'/);
  assert.match(src, /coupon-tax-banner/);
  assert.doesNotMatch(src, /utm_source/);

  for (const m of src.matchAll(/target="_blank"([^>]*)/g)) {
    assert.match(m[1], /rel="noopener noreferrer"/);
  }

  for (const c of win.HOKKAIDO_COUPONS) {
    assert.match(c.color, /^#[0-9A-Fa-f]{6}$/, `${c.id} must define hex brand color`);
    assert.match(c.textColor, /^#[0-9A-Fa-f]{6}$/, `${c.id} must define hex textColor`);
    assert.ok(typeof c.discount === 'string' && c.discount.trim().length > 0, `${c.id} must have discount`);
    assert.ok(typeof c.desc === 'string' && c.desc.trim().length > 0, `${c.id} must have desc`);
    assert.ok(typeof c.tip === 'string' && c.tip.trim().length > 0, `${c.id} must have tip`);
    assert.ok(['offline', 'dynamic', 'desk', 'link'].includes(c.mode), `${c.id} has invalid mode: ${c.mode}`);
    assert.match(c.url, /^https:\/\//, `${c.id} url must be https`);
  }
});

test('js/ui-polish.js hooks getCouponIdsForShop, getCouponIdsForDay, openCouponAction, and openCouponDialog', () => {
  const ui = read('js/ui-polish.js');
  assert.match(ui, /window\.getCouponIdsForShop\(/);
  assert.match(ui, /window\.getCouponIdsForDay\(/);
  assert.match(ui, /window\.openCouponAction\(/);
  assert.match(ui, /window\.openCouponDialog\(/);
  assert.match(ui, /data-shop-coupon/);
  assert.match(ui, /data-open-coupon/);
  assert.match(ui, /syncDayCouponsButton/);
  assert.match(ui, /event\.stopPropagation\(\)/);
});

test('openCouponAction opens dialog with highlight/scroll for single stores and hides unused days', () => {
  const js = read('js/coupons.js');
  const css = read('css/coupons.css');
  const opened = [];
  const win = loadCouponsModule({
    open: (...args) => opened.push(args)
  });

  assert.equal(typeof win.getCouponById, 'function');
  assert.equal(typeof win.openCouponAction, 'function');
  assert.equal(win.getCouponById('daimaru').id, 'daimaru');
  assert.equal(win.getCouponById('cocokara').id, 'cocokara');
  assert.equal(win.getCouponById('sugi').id, 'sugi');
  assert.equal(win.getCouponById('daikoku'), null);

  assert.match(js, /id="coupon-card-\$\{esc\(c\.id\)\}"/);
  assert.match(js, /is-highlighted/);
  assert.match(js, /scrollIntoView\(/);
  assert.match(css, /\.coupon-card\.is-highlighted/);
  assert.match(css, /couponHighlightPulse/);

  assert.deepEqual(Array.from(win.getCouponIdsForDay('3')), [], 'Day 4 Biei must have no coupons');
  assert.deepEqual(Array.from(win.getCouponIdsForDay('8')), [], 'Day 9 airport must have no coupons');
  assert.ok(win.getCouponIdsForDay('7').length >= 8, 'Day 8 shopping day should list city coupons');
});

test('css/coupons.css uses DESIGN.md variables and avoids prohibited colors', () => {
  const css = read('css/coupons.css');
  for (const token of ['--br-forest', '--br-paper', '--br-terracotta', '--c-line']) {
    assert.ok(css.includes(`var(${token})`), `css/coupons.css must use var(${token})`);
  }
  assert.doesNotMatch(css, /--navy\b/i, 'css/coupons.css must not use prohibited --navy');
  assert.doesNotMatch(css, /#E60012/i, 'css/coupons.css must not use prohibited #E60012');
  assert.match(css, /prefers-reduced-motion/);
  assert.match(css, /@media print/);
});

test('all 12 coupons define existing local SVG/WebP logo paths and render coupon-brand-logo img', () => {
  const js = read('js/coupons.js');
  const win = loadCouponsModule();

  assert.match(js, /<img class="coupon-brand-logo"/, 'renderCard must render <img class="coupon-brand-logo"');
  for (const c of win.HOKKAIDO_COUPONS) {
    assert.ok(typeof c.logo === 'string' && /^\.\/assets\/logos\/[a-z0-9-]+\.(svg|webp)$/.test(c.logo), `${c.id} must define local ./assets/logos/*.svg|webp logo path`);
    const absPath = path.join(root, c.logo.replace(/^\.\//, ''));
    assert.ok(fs.existsSync(absPath), `logo file missing on disk: ${c.logo}`);
  }
});
