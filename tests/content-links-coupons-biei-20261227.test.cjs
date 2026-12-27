// Run: node --test tests/content-links-coupons-biei-20261227.test.cjs
const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const path=require('node:path');
const root=path.resolve(__dirname,'..');
const read=f=>fs.readFileSync(path.join(root,f),'utf8');
const pages=['index.html',...fs.readdirSync(path.join(root,'js')).filter(f=>f.endsWith('.js')).map(f=>'js/'+f)];

function coupons(){
 const window={};
 vm.runInNewContext(read('js/coupons.js'),{window,document:{},console});
 return window;
}
function dining(){
 const window={};
 vm.runInNewContext(read('js/dining-catalog.js'),{window});
 return window.HOKKAIDO_DINING;
}

test('addresses that returned 404 on 2026/12/27 are gone',()=>{
 const dead=['www3.jrhokkaido.co.jp/time/e_index','webunkou/e/index','st/subway/jikoku','driveplaza.com/en/trip',
  'TSB/personal/credit-card/','stellarplace.net/floor"',"stellarplace.net/floor'",'cocono-susukino.jp/floor','www.apia.jp',
  'sapporofactory.jp/floor','spend/shop/duty-free','rokkatei.co.jp/shop/furano','furanowine.jp/winehouse','marusantei.shop-pro.jp','niseko-takahashi.jp/prativo'];
 for(const f of pages){const s=read(f);for(const d of dead)assert.ok(!s.includes(d),f+' still links to '+d);}
});

test('every coupon states its expiry, and coupons that end before the trip say so',()=>{
 const w=coupons();
 const state=Object.fromEntries(w.HOKKAIDO_COUPONS.map(c=>[c.id,w.getCouponExpiry(c).state]));
 for(const c of w.HOKKAIDO_COUPONS)assert.ok(c.expires===null||/^\d{4}-\d{2}-\d{2}$/.test(c.expires),c.id+' needs expires');
 assert.deepEqual(Object.keys(state).filter(k=>state[k]==='renew').sort(),['biccamera','cocokara','matsumoto','sugi']);
 assert.deepEqual(Object.keys(state).filter(k=>state[k]==='unknown'),['sundrug']);
 assert.match(w.getCouponExpiry({expires:'2027-06-18'}).text,/換新券/);
 assert.equal(w.getCouponExpiry({expires:'2027-06-19'}).state,'ok');
});

test('the wallet does not promise offline barcodes it does not have',()=>{
 const w=coupons();
 if(w.HOKKAIDO_COUPONS.some(c=>c.mode==='offline'&&c.image))return;
 assert.doesNotMatch(read('index.html'),/含離線條碼/);
 assert.match(read('index.html'),/開啟隨身優惠券夾（須連網）/);
});

test('tax-refund wording separates consumables from other goods',()=>{
 for(const f of ['index.html','js/app.js','js/checklist.js'])assert.doesNotMatch(read(f),/不可拆封|勿在境內拆封|未拆封|即穿/,f);
 assert.match(read('index.html'),/<strong>食品、藥品、化妝品<\/strong>[^<]*用掉一部分就不能退稅/);
 assert.match(read('index.html'),/<strong>衣物、電器等<\/strong>[^<]*必須帶出境/);
});

test('Day 4 offers at least four Biei lunches that are open on Monday',()=>{
 const {catalog,roster}=dining();
 const guide=read('js/food-guide.js');
 const window={};
 vm.runInNewContext(read('js/closed-day.js'),{window});
 const local=Array.from(roster['3A'].lunch).filter(id=>id.startsWith('biei'));
 assert.ok(local.length>=4);
 for(const id of local){
  const p=catalog[id];
  assert.ok(p,'missing '+id);
  assert.match(p.source,/^https:\/\//);
  assert.notEqual(window.HokkaidoClosedDay.closedStatus(p.hours,1),'closed',id+' is closed on Monday');
  assert.ok(new RegExp('[,{]\\s*'+p.zone+':\\{name:').test(guide),id+' uses unknown zone '+p.zone);
  assert.match(guide.match(/'3A':\[('shikisai'[^\]]*)\]/)[1],new RegExp("'"+p.zone+"'"));
 }
});
