// Run: node --test tests/ui-polish-20261211.test.cjs
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');

const root = path.resolve(__dirname, '..');
const read = (f) => fs.readFileSync(path.join(root, f), 'utf8');

test('9-day itinerary runs 6/11 Fri through 6/19 Sat and calculates 8-night / 9-day budget', () => {
  const ctx = {
    document: { addEventListener() {} },
    location: new URL('https://l49527.github.io/sapporo-travel-map/'),
    localStorage: { getItem: () => null },
    URL,
    URLSearchParams
  };
  vm.runInNewContext(read('js/app.js') + '\nObject.assign(this,{dates,getDay,state,tripDayIndex});', ctx);

  assert.equal(ctx.dates.length, 9);
  assert.equal(ctx.dates[0], '6/11 五');
  assert.equal(ctx.dates[8], '6/19 六');
  assert.match(ctx.getDay(0).title, /YOSAKOI|索朗祭/);
  assert.match(ctx.getDay(7).title, /購物/);
  assert.equal(ctx.getDay(8).geo, '新千歳空港');

  const appSource = read('js/app.js');
  assert.match(appSource, /www\.jrhokkaido\.co\.jp\/network\/station\/station\.html/);
  assert.match(appSource, /city\.sapporo\.jp\/st\/s110\/113189\.html/);
  assert.match(appSource, /西改札口/);
  assert.match(appSource, /3 號出口/);
  assert.match(appSource, /西18丁目站 1 號出口/);
  assert.match(appSource, /function timelineExit\(/);
  assert.match(appSource, /class="time-exit-row"/);
  assert.match(appSource, /const people=3;/);
  assert.doesNotMatch(appSource, /Math\.ceil\(people\/2\)\*8\*firstRoom/);
  assert.match(appSource, /const total=people\*\(flight\+rail\)\+lodging\+rental;/);
  assert.match(appSource, /八晚住宿分攤/);
  assert.doesNotMatch(appSource, /9 天餐飲|景點與溫泉體驗|其他預備費/);
});

test('cover-carousel wraps touch swipes safely inside photo bounds', () => {
  const carousel = read('js/cover-carousel.js');
  assert.match(carousel, /\(base\+step\+photos\.length\)%photos\.length/);
  assert.doesNotMatch(carousel, /select\(current\+\(distance<0\?1:-1\)\)/);
});

test('index.html aligns default static copy, dual-route comparison, Gate Hotel, and polish assets', () => {
  const html = read('index.html');
  assert.match(html, /2027\.06\.11 — 06\.19 · 九天八夜/);
  assert.match(html, /id="dayDate">DAY 01 \/ 2027\.06\.11</);
  assert.match(html, /id="budgetLabel">山湖海環狀路線 · 自駕 5 天 · 約 730 km</);
  assert.doesNotMatch(html, /id="planComparison"/);
  assert.doesNotMatch(html, /id="driveTableWrap"/);
  assert.doesNotMatch(html, /id="stayTimeline"/);
  assert.doesNotMatch(html, /class="selector-bar"/);
  assert.match(html, /class="mobility-card"/);
  assert.equal((html.match(/class="mobility-phase /g) || []).length, 3);
  assert.equal((html.match(/data-jump-day="/g) || []).length, 3);
  assert.equal((html.match(/data-mobility-tab="/g) || []).length, 3);
  assert.match(html, /class="underground-map-box"/);
  assert.match(html, /class="underground-vertical"/);
  assert.match(html, /class="station-badge /);
  assert.match(html, /class="transit-exits-grid"/);
  assert.equal((html.match(/class="transit-exit-item"/g) || []).length, 6);
  assert.match(html, /id="dd-primary-tabs"/);
  assert.match(html, /id="dd-meal-tabs"/);
  assert.match(html, /id="discover-hub"/);
  assert.doesNotMatch(html, /id="hub-tabs"/);
  assert.doesNotMatch(html, /id="food-guide"/);
  assert.match(html, /id="dd-gifts-collection"/);
  assert.match(html, /id="sapporo-shopping"/);
  assert.match(html, /id="dept-walk-map"/);
  assert.match(html, /data-dept-focus="daimaru"/);
  assert.match(html, /id="dd-shopping-list"/);
  assert.match(html, /不用猶豫的主力/);
  assert.match(html, /按想買品項直衝/);
  assert.match(html, /看時間與體力再決定/);
  assert.match(html, /大丸札幌店/);
  assert.match(html, /COCONO SUSUKINO/);
  assert.match(html, /id="roomBooked"/);
  assert.match(html, /value="22896"/);
  assert.match(html, /id="dayStayCard"/);
  assert.doesNotMatch(html, /id="hotels"/);
  assert.match(html, /download="日本免稅新制_2026\.webp"/);
  assert.doesNotMatch(html, /download="日本免稅新制_2026\.png"/);
  assert.match(html, /class="read-progress"/);
  assert.match(html, /id="backToTop"/);
  // Exact ?v= values are checked against sw.js in precache-consistency.test.cjs.
  assert.match(html, /href="\.\/css\/ui-polish\.css\?v=\w+"/);
  assert.match(html, /src="\.\/js\/ui-polish\.js\?v=\w+"/);
  assert.ok(html.indexOf('./css/ui-polish.css') < html.indexOf('./css/print.css'));
});

test('ui-polish.css enforces reduced-motion & print safeguards and sw.js caches the shell', () => {
  const css = read('css/ui-polish.css');
  const js = read('js/ui-polish.js');
  const sw = read('sw.js');
  const food = read('js/food-guide.js');

  assert.match(css, /@media \(prefers-reduced-motion: reduce\)/);
  assert.match(css, /@media print/);
  assert.match(css, /\.back-to-top\.has-today-btn/);
  assert.match(js, /prefers-reduced-motion: reduce/);
  assert.match(js, /beforeprint/);
  assert.match(js, /hokkaido:daychange/);
  assert.doesNotMatch(food, /showOverview/);
  assert.match(food, /if\(!dayRoot\)return;/);
  assert.match(sw, /const CACHE_NAME='sapporo-travel-shell-v\d+'/);
  assert.match(sw, /"\.\/css\/ui-polish\.css\?v=\w+"/);
  assert.match(sw, /"\.\/js\/ui-polish\.js\?v=\w+"/);
  assert.match(sw, /gate-hotel-sapporo-exterior\.webp/);
  assert.match(sw, /gate-hotel-sapporo-room\.webp/);
});

test('every shopping venue and grocery/convenience store renders a credited exterior photograph', () => {
  const ui = read('js/ui-polish.js');
  const extractBlock = (name) => {
    const start = ui.indexOf(`const ${name} = `);
    assert.ok(start >= 0, `missing ${name}`);
    const end = ui.indexOf('\n    };\n', start);
    return vm.runInNewContext('(' + ui.slice(start + `const ${name} = `.length, end + 6) + ')');
  };
  const shops = extractBlock('SHOP_CATALOG');
  const groceries = extractBlock('GROCERY_CATALOG');
  const exteriors = extractBlock('EXTERIOR_PHOTOS');

  for (const item of [...Object.values(shops), ...Object.values(groceries)]) {
    const ext = exteriors[item.id];
    assert.ok(ext || item.photo, `missing exterior photo for ${item.id}`);
    if (ext) {
      if (ext.src.startsWith('./assets/photos/')) {
        assert.ok(ext.author && ext.license && ext.label, `${item.id} missing attribution metadata`);
      } else {
        assert.match(ext.src, /^https:\/\/(thumb|upload)\.wikimedia\.org\/wikipedia\/commons\//, `${item.id} invalid image src`);
        assert.match(ext.credit, /^https:\/\/commons\.wikimedia\.org\/wiki\/File:/, `${item.id} invalid credit url`);
        assert.ok(ext.author && ext.license && ext.label, `${item.id} missing attribution metadata`);
      }
    }
  }
  assert.match(ui, /renderExteriorPhoto\(item\)/);
  assert.match(ui, /deptSection\.querySelectorAll\('\.dept-shop-item\[data-dept-spot\]'\)/);
});
