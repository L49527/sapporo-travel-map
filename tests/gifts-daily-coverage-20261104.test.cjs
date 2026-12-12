const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const root=path.resolve(__dirname,'..');
const food=fs.readFileSync(path.join(root,'js/food-guide.js'),'utf8');
function val(prefix){
 const at=food.indexOf(prefix);
 assert.ok(at>=0,'Missing '+prefix);
 return eval('('+food.slice(at+prefix.length,food.indexOf(';',at+prefix.length))+')');
}
const GIFTS=val('const GIFTS=');
const EXTRA=val('const EXTRA_GIFTS=');
const DAYS=val('const GIFT_DAYS=');
const ZONE=val('const GIFT_ZONE=');
const HOURS=val('const SHOP_HOURS=');

const dayPlanZones={
 '0':['station','susukino','odori'],
 '1A':['station','odori','nijo','susukino'],
 '1B':['otaru','sakaimachi','yoichi','station','susukino','odori'],
 '2A':['asahikawa','biei','furano'],
 '2B':['asahikawa','biei','furano'],
 '3A':['tomita','furano','shikotsu'],
 '3B':['biei','tomita','furano'],
 '4A':['shikotsu','noboribetsu','toyako','station'],
 '4B':['asahikawa','station','odori','toyako'],
 '5A':['toyako','niseko','otaru','sakaimachi','yoichi'],
 '5B':['toyako','noboribetsu','station'],
 '6A':['otaru','sakaimachi','yoichi','shakotan','station','susukino'],
 '6B':['toyako','station','odori','susukino'],
 '7':['station','odori','nijo','susukino'],
 '8':['station','airport']
};

function giftsFor(day,plan){
 const key=String(day)+plan;
 const zones=dayPlanZones[key]||dayPlanZones[String(day)];
 const ids=DAYS[key]||DAYS[String(day)]||[];
 return [
  ...GIFTS.filter(g=>ids.includes(g.id)).map(g=>({id:g.id,zone:ZONE[g.id]})),
  ...EXTRA.filter(g=>g.index===day||(Array.isArray(g.days)&&g.days.includes(day))).map(g=>({id:g.id,zone:g.zone}))
 ].filter(g=>g.zone&&zones.includes(g.zone));
}

test('Source lists include at least three gift candidates per day across Plan A and Plan B',()=>{
 for(const plan of ['A','B']){
  for(let day=0;day<=8;day++){
   const list=giftsFor(day,plan);
   assert.ok(list.length>=3,`Plan ${plan} Day ${day} only has ${list.length} gifts`);
   assert.equal(new Set(list.map(g=>g.id)).size,list.length,`Plan ${plan} Day ${day} repeats a gift`);
  }
 }
});

test('Every gift candidate has concrete opening hours and a source',()=>{
 const all=[...GIFTS,...EXTRA];
 for(const g of all){
  const h=HOURS[g.id];
  assert.ok(h,'missing hours for '+g.id);
  assert.match(h.display,/\d{2}:\d{2}/,'hours for '+g.id+' must contain a time');
  assert.doesNotMatch(h.display,/待確認|請查|待核實/,'hours for '+g.id+' are still a placeholder');
  assert.ok(/^https?:\/\//.test(h.source),'hours source for '+g.id);
  assert.ok(/^https?:\/\//.test(g.source),'shop source for '+g.id);
 }
});

test('Gift shop photos referenced by users are precached',()=>{
 const mappings=val('const USER_RESTAURANT_PHOTOS=');
 const sw=fs.readFileSync(path.join(root,'sw.js'),'utf8');
 for(const id of ['s7','x-joz','gx-joz','gx-shik']){
  assert.ok(mappings[id],'photo mapping for '+id);
  assert.ok(sw.includes('./assets/photos/restaurants/'+mappings[id]),mappings[id]+' not precached');
 }
});

test('wine cheddar photo is not assigned to lavender products',()=>{
 const meals=val('const USER_RESTAURANT_PHOTOS=');
 const specialties=val('const USER_SPECIALTY_PHOTOS=');
 assert.equal(meals['gx-furano'],undefined);
 assert.equal(specialties.s12,'farmTomitaSouvenirs.webp');
});

test('Day 3 (6/14) combines lavender gifts and retains both purchase locations across Plan A and Plan B',()=>{
 const vm=require('node:vm');
 const start=food.indexOf('function allFor(ctx){');
 const end=food.indexOf('\n}\n\n/* Images',start)+2;
 assert.ok(start>=0&&end>start);
 for(const plan of ['A','B']){
  const zones=dayPlanZones['3'+plan];
  const environment={
   window:{HOKKAIDO_DINING:{roster:{}}},
   state:{plan,car:plan==='A'?5:3}, BREAKFAST_ROSTER:{}, BREAKFAST_VENUES:[],
   MEAL_ZONE:{}, MEALS:[], EXTRA_MEALS:[],
   ZONES:Object.fromEntries(zones.map(zone=>[zone,{}])),
   GIFTS, EXTRA_GIFTS:EXTRA, GIFT_DAYS:DAYS, GIFT_ZONE:ZONE
  };
  const allFor=vm.runInNewContext('('+food.slice(start,end)+')',environment);
  const gifts=allFor({day:3,plan,zones}).gifts;
  const lavender=gifts.filter(g=>g.id==='s11');
  assert.equal(lavender.length,1);
  assert.equal(gifts.some(g=>g.id==='gx-furano'),false);
  assert.deepEqual(Array.from(lavender[0].locations,p=>p.id),['gx-furano','s11']);
  assert.ok(gifts.some(g=>g.id==='s12'));
  assert.equal(gifts.some(g=>g.id==='gx-shik'),plan==='A');
  assert.equal(gifts.some(g=>g.id==='gx-biei'),plan==='B');
 }
});
