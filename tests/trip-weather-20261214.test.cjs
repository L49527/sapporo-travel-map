const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const w=require('../js/weather.js');
const html=fs.readFileSync(path.join(__dirname,'..','index.html'),'utf8');
const payload=(time,hi,lo,rain)=>({daily_units:{temperature_2m_max:'°C',temperature_2m_min:'°C',wind_speed_10m_max:'m/s'},daily:{time,temperature_2m_max:hi,temperature_2m_min:lo,weather_code:time.map(()=>61),precipitation_probability_max:rain,wind_speed_10m_max:time.map(()=>3),uv_index_max:time.map(()=>4)}});
test('every stay on the route line has a place, dates and past-years weather',()=>{
 const stays=[...html.matchAll(/data-wx="(\w+)"(?: data-wx-label="[^"]+")? data-from="([\d-]+)" data-to="([\d-]+)"/g)];
 assert.equal(stays.length,7);
 assert.equal(stays.filter(x=>x[1]==='chitose').length,2);
 for(const [,id,from,to] of stays){assert(w.LOCATIONS[id]);assert(from<to);}
 assert.equal((html.match(/class="trip-wx" data-kind="normal"/g)||[]).length,7);
 const icons=[...html.matchAll(/data-kind="normal"[^>]*><b><svg class="weather-icon weather-icon--(\w+)"[^]*?雨天 (\d+)%/g)];
 assert.equal(icons.length,7);
 for(const [,kind,rain] of icons)assert.equal(kind,+rain>=60?'rain':+rain>=45?'drizzle':'cloud');
});
test('stay days run from check-in to the day before check-out',()=>{
 assert.deepEqual(w.stayDates('2027-06-11','2027-06-13'),['2027-06-11','2027-06-12']);
 assert.deepEqual(w.stayDates('2027-06-15','2027-06-16'),['2027-06-15']);
});
test('no forecast request until the stay is within 16 days',()=>{
 assert.equal(w.stayInWindow('2027-06-11','2027-06-13',Date.parse('2026-12-14T03:00:00Z')),false);
 assert.equal(w.stayInWindow('2027-06-11','2027-06-13',Date.parse('2027-05-27T03:00:00Z')),true);
 assert.equal(w.stayInWindow('2027-06-17','2027-06-19',Date.parse('2027-05-27T03:00:00Z')),false);
 assert.equal(w.stayInWindow('2027-06-11','2027-06-13',Date.parse('2027-06-14T03:00:00Z')),false);
});
test('stay forecast takes lowest low, highest high and highest rain',()=>{
 const now=Date.parse('2027-06-05T03:00:00Z');
 const entry={fetchedAt:now,days:w.normalize(payload(['2027-06-11','2027-06-12','2027-06-13'],[19,23,25],[11,14,9],[30,60,90]))};
 const f=w.stayForecast(entry,'2027-06-11','2027-06-13',now);
 assert.deepEqual([f.low,f.high,f.rain,f.days,f.date],[11,23,60,2,'2027-06-11']);
 assert.equal(w.stayForecast(entry,'2027-06-20','2027-06-21',now),null);
 assert.equal(w.stayForecast(null,'2027-06-11','2027-06-13',now),null);
});
test('stayWear adapts clothing and accessory icons to live stay forecast',()=>{
 assert.equal((html.match(/class="trip-wear"/g)||[]).length,5);
 const mild=w.stayWear({low:13,high:21,rain:20,wind:3,uv:4,snow:false,wet:false},w.LOCATIONS.sapporo);
 assert.deepEqual(mild.map(x=>x.label),['短袖／薄長袖','薄外套','好走步行鞋']);
 const hotSunny=w.stayWear({low:16,high:27,rain:10,wind:3,uv:7,snow:false,wet:false},w.LOCATIONS.furano);
 assert.deepEqual(hotSunny.map(x=>x.label),['透氣短袖','防風薄外套','遮陽防曬']);
 const stormCoast=w.stayWear({low:9,high:15,rain:80,wind:9,uv:2,snow:false,wet:true},w.LOCATIONS.otaru);
 assert.deepEqual(stormCoast.map(x=>x.label),['薄長袖','防風保暖外套','有帽防水雨衣','防潑水步行鞋']);
 const snowy=w.stayWear({low:1,high:8,rain:70,wind:5,uv:2,snow:true,wet:false},w.LOCATIONS.toyako);
 assert.deepEqual(snowy.map(x=>x.label),['保暖內層＋刷毛','厚保暖外套','防水防滑鞋']);
 for(const item of [...mild,...hotSunny,...stormCoast,...snowy]){
  assert.match(w.wearSVG(item.icon),/^<svg class="trip-wear-icon"/);
 }
});
