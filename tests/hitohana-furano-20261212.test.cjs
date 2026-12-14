const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('fs');
const path=require('path');
const root=path.join(__dirname,'..');
const read=f=>fs.readFileSync(path.join(root,f),'utf8');

test('HITOHANA is booked for 6/13–15 and counted in budget',()=>{
 const app=read('js/app.js');
 const html=read('index.html');
 const stays=app.slice(app.indexOf('const STAY_SCHEDULES'),app.indexOf('const FLIGHT_OPTIONS'));
 assert.equal((stays.match(/dates:'6\/13–6\/15',nights:'2 晚',city:'富良野',hotel:'Winery Hotel and Condominium HITOHANA',selected:true/g)||[]).length,1);
 assert.doesNotMatch(stays,/支笏湖溫泉畔旅館|旭川站前飯店/);
 assert.match(app,/name:"Winery Hotel and Condominium HITOHANA"/);
 assert.match(html,/id="roomBooked2"[^>]*value="15940"/);
 assert.match(app,/'roomBooked2'/);
 assert.match(app,/value\('roomBooked4'\)\+value\('roomBooked5'\)/);
 assert.match(app,/富良野 HITOHANA 2 晚分攤/);
});

test('replaced route data is archived',()=>{
 const archive=read('archive/2026-12-12-pre-hitohana-routes.md');
 assert.match(archive,/富田農場・精靈露台・前往支笏湖/);
 assert.match(archive,/旭川租車・美瑛丘陵/);
 assert.match(archive,/支笏湖溫泉畔旅館/);
 assert.match(read('archive/README.md'),/2026-12-12-pre-hitohana-routes\.md/);
});

test('OMO5 Otaru is booked for 6/16–17 in plan A and counted in budget',()=>{
 const app=read('js/app.js');
 const html=read('index.html');
 assert.match(app,/dates:'6\/16–6\/17',nights:'1 晚',city:'小樽',hotel:'OMO5 Otaru by Hoshino Resorts',selected:true/);
 assert.match(app,/name:"OMO5 Otaru by Hoshino Resorts"/);
 assert.match(html,/id="roomBooked3"[^>]*value="5470"/);
 assert.match(app,/value\('roomBooked'\)\+value\('roomBooked2'\)\+value\('roomBooked3'\)/);
 assert.match(app,/小樽 OMO5 1 晚分攤/);
 assert.doesNotMatch(read('js/checklist.js'),/hotelOtaru/); // booked stays are no longer checklist reminders
});

test('plan B is archived and no longer offered',()=>{
 const app=read('js/app.js');
 const html=read('index.html');
 assert.doesNotMatch(html,/data-plan="B"/);
 assert.doesNotMatch(app,/\n B:\[/);
 assert.match(app,/state\.plan='A';/);
 const archive=read('archive/2026-12-12-plan-b.md');
 assert.match(archive,/減少自駕版/);
 assert.match(archive,/STAY_SCHEDULES\.B/);
 assert.match(read('archive/README.md'),/2026-12-12-plan-b\.md/);
});

test('cover slide 5 is the self-taken Lake Toya fireworks photo',()=>{
 const fs2=require('fs');
 const cover=read('js/cover-carousel.js');
 assert.match(cover,/"title":"洞爺湖・湖上煙火","url":"\.\/assets\/photos\/toya-fireworks-cover\.webp"/);
 assert.doesNotMatch(cover,/支笏湖・山湖景觀/);
 assert.ok(fs2.statSync(path.join(root,'assets/photos/toya-fireworks-cover.webp')).size>10000);
 assert.match(read('sw.js'),/toya-fireworks-cover\.webp/);
});
