// Run: node --test tests/sweets-vs-gifts-boundary.test.cjs
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');

const root = path.resolve(__dirname, '..');
const read = (f) => fs.readFileSync(path.join(root, f), 'utf8');
const html = read('index.html');
const css = read('css/site.css');
const fg = read('js/food-guide.js');
const dc = read('js/dining-catalog.js');

const ctx = { window: {} };
vm.runInNewContext(dc, ctx);
const { catalog, roster } = ctx.window.HOKKAIDO_DINING;

function extract(prefix) {
  const at = fg.indexOf(prefix);
  assert.ok(at >= 0, 'Missing ' + prefix);
  return vm.runInNewContext('(' + fg.slice(at + prefix.length, fg.indexOf(';', at + prefix.length)) + ')');
}
const GIFTS = extract('const GIFTS=');
const EXTRA_GIFTS = extract('const EXTRA_GIFTS=');
const GIFT_DAYS = extract('const GIFT_DAYS=');

test('early trip days (Day 0 / Day 1A) exclude 3-day short-shelf-life gifts', () => {
  for (const day of ['0', '1A']) {
    assert.ok(!GIFT_DAYS[day].includes('s5'), 's5 should not be in early gifts on Day ' + day);
    assert.ok(!GIFT_DAYS[day].includes('s17'), 's17 should not be in early gifts on Day ' + day);
  }
  for (const day of ['7', '8']) {
    assert.ok(GIFT_DAYS[day].includes('s5'), 's5 should appear before departure on Day ' + day);
    assert.ok(GIFT_DAYS[day].includes('s17'), 's17 should appear before departure on Day ' + day);
  }
});

test('Memere lakeside gelato moved to Day 4A sweets and removed from EXTRA_GIFTS', () => {
  assert.ok(catalog.sweetShikotsuMemere, 'missing sweetShikotsuMemere in catalog');
  assert.ok(roster['4A'].sweets.includes('sweetShikotsuMemere'));
  assert.ok(!EXTRA_GIFTS.some((g) => g.id === 'gx-shik'));
});

test('Day 8 short-shelf-life airport highlights appear in both sweets and gifts', () => {
  assert.ok(roster['8'].sweets.includes('sweetCtsBieiCornBread'));
  assert.ok(roster['8'].sweets.includes('sweetCtsSapporoNougakkou'));
  assert.ok(GIFT_DAYS['8'].includes('s8'));
  assert.ok(GIFT_DAYS['8'].includes('s16'));
});

test('sweets and gifts UI headers and carry badges are wired', () => {
  assert.match(html, /class="dd-group-sub"[^>]*>旅途中享用/);
  assert.match(html, /帶回台灣送人或自留/);
  assert.match(fg, /function carryBadgeHTML\(p\)/);
  assert.match(css, /\.dd-carry-badge/);
  for (const g of [...GIFTS, ...EXTRA_GIFTS]) {
    assert.ok(g.carry && g.carry.trim().length > 0, 'missing carry info for ' + g.id);
  }
});
