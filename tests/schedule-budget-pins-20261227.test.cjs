// Run: node --test tests/schedule-budget-pins-20261227.test.cjs
const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const path=require('node:path');
const root=path.resolve(__dirname,'..');
const read=f=>fs.readFileSync(path.join(root,f),'utf8');
const V6='sapporo2027_budget_v6',V7='sapporo2027_budget_v7';

// Load app.js with the real budget defaults from index.html and a fake localStorage.
function loadApp(saved={}){
 const store={...saved};
 const fields={};
 for(const [tag] of read('index.html').matchAll(/<input id="[^"]+"[^>]*type="number"[^>]*>/g)){
  const value=tag.match(/value="([^"]*)"/)[1];
  fields[tag.match(/id="([^"]+)"/)[1]]={value,defaultValue:value,dataset:{}};
 }
 const ctx={
  document:{addEventListener(){},querySelector:s=>fields[s.slice(1)]||null,querySelectorAll:()=>[]},
  location:new URL('https://example.com/'),
  localStorage:{getItem:k=>store[k]??null,setItem(k,v){store[k]=String(v);},removeItem(k){delete store[k];}},
  URL,URLSearchParams
 };
 vm.runInNewContext(read('js/app.js')+'\nObject.assign(this,{getDay,saveBudget,restoreBudget});',ctx);
 return {ctx,fields,store};
}
const minutes=t=>{const m=t.match(/(\d{1,2}):(\d{2})/);return m?Number(m[1])*60+Number(m[2]):null;};

test('timeline stops start in time order on all nine days',()=>{
 const {ctx}=loadApp();
 for(let i=0;i<9;i++){
  const starts=Array.from(ctx.getDay(i).stops,s=>minutes(s[0])).filter(n=>n!==null);
  assert.deepEqual(starts,[...starts].sort((a,b)=>a-b),'Day '+(i+1)+' is out of order');
 }
});

test('Day 9 checks out with the bags before the train to the airport',()=>{
 const {ctx}=loadApp();
 const stops=ctx.getDay(8).stops;
 const out=stops.findIndex(s=>/退房/.test(s[1])),leave=stops.findIndex(s=>/離開札幌/.test(s[1]));
 assert.ok(out>=0&&out<leave);
 assert.ok(minutes(stops[out][0])<=minutes(stops[leave][0]));
 assert.doesNotMatch(stops.flat().join(''),/11:45/);
});

test('Day 5 leaves room for the 3 h 30 min drive and puts Noboribetsu before Toya',()=>{
 const {ctx}=loadApp();
 const stops=ctx.getDay(4).stops;
 const drive=stops.find(s=>/南下洞爺湖/.test(s[1]));
 const [from,to]=drive[0].split('–').map(minutes);
 assert.ok(to-from>=210,'drive slot is '+(to-from)+' min');
 const at=re=>stops.findIndex(s=>re.test(s[1]));
 assert.ok(at(/登別地獄谷/)<at(/洞爺湖溫泉街午餐/));
});

for(const oldFare of ['25905','24801'])test('budget: stale v6 default fare '+oldFare+' is dropped, amounts the visitor typed are kept',()=>{
 const old={flight:oldFare,roomBooked:'22896',food:'1500',rail:'2600',car:'4800',railEdited:false};
 const {ctx,fields,store}=loadApp({[V6]:JSON.stringify(old)});
 ctx.restoreBudget();
 assert.equal(fields.flight.value,'24016');
 assert.equal(fields.food,undefined); // Stored for compatibility only.
 assert.equal(fields.rail.value,'1200');
 ctx.saveBudget();
 assert.deepEqual(JSON.parse(store[V7]),{food:'1500'});
 assert.equal(store[V6],undefined);
});

test('budget: untouched fields are not stored, edited fields survive a reload',()=>{
 const first=loadApp();
 first.ctx.restoreBudget();
 first.ctx.saveBudget();
 assert.deepEqual(JSON.parse(first.store[V7]),{});
 first.fields.flight.value='23000';
 first.fields.rail.value='1800';
 first.fields.rail.dataset.manuallyEdited='yes';
 first.ctx.saveBudget();
 const second=loadApp(first.store);
 second.ctx.restoreBudget();
 assert.equal(second.fields.flight.value,'23000');
 assert.equal(second.fields.rail.value,'1800');
 assert.equal(second.fields.rail.dataset.manuallyEdited,'yes');
});

test('budget: broken saved data falls back to the defaults',()=>{
 const {ctx,fields}=loadApp({[V7]:'{oops'});
 assert.doesNotThrow(()=>ctx.restoreBudget());
 assert.equal(fields.flight.value,'24016');
});

test('Takahashi Farm and Jigokudani pins sit at the real places on every map',()=>{
 const near=(lat,lng,ref,name)=>{
  const rad=Math.PI/180;
  const m=6371000*Math.hypot((lng-ref[1])*rad*Math.cos(ref[0]*rad),(lat-ref[0])*rad);
  assert.ok(m<300,name+' is '+Math.round(m)+' m away');
 };
 const FARM=[42.8376,140.6761],HELL_VALLEY=[42.4982,141.1480]; // OpenStreetMap
 const map=read('js/map.js'),food=read('js/food-guide.js'),polish=read('js/ui-polish.js');
 const pick=(src,re)=>{const m=src.match(re);assert.ok(m,'missing '+re);return [Number(m[1]),Number(m[2])];};
 const [fLng,fLat]=pick(map,/niseko:\{[^}]*point:\[([\d.]+),([\d.]+)\]/);
 near(fLat,fLng,FARM,'route map farm');
 near(...pick(food,/\['二世谷高橋牧場',([\d.]+),([\d.]+)\]/),FARM,'day map farm');
 near(...pick(food,/niseko:\{name:'[^']+',lat:([\d.]+),lng:([\d.]+)\}/),FARM,'food zone farm');
 near(...pick(polish,/id: 'nisekoMilk',[\s\S]*?lat: ([\d.]+),\s*lng: ([\d.]+)/),FARM,'shopping farm');
 const [hLng,hLat]=pick(map,/noboribetsu:\{[^}]*point:\[([\d.]+),([\d.]+)\]/);
 near(hLat,hLng,HELL_VALLEY,'route map Jigokudani');
 near(...pick(food,/\['登別地獄谷（備選）',([\d.]+),([\d.]+)\]/),HELL_VALLEY,'day map Jigokudani');
});
