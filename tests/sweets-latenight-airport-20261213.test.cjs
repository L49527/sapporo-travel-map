// Run: node --test tests/sweets-latenight-airport-20261213.test.cjs
const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const path=require('node:path');
const read=f=>fs.readFileSync(path.join(__dirname,'..',f),'utf8');
const html=read('index.html');
const ui=read('js/ui-polish.js');
const guide=read('js/food-guide.js');
const ctx={window:{}};vm.runInNewContext(read('js/dining-catalog.js'),ctx);
const {catalog,roster}=ctx.window.HOKKAIDO_DINING;
const extra=vm.runInNewContext('('+guide.slice(guide.indexOf('const EXTRA_MEALS=')+18,guide.indexOf(';\n',guide.indexOf('const EXTRA_MEALS=')))+')');
const find=id=>catalog[id]||extra.find(p=>p.id===id);
const block=name=>{
 const start=ui.indexOf('const '+name+' = ');
 const end=ui.indexOf('\n    };\n',start);
 return vm.runInNewContext('('+ui.slice(start+('const '+name+' = ').length,end+6)+')');
};

test('food panel has sweets and late-night tabs with their own groups',()=>{
 for(const key of ['sweets','latenight']){
  assert.match(html,new RegExp('id="dd-meal-tab-'+key+'" role="tab"[^>]*aria-controls="dd-group-'+key+'"'));
  assert.match(html,new RegExp('id="dd-group-'+key+'" role="tabpanel"'));
  assert.match(html,new RegExp('id="dd-meals-'+key+'"'));
  assert.match(html,new RegExp('data-dd-expand="'+key+'"'));
 }
 assert.match(html,/>點心<\/button>/);
 assert.match(html,/>宵夜<\/button>/);
 assert.match(guide,/const MEAL_KEYS=\['breakfast','lunch','dinner','sweets','latenight'\]/);
 assert.match(ui,/'dd-meal-tab-sweets', '點心'/);
});

test('every stay day lists sweets, and late night everywhere except Lake Toya',()=>{
 for(const key of ['0','1A','2A','3A','4A','5A','6A','7']){
  const r=roster[key];
  assert.ok(r.sweets&&r.sweets.length>=1,key+' has no sweets');
  // Lake Toya Onsen has no verified late-night restaurant; the tab shows a note instead.
  if(key!=='4A')assert.ok(r.latenight&&r.latenight.length>=1,key+' has no late-night food');
  for(const id of [...r.sweets,...(r.latenight||[])])assert.ok(find(id),'unknown id '+id+' on '+key);
 }
 assert.equal(roster['8'].latenight.length,0);
 assert.ok(roster['8'].sweets.length>=3);
});

test('late-night places stay open past 21:00',()=>{
 const ids=new Set(Object.values(roster).flatMap(r=>r.latenight||[]));
 for(const id of ids){
  const hours=find(id).hours;
  const late=/翌|24:00|2[1-3]:\d\d|深夜/.test(hours);
  assert.ok(late,id+' does not look open late: '+hours);
 }
});

test('dessert shops left lunch and dinner',()=>{
 for(const r of Object.values(roster)){
  for(const id of ['furanoCampana','furanoMorinotokei','x-tomita'])assert.ok(!(r.lunch||[]).includes(id),id+' still in lunch');
  assert.ok(!(r.dinner||[]).includes('citySato'),'citySato still in dinner');
  assert.ok(!(r.dinner||[]).includes('furanoMorinotokei'));
 }
});

test('departure day lists individual New Chitose terminal shops',()=>{
 const shops=block('SHOP_CATALOG');
 const day=ui.slice(ui.indexOf("'8': {"),ui.indexOf(']',ui.indexOf("'8': {")));
 const ids=[...day.matchAll(/'(cts\w+)'/g)].map(m=>m[1]);
 assert.ok(ids.length>=8,'only '+ids.length+' airport shops');
 for(const id of ids){
  const s=shops[id];
  assert.ok(s,'unknown shop '+id);
  assert.ok(s.hours&&s.floor&&s.query&&s.tag,id+' lacks hours, floor link, query or tag');
  assert.match(s.floor,/^https:\/\/www\.hokkaido-airports\.com\//);
 }
 assert.ok(ids.includes('ctsRoyceWorld')&&ids.includes('ctsDutyFree'));
});
