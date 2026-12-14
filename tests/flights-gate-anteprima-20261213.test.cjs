const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('fs');
const path=require('path');
const root=path.join(__dirname,'..');
const read=f=>fs.readFileSync(path.join(root,f),'utf8');

test('6/17–19 Sapporo is booked at THE GATE and counted in budget',()=>{
 const app=read('js/app.js');
 const html=read('index.html');
 assert.match(app,/dates:'6\/17–6\/19',nights:'2 晚',city:'札幌',hotel:'THE GATE HOTEL 札幌 by HULIC',selected:true/);
 assert.match(html,/id="roomBooked4"[^>]*value="18316"/);
 assert.match(app,/'roomBooked4'/);
 assert.match(app,/value\('roomBooked3'\)\+value\('roomBooked4'\)/);
 assert.match(app,/Gate Hotel 6\/17–19 2 晚分攤/);
 assert.doesNotMatch(html,/6\/17–19 札幌待訂/);
 assert.doesNotMatch(read('js/checklist.js'),/hotelLoopA/); // booked stays are no longer checklist reminders
});

test('booked EVA flights drive arrival day, departure default and budget',()=>{
 const app=read('js/app.js');
 const html=read('index.html');
 assert.match(app,/BOOKED_FLIGHT_TIME='16:15'/);
 assert.match(app,/\['15:00–16:00','抵達新千歲機場'/);
 assert.match(html,/id="flight"[^>]*value="25905"/);
 // Journey line on the route section shows both booked flights.
 assert.match(html,/<span>桃園 10:10<\/span><span class="trip-arrow">→ <\/span><span>新千歲 15:00<\/span>/);
 assert.match(html,/<span>新千歲 16:15<\/span><span class="trip-arrow">→ <\/span><span>桃園 19:15<\/span>/);
});

test('ANTEPRIMA stores appear in Daimaru, Mitsukoshi and the shopping day',()=>{
 const html=read('index.html');
 assert.match(html,/3F ANTEPRIMA\/WIREBAG/);
 assert.match(html,/札幌三越有 ANTEPRIMA 專櫃/);
 assert.match(read('js/app.js'),/3F ANTEPRIMA\/WIREBAG/);
});

test('Toya Manseikaku price is booked and all 8 nights use paid amounts',()=>{
 const app=read('js/app.js');
 const html=read('index.html');
 assert.match(html,/id="roomBooked5"[^>]*value="17245"/);
 assert.match(app,/'roomBooked5'/);
 assert.match(app,/¥83,981/);
 assert.doesNotMatch(html,/id="roomTriple"|id="roomMode"|id="roomSecond"/);
 assert.doesNotMatch(app,/房價待補/);
 assert.match(app,/洞爺湖萬世閣 1 晚分攤/);
});
