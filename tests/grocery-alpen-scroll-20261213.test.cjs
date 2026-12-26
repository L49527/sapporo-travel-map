// Run: node --test tests/grocery-alpen-scroll-20261213.test.cjs
const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const path=require('node:path');
const read=f=>fs.readFileSync(path.join(__dirname,'..',f),'utf8');
const html=read('index.html');
const ui=read('js/ui-polish.js');
const guide=read('js/food-guide.js');
const app=read('js/app.js');

const literal=(source,prefix,end)=>{
 const start=source.indexOf(prefix);
 assert.ok(start>=0,'missing '+prefix);
 const body=source.slice(start+prefix.length,source.indexOf(end,start));
 return vm.runInNewContext('('+body+')');
};
// Object literals inside ui-polish.js end at the first line that is exactly '    };'.
const block=name=>{
 const start=ui.indexOf('const '+name+' = ');
 assert.ok(start>=0,'missing '+name);
 const end=ui.indexOf('\n    };\n',start);
 return vm.runInNewContext('('+ui.slice(start+('const '+name+' = ').length,end+6)+')');
};
const GROCERY_CATALOG=block('GROCERY_CATALOG');
const DAY_GROCERY=block('DAY_GROCERY');

test('grocery tab sits beside food and shopping in the day explorer',()=>{
 assert.match(html,/id="dd-tab-grocery" role="tab"[^>]*aria-controls="dd-panel-grocery"/);
 assert.match(html,/id="dd-panel-grocery" role="tabpanel" aria-labelledby="dd-tab-grocery" hidden>/);
 assert.match(html,/id="dd-grocery-list"/);
});

test('convenience stores, rest areas and room food are no longer food cards',()=>{
 const meals=literal(guide,'const MEALS=',';\n').concat(literal(guide,'const BREAKFAST_EXTRA=',';\n'));
 for(const p of meals){
  assert.doesNotMatch(p.name,/Seicomart|セイコーマート|ローソン|ファミリーマート|セブン|PA 休息站|房內簡易早餐/,p.id+' '+p.name);
 }
 for(const id of ['bf4','bf5','bf6','bt2'])assert.ok(!meals.some(p=>p.id===id),id+' still in meals');
});

test('every night has at least two stores near the stay, within the distance limits',()=>{
 const nights=['0','1','2','3','4','5','6','7'];
 for(const day of nights){
  const entry=DAY_GROCERY[day];
  assert.ok(entry,'missing grocery day '+day);
  const near=entry.ids.map(id=>GROCERY_CATALOG[id]).filter(x=>x&&x.near==='stay');
  assert.ok(near.length>=2,'day '+day+' has '+near.length+' stores near the stay');
  for(const s of near){
   assert.ok(Number.isFinite(s.lat)&&Number.isFinite(s.lng),s.id+' lacks coordinates');
   assert.ok(s.address&&s.hours&&s.query,s.id+' lacks address, hours or query');
   const walk=s.walk.match(/步行(?:約)? ?(\d+)(?:–(\d+))? ?分/);
   const drive=s.walk.match(/車程(?:約)? ?(\d+)(?:–(\d+))? ?分/);
   assert.ok(walk||drive,s.id+' needs walk or drive minutes: '+s.walk);
   if(walk)assert.ok(Number(walk[2]||walk[1])<=20,s.id+' is over 20 minutes on foot');
   // The user asked to keep the Toya station supermarket: Toya Onsen has no supermarket of its own.
   if(drive&&!s.farException)assert.ok(Number(drive[2]||drive[1])<=10,s.id+' is over 10 minutes by car');
  }
 }
 for(const id of Object.values(DAY_GROCERY).flatMap(e=>e.ids))assert.ok(GROCERY_CATALOG[id],'unknown grocery id '+id);
});

test('Alpen stores appear on the matching itinerary days',()=>{
 const expect={'5A':'alpenOtaru','6A':'alpenMiyanosawa','7':'alpenKosei'};
 for(const [day,id] of Object.entries(expect)){
  const block=ui.slice(ui.indexOf("'"+day+"': {"),ui.indexOf('}',ui.indexOf("'"+day+"': {")));
  assert.match(block,new RegExp("'"+id+"'"),id+' missing on '+day);
  assert.match(ui,new RegExp(id+": \\{[\\s\\S]*?tag: 'Alpen 戶外'"));
 }
 assert.match(ui,/'alpenTsukisamu'\]/);
 assert.doesNotMatch(ui,/alpenAsahikawa|alpenChitose/);
});

test('collapsing featured cards returns to the meal tabs',()=>{
 assert.match(guide,/if\(!expanded\[category\]\)\{[\s\S]*?category==='gifts'\?'dd-gifts-collection':'dd-meal-tabs'[\s\S]*?scrollIntoView/);
});

test('previous and next day buttons scroll back to the day section',()=>{
 assert.match(app,/const scrollToDays=\(\)=>\$\('#days'\)\.scrollIntoView/);
 assert.match(app,/\$\('#prevDay'\)\.onclick=\(\)=>\{if\(state\.day>0\)\{selectDay\(state\.day-1\);scrollToDays\(\)\}\}/);
 assert.match(app,/\$\('#nextDay'\)\.onclick=\(\)=>\{if\(state\.day<dates\.length-1\)\{selectDay\(state\.day\+1\);scrollToDays\(\)\}\}/);
});

test('day state is exposed so shopping and grocery lists follow the selected day',()=>{
 assert.match(app,/window\.state=state;/);
});

test('Toya night lists the nearest supermarket by Toya station as the only exception',()=>{
 assert.ok(DAY_GROCERY['4'].ids.includes('toyaAmart'));
 const far=Object.values(GROCERY_CATALOG).filter(s=>s.farException).map(s=>s.id);
 assert.deepStrictEqual(far,['toyaAmart']);
});
