const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const read=f=>fs.readFileSync(path.join(__dirname,'..',f),'utf8');
const html=read('index.html');
test('story section is gone and gallery sits between payment and budget',()=>{
 assert.doesNotMatch(html,/class="story"|storyImg|BEYOND THE CITY/);
 const order=['id="routes"','id="days"','id="payment-2027"','id="realGallery"','id="budget"'].map(x=>html.indexOf(x));
 assert(order.every(i=>i>0));
 assert.deepEqual([...order].sort((a,b)=>a-b),order);
});
test('no leftover story styles or scripts',()=>{
 for(const f of ['css/site.css','css/ui-polish.css','js/app.js','js/interaction-effects.js','js/page-fallbacks.js','js/mobile-nav.js'])
  assert.doesNotMatch(read(f),/\.story\b|story-(photo|copy|layout)|storyImg/,f);
});
// 2026-12-16: the bottom bar became the trip-day bar (date, 時程, 地圖, 美食, 購物).
// Pre-trip pages, the gallery included, are reached from the ☰ menu instead.
test('bottom bar is the trip-day bar; gallery, 支付 and 準備 stay in the ☰ menu',()=>{
 const nav=read('js/mobile-nav.js');
 for(const key of ['plan','map','food','shop'])assert.match(nav,new RegExp("key: '"+key+"'"));
 assert.doesNotMatch(nav,/key: 'pay'/);
 const menu=read('index.html').match(/<nav aria-label="網站主選單"[^>]*>(.*?)<\/nav>/)[1];
 for(const id of ['realGallery','payment-2027','checklist'])assert.match(menu,new RegExp('href="#'+id+'"'));
});
test('gallery is a full-width deep band',()=>{
 assert.match(read('css/layout-ux.css'),/\.photo-gallery \{[^}]*max-width: none;[^}]*background: var\(--deep/);
});
