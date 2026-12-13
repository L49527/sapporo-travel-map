const test=require('node:test');
const assert=require('node:assert');
const fs=require('node:fs');
const path=require('node:path');
const read=f=>fs.readFileSync(path.join(__dirname,'..',f),'utf8');

test('payment page is linked, styled and precached',()=>{
 const html=read('index.html');
 assert.match(html,/<a href="#payment-2027">支付優惠<\/a>/);
 assert.match(html,/id="payment-2027"/);
 assert.match(html,/href="\.\/css\/payment\.css\?v=20261213a"/);
 assert.match(read('sw.js'),/"\.\/css\/payment\.css\?v=20261213a"/);
 assert.match(read('js/ui-polish.js'),/wireTablist\(document\.getElementById\('pay-tabs'\)\)/);
});

test('payment tabs point to existing panels and only the first is visible',()=>{
 const html=read('index.html');
 const ids=[...html.matchAll(/class="pay-tab[^"]*"[^>]*aria-controls="([^"]+)"/g)].map(m=>m[1]);
 assert.deepStrictEqual(ids,['pay-panel-card','pay-panel-mobile','pay-panel-plan']);
 assert.match(html,/id="pay-panel-card" role="tabpanel" aria-labelledby="pay-tab-card">/);
 assert.match(html,/id="pay-panel-mobile" role="tabpanel" aria-labelledby="pay-tab-mobile" hidden>/);
 assert.match(html,/id="pay-panel-plan" role="tabpanel" aria-labelledby="pay-tab-plan" hidden>/);
});

test('payment page separates confirmed, expired and unannounced offers',()=>{
 const html=read('index.html');
 const sec=html.slice(html.indexOf('id="payment-2027"'),html.indexOf('id="budget"'));
 assert.match(sec,/查核基準日 2026\/12\/13/);
 assert.ok((sec.match(/pay-card is-ok/g)||[]).length===4);
 assert.match(sec,/6 月的行動支付活動都還沒公告/);
 assert.match(sec,/全支付/);
 assert.match(sec,/台新 Pay\+/);
 assert.doesNotMatch(sec,/utm_source/);
 for(const m of sec.matchAll(/target="_blank"([^>]*)/g))assert.match(m[1],/rel="noopener noreferrer"/);
});
