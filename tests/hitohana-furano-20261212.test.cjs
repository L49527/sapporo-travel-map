const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('fs');
const path=require('path');
const root=path.join(__dirname,'..');
const read=f=>fs.readFileSync(path.join(root,f),'utf8');

test('HITOHANA is booked for 6/13–15 in both plans and counted in budget',()=>{
 const app=read('js/app.js');
 const html=read('index.html');
 const stays=app.slice(app.indexOf('const STAY_SCHEDULES'),app.indexOf('const FLIGHT_OPTIONS'));
 assert.equal((stays.match(/dates:'6\/13–6\/15',nights:'2 晚',city:'富良野',hotel:'Winery Hotel and Condominium HITOHANA',selected:true/g)||[]).length,2);
 assert.doesNotMatch(stays,/支笏湖溫泉畔旅館|旭川站前飯店/);
 assert.match(app,/name:"Winery Hotel and Condominium HITOHANA"/);
 assert.match(html,/id="roomBooked2"[^>]*value="15940"/);
 assert.match(app,/'roomBooked2'/);
 assert.match(app,/booked\+4\*value\('roomTriple'\)/);
 assert.match(app,/富良野 HITOHANA 2 晚分攤/);
});

test('replaced route data is archived',()=>{
 const archive=read('archive/2026-12-12-pre-hitohana-routes.md');
 assert.match(archive,/富田農場・精靈露台・前往支笏湖/);
 assert.match(archive,/旭川租車・美瑛丘陵/);
 assert.match(archive,/支笏湖溫泉畔旅館/);
 assert.match(read('archive/README.md'),/2026-12-12-pre-hitohana-routes\.md/);
});
