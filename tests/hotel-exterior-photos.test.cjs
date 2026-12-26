const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');

const candidateRoots=[path.resolve(__dirname,'..'),path.resolve(__dirname,'../..')];
const root=candidateRoots.find(r=>fs.existsSync(path.join(r,'js/app.js'))) || candidateRoots[0];
const appPath=fs.existsSync(path.join(__dirname,'app.js'))
  ? path.join(__dirname,'app.js')
  : path.join(root,'js/app.js');
const app=fs.readFileSync(appPath,'utf8');

function parseHotels(){
  const start=app.indexOf('const hotels=');
  assert.ok(start>=0,'hotel data is present');
  const arrayStart=app.indexOf('[',start);
  const arrayEnd=app.indexOf('];',arrayStart)+1;
  assert.ok(arrayEnd>arrayStart,'hotel data closes cleanly');
  return Function('return '+app.slice(arrayStart,arrayEnd))();
}

test('every hotel recommendation has photos and room data for 3 adults at 27 m² or larger',()=>{
  const hotels=parseHotels();
  assert.equal(hotels.length,5);
  const gate=hotels.find(h=>h.name==='THE GATE HOTEL 札幌 by HULIC');
  assert.ok(gate,'THE GATE HOTEL 札幌 by HULIC is present');
  assert.equal(gate.selected,true);
  assert.equal(gate.roomSizes[0].area,34);
  assert.match(gate.bookingUrl,/^https:\/\/www\.booking\.com\/hotel\/jp\/the-gate-zha-huang-by-hulic/);
  for(const hotel of hotels){
    assert.match(hotel.photo,/^(https:\/\/|\.\/assets\/)/,hotel.name+' photo URL');
    assert.match(hotel.photoSource,/^https:\/\//,hotel.name+' source URL');
    assert.match(hotel.photoAlt,/^(https:\/\/|\.\/assets\/)/,hotel.name+' room image URL');
    assert.match(hotel.photoAltSource,/^https:\/\//,hotel.name+' room source URL');
    assert.ok(hotel.roomType,hotel.name+' room type');
    assert.match(hotel.roomSizeSource,/^https:\/\//,hotel.name+' room size source');
    assert.ok(hotel.roomSizes.length,hotel.name+' has room sizes');
    assert.ok(hotel.roomSizes.every(({area})=>Number.isFinite(area)&&area>=27),hotel.name+' meets the 27 m² minimum');
    assert.match(hotel.facilities,/洗衣/,hotel.name+' laundry information');
    assert.notEqual(hotel.photo,hotel.photoSource,hotel.name+' uses an image URL');
  }
  assert.ok(hotels.every(h=>h.photoAlt),'every hotel has an interior photo for the second slide');
});

test('stay card renders photo, source link and booking facts',()=>{
  assert.match(app,/class="stay-card-photo hotel-photo/);
  assert.match(app,/照片來源 ↗/);
  assert.match(app,/loading="lazy"/);
  assert.match(app,/data-fallback/);
  assert.match(app,/photo-missing/);
  assert.match(app,/data-slides/);
  assert.match(app,/setInterval/);
  assert.match(app,/class="stay-card-facts"/);
  assert.doesNotMatch(app,/function renderHotels|data-filter|ico:"/);
});

function loadStayCard(){
  const vm=require('node:vm');
  const host={className:'',innerHTML:'',querySelectorAll:()=>[]};
  const strip={innerHTML:''};
  const context=vm.createContext({
    hotels:parseHotels(),
    state:{plan:'A',day:0},
    hotelPhotoTimers:[],
    $:selector=>selector==='#dayStayCard'?host:selector==='#stayTimeline'?strip:null,
    $$:()=>[],
    clean:s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])),
    window:{},
    clearInterval(){},
    selectDay(){}
  });
  const stayStart=app.indexOf('const STAY_SCHEDULES');
  const stayEnd=app.indexOf('const BOOKED_FLIGHT_TIME');
  vm.runInContext(app.slice(stayStart,stayEnd).replace('const STAY_SCHEDULES','var STAY_SCHEDULES'),context);
  const start=app.indexOf('function stayForDay(');
  const end=app.indexOf('function renderControls(',start);
  assert.ok(start>0&&end>start,'stay card helpers are present');
  vm.runInContext(app.slice(start,end),context);
  return {context,host,strip};
}

test('each trip day shows tonight’s stay inside the daily itinerary',()=>{
  const {context,host,strip}=loadStayCard();
  const expected=['THE GATE HOTEL 札幌 by HULIC','THE GATE HOTEL 札幌 by HULIC','Winery Hotel and Condominium HITOHANA','Winery Hotel and Condominium HITOHANA','洞爺湖萬世閣飯店 Lakeside Terrace','OMO5 Otaru by Hoshino Resorts','THE GATE HOTEL 札幌 by HULIC','THE GATE HOTEL 札幌 by HULIC'];
  expected.forEach((name,day)=>{
    context.state.day=day;
    context.renderStayCard(day);
    assert.match(host.innerHTML,new RegExp(name.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')),'day '+(day+1));
  });
  context.renderStayCard(0);
  assert.equal(host.className,'stay-card');
  assert.match(host.innerHTML,/第 1 晚／共 2 晚/);
  assert.match(host.innerHTML,/¥111,504/);
  context.renderStayCard(1);
  assert.equal(host.className,'stay-card is-continued');
  assert.match(host.innerHTML,/續住同一間，不用搬行李/);
  context.renderStayCard(4);
  assert.match(host.innerHTML,/BACKUP · 備選住宿/);
  assert.match(host.innerHTML,/洞爺湖乃之風渡假飯店/);
  assert.match(host.innerHTML,/toya-nonokaze-exterior/);
  assert.match(host.innerHTML,/¥83,981/);
  context.renderStayCard(8);
  assert.equal(host.className,'stay-card is-none');
  assert.match(host.innerHTML,/返台，無住宿/);
  context.state.day=2;
  context.renderStayStrip();
  assert.equal((strip.innerHTML.match(/data-stay-start=/g)||[]).length,5);
  assert.equal((strip.innerHTML.match(/aria-current="true"/g)||[]).length,1);
  assert.match(strip.innerHTML,/is-current" data-stay-start="2"/);
});

test('booked hotels rotate real exterior and room photos stored locally',()=>{
  const fs=require('node:fs'),path=require('node:path');
  const booked=parseHotels().filter(h=>h.name!=='洞爺湖乃之風渡假飯店');
  assert.equal(booked.length,4);
  for(const h of booked){
    assert.ok(!h.photoNote,`${h.name} uses real hotel photos, not a scenery stand-in`);
    assert.ok(Array.isArray(h.photos)&&h.photos.length>=2,`${h.name} has at least 2 slides`);
    assert.match(h.photos[0].label,/^外觀/,`${h.name} starts with the exterior`);
    assert.ok(h.photos.some(p=>/房/.test(p.label)),`${h.name} includes a room photo`);
    for(const p of h.photos)assert.ok(fs.existsSync(path.join(__dirname,'..',p.src)),p.src);
  }
  assert.match(app,/data-photo-index/);
  assert.match(app,/aria-pressed/);
});
