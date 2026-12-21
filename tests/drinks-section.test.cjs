// Run: node --test tests/drinks-section.test.cjs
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
const sw = read('sw.js');

function extract(prefix) {
  const at = fg.indexOf(prefix);
  assert.ok(at >= 0, 'Missing ' + prefix);
  return vm.runInNewContext('(' + fg.slice(at + prefix.length, fg.indexOf(';', at + prefix.length)) + ')');
}

const DRINKS = extract('const DRINKS=');
const DRINK_CHANNELS = extract('const DRINK_CHANNELS=');

test('drinks section markup and grocery shortcut are wired', () => {
  assert.match(html, /id="dd-drinks-collection"/);
  assert.match(html, /id="dd-drink-filters"/);
  assert.match(html, /id="dd-drinks"/);
  assert.match(html, /id="dd-more-drinks"/);
  assert.match(html, /id="dd-drinks-shortcut-btn"/);
  assert.match(html, /1\.5 L/);
  assert.match(css, /\.dd-drink-today/);
});

test('drinks catalog contains all 10 verified Hokkaido picks', () => {
  assert.equal(DRINKS.length, 10);
  const ids = new Set(DRINKS.map((d) => d.id));
  for (const id of [
    'dr-kamikawa',
    'dr-sapporo-classic',
    'dr-jingu-ume',
    'dr-kokushi',
    'dr-michizakura',
    'dr-otokoyama',
    'dr-goryo',
    'dr-kunimare',
    'dr-tokachi',
    'dr-tokachimuhai',
  ]) {
    assert.ok(ids.has(id), 'Missing drink ' + id);
  }
  const validChannels = new Set(DRINK_CHANNELS.map((c) => c.id).filter((id) => id !== 'all'));
  for (const d of DRINKS) {
    assert.ok(d.name && d.brewery && d.type && d.carry && d.buyAt, 'Incomplete entry for ' + d.id);
    assert.ok(d.channels.length > 0 && d.channels.every((c) => validChannels.has(c)), 'Invalid channel on ' + d.id);
    if (d.photo) {
      assert.ok(fs.existsSync(path.join(root, d.photo.replace(/^\.\//, ''))), 'Missing photo file for ' + d.id);
      assert.ok(sw.includes(d.photo), 'Photo not precached in sw.js: ' + d.photo);
    }
  }
});

test('limited drinks highlight on matching itinerary days', () => {
  const jingu = DRINKS.find((d) => d.id === 'dr-jingu-ume');
  assert.deepEqual([...jingu.todayDays], ['1A']);
  const kamikawa = DRINKS.find((d) => d.id === 'dr-kamikawa');
  assert.ok(kamikawa.todayDays.includes('8'));
  const kokushi = DRINKS.find((d) => d.id === 'dr-kokushi');
  assert.ok(kokushi.todayDays.includes('8'));
  assert.match(fg, /function drinkVisibleForAll\(d,ctx\)/);
  assert.match(fg, /hideAirportBadge/);
});
