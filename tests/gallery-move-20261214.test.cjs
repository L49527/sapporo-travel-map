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
test('mobile nav counts the gallery under 支付, not 行程',()=>{
 const nav=read('js/mobile-nav.js');
 assert.match(nav,/key: 'trip'[^\n]*sections: \['#routes'\]/);
 assert.match(nav,/key: 'pay'[^\n]*'#realGallery'/);
});
test('gallery is a full-width deep band',()=>{
 assert.match(read('css/layout-ux.css'),/\.photo-gallery \{[^}]*max-width: none;[^}]*background: var\(--deep/);
});
