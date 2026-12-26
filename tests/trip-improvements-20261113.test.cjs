// Run: node --test tests/trip-improvements-20261113.test.cjs
const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const path=require('node:path');
const root=path.resolve(__dirname,'..');
const read=f=>fs.readFileSync(path.join(root,f),'utf8');
const {closedStatus,tripWeekday}=require('../js/closed-day.js');

test('trip weekdays start on Friday 2027-06-11',()=>{
 assert.equal(tripWeekday(0),5);
 assert.equal(tripWeekday(4),2);
 assert.equal(tripWeekday(6),4);
});

test('closedStatus reads single days, lists, ranges and nth-week closures',()=>{
 assert.equal(closedStatus('09:00–15:00；週四休',4),'closed');
 assert.equal(closedStatus('09:00–15:00；週四休',3),null);
 assert.equal(closedStatus('11:30–15:00；週二・三休',3),'closed');
 assert.equal(closedStatus('週六 10:30–16:00；週一–五休',4),'closed');
 assert.equal(closedStatus('週六 10:30–16:00；週一–五休',6),null);
 assert.equal(closedStatus('第 1・3・5 週二休',2),'maybe');
 assert.equal(closedStatus('週三休，另第 1–3 週二休',3),'closed');
 assert.equal(closedStatus('不定休（週三常休）',3),null);
 assert.equal(closedStatus('',3),null);
});

test('Plan A lunch on Thursday 6/17 flags the three closed Shakotan shops',()=>{
 const sandbox={window:{}};
 vm.runInNewContext(read('js/dining-catalog.js'),sandbox);
 const {catalog,roster}=sandbox.window.HOKKAIDO_DINING;
 const closed=Array.from(roster['6A'].lunch).filter(id=>closedStatus(catalog[id]?.hours,tripWeekday(6))==='closed');
 assert.deepEqual(closed.sort(),['shakotanFuji','shakotanNakamuraya','shakotanSugino']);
});

// Evaluate the itinerary data and getDay() from app.js without a DOM.
function loadItinerary(url='/',saved={}){
 const ctx={
  document:{addEventListener(){}},
  location:new URL(url,'https://l49527.github.io/sapporo-travel-map/'),
  localStorage:{getItem:key=>saved[key]??null},
  URL,URLSearchParams
 };
 vm.runInNewContext(read('js/app.js')+'\nObject.assign(this,{getDay,state,readTripUrl,tripShareUrl});',ctx);
 return ctx;
}

test('6/19 is fixed to booked STARLUX JX851 at 16:25 with airport and tax-refund schedule',()=>{
 const ctx=loadItinerary();
 const day=ctx.getDay(8);
 assert.equal(day.flight,'late');
 assert.equal(day.flightTime,'16:25');
 assert.match(day.desc,/JX851/);
 assert.equal(day.stops.find(s=>s[1]==='抵達國際線航廈')[0],'13:25 前');
 assert.equal(day.stops.find(s=>s[1]==='離開札幌、前往新千歲機場')[0],'11:10–11:25');
 assert.ok(day.stops.some(s=>/購物/.test(s[1])));
});

test('share URLs omit legacy flight parameters and fall back cleanly',()=>{
 const sender=loadItinerary();
 sender.state.day=8;
 const share=new URL(sender.tripShareUrl());
 assert.equal(share.searchParams.has('flight'),false);
 assert.equal(share.searchParams.has('flightTime'),false);
 assert.equal(share.searchParams.get('day'),'9');

 const legacy=loadItinerary('?plan=C&car=0&day=9&flight=early&flightTime=10:00');
 legacy.readTripUrl();
 assert.equal(legacy.state.flight,'late');
 assert.equal(legacy.state.flightTime,'16:25');
 assert.equal(legacy.state.day,8);
});

test('Plan A covers the 5-day 730 km loop and archived plan B links fall back to A',()=>{
 const ctx=loadItinerary();
 ctx.state.plan='A';
 assert.match(ctx.getDay(2).title,/富田農場/);
 assert.match(ctx.getDay(3).title,/美瑛|青池/);
 assert.match(ctx.getDay(4).title,/洞爺湖/);
 assert.match(ctx.getDay(5).title,/高橋牧場/);
 assert.match(ctx.getDay(6).title,/積丹|神威岬/);

 const legacy=loadItinerary('?plan=C&day=2');
 legacy.readTripUrl();
 assert.equal(legacy.state.plan,'A');
 assert.equal(legacy.state.car,5);
});

test('Driving distances use realistic 730 km loop totals',()=>{
 const app=read('js/app.js');
 assert.match(app,/約 730 km/);
 assert.doesNotMatch(app,/約 666 km/);
 assert.doesNotMatch(app,/400–450 公里/);
});

test('page wires the flight switch, today button and closed-day helper',()=>{
 const html=read('index.html');
 assert.match(html,/id="flightSwitch"/);
 assert.match(html,/id="todayBtn"/);
 assert.ok(html.indexOf('./js/closed-day.js')<html.indexOf('./js/food-guide.js'),'closed-day.js must load before food-guide.js');
 assert.doesNotMatch(html,/點選左側日期/);
 assert.match(read('sw.js'),/"\.\/js\/closed-day\.js(?:\?v=[^"]+)?"/);
});
