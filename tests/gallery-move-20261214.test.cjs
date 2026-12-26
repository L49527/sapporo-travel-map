const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const read=f=>fs.readFileSync(path.join(__dirname,'..',f),'utf8');
const html=read('index.html');
test('story section and realGallery are gone; payment sits directly before budget',()=>{
 assert.doesNotMatch(html,/class="story"|storyImg|BEYOND THE CITY/);
 assert.doesNotMatch(html,/id="realGallery"|class="photo-gallery|北海道實景圖|href="#realGallery"/);
 const order=['id="routes"','id="days"','id="payment-2027"','id="budget"'].map(x=>html.indexOf(x));
 assert(order.every(i=>i>0));
 assert.deepEqual([...order].sort((a,b)=>a-b),order);
});
test('no leftover story or gallery styles or scripts',()=>{
 for(const f of ['css/site.css','css/ui-polish.css','js/app.js','js/interaction-effects.js','js/page-fallbacks.js','js/mobile-nav.js'])
  assert.doesNotMatch(read(f),/\.story\b|story-(photo|copy|layout)|storyImg/,f);
 for(const f of ['css/site.css','css/layout-ux.css','css/ui-polish.css','js/interaction-effects.js'])
  assert.doesNotMatch(read(f),/\.photo-gallery\b|gallery-shot|#realGallery/,f);
});
// 2026-12-16: the bottom bar became the trip-day bar (date, 時程, 地圖, 美食, 購物).
// Pre-trip pages are reached from the ☰ menu instead.
test('bottom bar is the trip-day bar; 支付 and 準備 stay in the ☰ menu',()=>{
 const nav=read('js/mobile-nav.js');
 for(const key of ['plan','map','food','shop'])assert.match(nav,new RegExp("key: '"+key+"'"));
 assert.doesNotMatch(nav,/key: 'pay'/);
 const menu=read('index.html').match(/<nav aria-label="網站主選單"[^>]*>(.*?)<\/nav>/)[1];
 for(const id of ['payment-2027','checklist'])assert.match(menu,new RegExp('href="#'+id+'"'));
 assert.doesNotMatch(menu,/href="#realGallery"/);
});
