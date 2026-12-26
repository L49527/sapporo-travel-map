const test=require('node:test');
const assert=require('node:assert');
const fs=require('node:fs');
const path=require('node:path');
const read=f=>fs.readFileSync(path.join(__dirname,'..',f),'utf8');

test('payment page is linked, styled and precached',()=>{
 const html=read('index.html');
 assert.match(html,/<a href="#payment-2027">支付優惠<\/a>/);
 assert.match(html,/id="payment-2027"/);
 assert.match(html,/href="\.\/css\/payment\.css\?v=\w+"/);
 assert.match(read('sw.js'),/"\.\/css\/payment\.css\?v=\w+"/);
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

test('payment page focuses on June 2027 confirmed offers and Q2 tracking without 2026-end expired tables',()=>{
 const html=read('index.html');
 const sec=html.slice(html.indexOf('id="payment-2027"'),html.indexOf('id="budget"'));
 assert.match(sec,/查核基準日 2026\/12\/13/);
 assert.equal((sec.match(/pay-card is-ok/g)||[]).length,7);
 assert.match(sec,/Richart 卡「玩旅刷」/);
 assert.match(sec,/台新雙幣卡（日圓）/);
 assert.match(sec,/聯邦 LINE Bank 聯名卡/);
 assert.match(sec,/Alpen \/ Sports DEPO/);
 assert.doesNotMatch(sec,/三井 Outlet 札幌北廣島/);
 assert.doesNotMatch(sec,/EDION 愛電王/);
 assert.match(sec,/鎖定 2027 年 Q2（4–6 月）PayPay 跨境檔期/);
 assert.match(sec,/全支付/);
 assert.match(sec,/台新 Pay\+/);
 assert.doesNotMatch(sec,/2026\/12\/31/);
 assert.doesNotMatch(sec,/2026 Q4 公告/);
 assert.doesNotMatch(sec,/utm_source/);
 for(const m of sec.matchAll(/target="_blank"([^>]*)/g))assert.match(m[1],/rel="noopener noreferrer"/);
});
