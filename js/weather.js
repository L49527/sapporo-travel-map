(function(root){
 'use strict';
 const HOUR=3600000, FRESH=HOUR/2, MAX_AGE=24*HOUR;
 const LOCATIONS={
  sapporo:{name:'札幌市區',lat:43.0618,lon:141.3545},
  chitose:{name:'新千歲機場',lat:42.7752,lon:141.6923},
  otaru:{name:'小樽',lat:43.1907,lon:140.9947,exposed:true},
  yoichi:{name:'余市',lat:43.1953,lon:140.7835,exposed:true},
  furano:{name:'富良野・富田農場',lat:43.4186,lon:142.4272,exposed:true},
  biei:{name:'美瑛・青池',lat:43.4935,lon:142.614,exposed:true},
  noboribetsu:{name:'登別溫泉・地獄谷',lat:42.4975,lon:141.1455,exposed:true,onsen:true},
  shikotsu:{name:'支笏湖',lat:42.772,lon:141.403,exposed:true,onsen:true},
  shakotan:{name:'積丹・神威岬',lat:43.333,lon:140.351,exposed:true},
  asahikawa:{name:'旭川',lat:43.7706,lon:142.3649},
  toyako:{name:'洞爺湖・有珠山',lat:42.5653,lon:140.822,exposed:true,onsen:true},
  niseko:{name:'羊蹄山・二世谷',lat:42.8048,lon:140.6874,exposed:true}
 };
 function locationsFor({day=0,plan='A'}){
  if(day===0)return ['sapporo','chitose'];
  if(day===1)return ['sapporo'];
  if(day===2)return ['furano','sapporo','asahikawa'];
  if(day===3)return ['biei','furano'];
  if(day===4)return ['toyako','shikotsu','noboribetsu'];
  if(day===5)return ['toyako','niseko','otaru'];
  if(day===6)return ['shakotan','otaru','sapporo'];
  return day===8?['chitose','sapporo']:['sapporo'];
 }
 function tripDate(day){return '2027-06-'+String(11+day).padStart(2,'0');}
 function japanDate(now=Date.now()){return new Date(now+9*HOUR).toISOString().slice(0,10);}
 function validDate(value){
  return typeof value==='string' && /^\d{4}-\d{2}-\d{2}$/.test(value) &&
   Number.isFinite(Date.parse(value)) && new Date(value).toISOString().slice(0,10)===value;
 }
 function number(value,min=-100,max=100){return typeof value==='number'&&Number.isFinite(value)&&value>=min&&value<=max?value:null;}
 const SNOW_CODES=[71,73,75,77,85,86],ICE_CODES=[56,57,66,67];
 const RAIN_CODES=[51,53,55,56,57,61,63,65,66,67,80,81,82,95,96,99];
 // [emoji, label, icon]: the emoji stays for plain-text use; pages draw the SVG icon,
 // which looks the same on every device (some emoji, e.g. fog, render as a grey blob).
 function wmo(code){
  if(code===0)return ['☀️','晴天','sun'];
  if([1,2].includes(code))return ['🌤️','晴時多雲','partly'];
  if(code===3)return ['☁️','陰天','cloud'];
  if([45,48].includes(code))return ['🌫️','霧','fog'];
  if([51,53,55].includes(code))return ['🌦️','毛毛雨','drizzle'];
  if(ICE_CODES.includes(code))return ['🌧️','凍雨','rain'];
  if([61,63,65].includes(code))return ['🌧️','雨','rain'];
  if(SNOW_CODES.includes(code))return ['🌨️','雪','snow'];
  if([80,81,82].includes(code))return ['🌦️','陣雨','drizzle'];
  if([95,96,99].includes(code))return ['⛈️','雷雨','storm'];
  return ['—','天氣資料不足','none'];
 }
 const CLOUD='<path d="M7 14h10a3.5 3.5 0 0 0 .4-7A5 5 0 0 0 7.6 8 3 3 0 0 0 7 14z"/>';
 const ICONS={
  sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4"/>',
  partly:'<path d="M8 2.5v1.5M2.5 8H4M4.1 4.1l1.1 1.1M11.9 4.1l-1.1 1.1"/><path d="M5.2 10.6A3 3 0 0 1 10.6 6.4"/><path d="M9 20h8a3.5 3.5 0 0 0 .4-7A5 5 0 0 0 8 14a3 3 0 0 0 1 6z"/>',
  cloud:'<path d="M7 18h10a4 4 0 0 0 .5-8A5.5 5.5 0 0 0 7 11.5 3.3 3.3 0 0 0 7 18z"/>',
  fog:CLOUD+'<path d="M4 17.5h16M6.5 21h11"/>',
  drizzle:CLOUD+'<path d="M9 17.5v.5M13 17.5v.5M11 20.5v.5M15 20.5v.5"/>',
  rain:CLOUD+'<path d="M9 17l-1 3.5M13 17l-1 3.5M17 17l-1 3.5"/>',
  snow:CLOUD+'<path d="M8.5 18h.01M12 18h.01M15.5 18h.01M10.2 21h.01M13.8 21h.01" stroke-width="2.6"/>',
  storm:CLOUD+'<path d="M12.5 15l-2.5 3.5h3.5L11 22"/>',
  none:'<path d="M8 12h8"/>'
 };
 function iconSVG(kind){
  const name=Object.hasOwn(ICONS,kind)?kind:'none';
  return `<svg class="weather-icon weather-icon--${name}" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${ICONS[name]}</svg>`;
 }
 const WEAR_ICONS={
  shirt:'<path d="M8 4h8l4 4-3 2.5-1.5-1.5V20H8.5V9L7 10.5 4 8l4-4Z"/><path d="M9.5 4a2.5 2.5 0 0 0 5 0"/>',
  jacket:'<path d="M7 4h10l3 5-2.5 1.5L16 8.5V20H8V8.5l-1.5 2L4 9l3-5Z"/><path d="M12 7v13"/><path d="M9 4l3 3 3-3"/>',
  umbrella:'<path d="M4 12a8 8 0 0 1 16 0Z"/><path d="M12 4v14a2 2 0 0 1-4 0"/>',
  raincoat:'<path d="M12 3a3.5 3.5 0 0 1 3.5 3.5V8L20 12l-2.5 1.5-1.5-2V20H8v-8.5l-1.5 2L4 12l4.5-4V6.5A3.5 3.5 0 0 1 12 3Z"/><path d="M12 8v12"/>',
  shoe:'<path d="M3 16.5V12l3-3 3 2.5 3.5-1 5.5 2.5c1.2.5 2 1.6 2 2.9V18H3v-1.5Z"/><path d="M3 18h17"/>',
  sun:'<circle cx="12" cy="12" r="4"/><path d="M12 3v2M12 19v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M3 12h2M19 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>'
 };
 function wearSVG(kind){
  const name=Object.hasOwn(WEAR_ICONS,kind)?kind:'shirt';
  return `<svg class="trip-wear-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${WEAR_ICONS[name]}</svg>`;
 }
 // Two or three short words for the one-line summary; the full advice stays in advice().
 function quickTips(row){
  const {high,low,rain,wind,code}=row,tips=[];
  if(high===null)tips.push('可增減的分層衣物');
  else tips.push(high<=10?'厚外套':high<=18?'長袖＋保暖外套':high<26?'薄長袖＋薄外套':'短袖＋薄外套');
  if(low!==null&&low<10&&(high===null||high>10))tips.push('早晚加一層');
  if(SNOW_CODES.includes(code)||ICE_CODES.includes(code))tips.push('防滑鞋');
  else if(RAIN_CODES.includes(code)||(rain!==null&&rain>=40))tips.push(wind!==null&&wind>=8?'雨衣':'雨具');
  if(wind!==null&&wind>=8)tips.push('防風');
  return tips.slice(0,3);
 }
 const SEASONAL_LINE='六月參考：短袖或薄長袖＋薄外套，早晚加一層、備雨具';
 function normalize(data){
  const d=data?.daily;
  if(!Array.isArray(d?.time)||!d.time.length||!Array.isArray(d.temperature_2m_max)||!Array.isArray(d.temperature_2m_min))throw new Error('missing daily data');
  const units=data.daily_units;
  if(units && (units.temperature_2m_max!=='°C'||units.temperature_2m_min!=='°C'||units.wind_speed_10m_max!=='m/s'))throw new Error('unexpected units');
  const seen=new Set();
  const rows=d.time.slice(0,16).map((date,i)=>{
   if(!validDate(date)||seen.has(date))throw new Error('invalid forecast date');
   seen.add(date);
   const at=(key,min,max)=>number(d[key]?.[i],min,max);
   let high=at('temperature_2m_max'),low=at('temperature_2m_min');
   if(high!==null&&low!==null&&low>high)high=low=null;
   return {date,high,low,code:at('weather_code',0,99),rain:at('precipitation_probability_max',0,100),
    wind:at('wind_speed_10m_max',0,150),uv:at('uv_index_max',0,30)};
  });
  if(!rows.some(row=>[row.high,row.low,row.code,row.rain,row.wind,row.uv].some(v=>v!==null)))throw new Error('empty forecast');
  return rows.sort((a,b)=>a.date.localeCompare(b.date));
 }
 function advice(row,location,seasonal=false){
  const clothes=[],gear=['好走的包覆式步行鞋','水壺'],alerts=[];
  if(seasonal){
   clothes.push('六月以短袖或薄長袖搭長褲，隨身帶薄外套；早晚用分層穿法調整。');
   gear.push('折疊傘或輕便雨衣','遮陽帽、防曬用品');
  }else{
   const {high,low,rain,wind,uv,code}=row;
   if(high===null||low===null)clothes.push('溫度資料不足，先準備可增減的分層衣物，出門前再確認。');
   if(high!==null){
    if(high<=10)clothes.push('保暖內層、刷毛中層與厚外套，搭保暖長褲。');
    else if(high<=18)clothes.push('長袖、長褲與保暖外套，活動時可脫下中層。');
    else if(high<26)clothes.push('薄長袖或短袖搭長褲，備一件薄外套。');
    else clothes.push('透氣短袖、輕薄快乾下身，另帶薄外套供室內使用。');
    if(high>=30)alerts.push('預報偏熱，安排陰涼處休息並隨時補水。');
   }
   if(low!==null&&low<10){clothes.push('早晚偏冷，加帶保暖中層與防風外套。');gear.push('圍巾或脖圍');}
   else if(low!==null&&low<15)clothes.push('早晚外出記得加上外套。');
   if(high!==null&&low!==null&&high-low>=10)alerts.push('日夜溫差較大，衣物以方便增減為主。');
   const snow=SNOW_CODES.includes(code),ice=ICE_CODES.includes(code);
   const rainCode=RAIN_CODES.includes(code);
   if(snow||ice){gear.push('防水防滑鞋、手套與保暖帽');alerts.push('可能有雪或凍雨，出門前確認路面與交通狀況。');}
   if(rainCode||(rain!==null&&rain>=40))gear.push(wind!==null&&wind>=8?'有帽防水外套或雨衣（風大時避免撐傘）':'折疊傘或雨衣、防潑水鞋');
   else if(rain===null)gear.push('雨具備用（降雨機率資料不足）');
   if(wind!==null&&wind>=8){gear.push('防風外套、固定帽子的帽繩');alerts.push('風較大，海岬、湖邊與山上行程先確認開放狀態。');}
   if(uv!==null&&uv>=3)gear.push('防曬用品、遮陽帽與太陽眼鏡');
   if([95,96,99].includes(code))alerts.push('有雷雨預報，改排室內備案並查看氣象廳警報。');
   if([45,48].includes(code))alerts.push('有霧的可能，展望景點視線可能受影響。');
  }
  if(location.exposed&&!(row?.wind>=8))gear.push('海邊、湖畔或郊外使用的防風外層');
  if(location.onsen)gear.push('泡湯用小毛巾與替換衣物');
  return {clothes,gear:[...new Set(gear)],alerts};
 }
 function forecastURL(id){
  const p=LOCATIONS[id];
  const query=new URLSearchParams({latitude:p.lat,longitude:p.lon,timezone:'Asia/Tokyo',forecast_days:'16',
   temperature_unit:'celsius',wind_speed_unit:'ms',
   daily:'weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max,wind_speed_10m_max,uv_index_max'});
  return 'https://api.open-meteo.com/v1/forecast?'+query;
 }
 function usable(entry,now=Date.now()){
  return entry&&Number.isFinite(entry.fetchedAt)&&now>=entry.fetchedAt&&now-entry.fetchedAt<=MAX_AGE;
 }
 function selectForecast(entry,date,now=Date.now()){
  if(date<japanDate(now))return {kind:'past',row:null};
  const row=usable(entry,now)?entry.days.find(x=>x.date===date):null;
  if(row&&[row.high,row.low,row.code,row.rain,row.wind,row.uv].some(v=>v!==null))return {kind:now-entry.fetchedAt<FRESH?'forecast':'cached',row};
  const delta=(Date.parse(date)-Date.parse(japanDate(now)))/86400000;
  return {kind:delta>=16?'future':'unavailable',row:null};
 }
 // Days spent at a stay: check-in date up to the day before check-out.
 function stayDates(from,to){
  const out=[];
  for(let t=Date.parse(from);t<Date.parse(to);t+=86400000)out.push(new Date(t).toISOString().slice(0,10));
  return out;
 }
 // True when at least one stay day is today or within the 16-day forecast window.
 function stayInWindow(from,to,now=Date.now()){
  const today=Date.parse(japanDate(now));
  return stayDates(from,to).some(d=>{const delta=(Date.parse(d)-today)/86400000;return delta>=0&&delta<16;});
 }
 // Forecast summary for one stay: first day's sky, lowest low, highest high, highest rain/wind/UV.
 function stayForecast(entry,from,to,now=Date.now()){
  if(!usable(entry,now))return null;
  const today=japanDate(now);
  const rows=stayDates(from,to).filter(d=>d>=today).map(d=>entry.days.find(x=>x.date===d)).filter(Boolean);
  if(!rows.length)return null;
  const pick=(key,fn)=>{const v=rows.map(r=>r[key]).filter(v=>v!==null);return v.length?fn(...v):null;};
  return {date:rows[0].date,code:rows[0].code,low:pick('low',Math.min),high:pick('high',Math.max),rain:pick('rain',Math.max),
   wind:pick('wind',Math.max),uv:pick('uv',Math.max),
   snow:rows.some(r=>SNOW_CODES.includes(r.code)||ICE_CODES.includes(r.code)),
   wet:rows.some(r=>RAIN_CODES.includes(r.code)),days:rows.length};
 }
 // Clothing & accessory items for a stay card from its stayForecast() summary.
 function stayWear(f,loc={}){
  const items=[],windy=Boolean(loc.exposed)||(f.wind!==null&&f.wind>=8);
  const heavyRain=Boolean(f.wet)||(f.rain!==null&&f.rain>=60),rainy=heavyRain||(f.rain!==null&&f.rain>=40);
  if(f.high===null)items.push({icon:'shirt',label:'分層穿搭'});
  else if(f.high<=10)items.push({icon:'shirt',label:'保暖內層＋刷毛'});
  else if(f.high<=18)items.push({icon:'shirt',label:'薄長袖'});
  else if(f.high<26)items.push({icon:'shirt',label:f.high>=21?'短袖／薄長袖':'薄長袖／短袖'});
  else items.push({icon:'shirt',label:'透氣短袖'});
  const hotNight=f.high!==null&&f.high>=28&&(f.low===null||f.low>=20)&&!(f.wind!==null&&f.wind>=8);
  if(!hotNight){
   if(f.high!==null&&f.high<=10)items.push({icon:'jacket',label:'厚保暖外套'});
   else if((f.low!==null&&f.low<10)||(f.high!==null&&f.high<=18))items.push({icon:'jacket',label:windy?'防風保暖外套':'保暖外套'});
   else items.push({icon:'jacket',label:heavyRain&&windy?'防風防水外套':windy?'防風薄外套':'薄外套'});
  }
  if(!f.snow&&rainy)items.push(f.wind!==null&&f.wind>=8?{icon:'raincoat',label:'有帽防水雨衣'}:{icon:'umbrella',label:'折疊傘'});
  if(f.snow)items.push({icon:'shoe',label:'防水防滑鞋'});
  else if(heavyRain)items.push({icon:'shoe',label:'防潑水步行鞋'});
  else if(f.uv!==null&&f.uv>=5)items.push({icon:'sun',label:'遮陽防曬'});
  if(items.length<3)items.push({icon:'shoe',label:'好走步行鞋'});
  return items.slice(0,4);
 }
 const api={LOCATIONS,locationsFor,tripDate,japanDate,wmo,iconSVG,wearSVG,quickTips,SEASONAL_LINE,normalize,advice,forecastURL,selectForecast,usable,stayDates,stayInWindow,stayForecast,stayWear};
 if(typeof module!=='undefined'&&module.exports)module.exports=api;
 if(!root.document)return;

 const memory=new Map(),pending=new Map(),attempts=new Map();
 let selection=null,place='sapporo',generation=0,notice='',busy=false;
 const $=id=>document.getElementById(id);
 const escape=value=>String(value).replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
 const storageKey=id=>'sapporo_weather_v1_'+id;
 function cached(id){
  if(memory.has(id))return memory.get(id);
  try{
   const raw=JSON.parse(localStorage.getItem(storageKey(id)));
   if(usable(raw)){const entry={...raw,days:normalize(raw.data)};memory.set(id,entry);return entry;}
  }catch(_){/* Unavailable storage or invalid cache must not block the page. */}
  return null;
 }
 async function load(id,force=false){
  const old=cached(id),now=Date.now();
  if(!force&&usable(old,now)&&now-old.fetchedAt<FRESH&&old.days.some(x=>x.date===japanDate(now)))return {entry:old};
  if(pending.has(id))return pending.get(id);
  if(root.navigator.onLine===false)return {entry:old,error:'目前離線，顯示已存預報。'};
  if(now-(attempts.get(id)??-Infinity)<60000)return {entry:old,error:'更新間隔至少 1 分鐘。'};
  const job=(async()=>{
   const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),8000);
   attempts.set(id,now);
   try{
    const response=await fetch(forecastURL(id),{signal:controller.signal,credentials:'omit'});
    if(!response.ok)throw new Error('HTTP '+response.status);
    const data=await response.json(),days=normalize(data);
    if(!days.some(x=>x.date>=japanDate()))throw new Error('expired forecast');
    const entry={data,days,fetchedAt:Date.now()};memory.set(id,entry);
    try{localStorage.setItem(storageKey(id),JSON.stringify({data,fetchedAt:entry.fetchedAt}));}catch(_){}
    return {entry};
   }catch(_){return {entry:old,error:'暫時無法更新，請稍後重試。'};}
   finally{clearTimeout(timer);}
  })();
  pending.set(id,job);
  try{return await job;}finally{pending.delete(id);}
 }
 function stamp(epoch){return new Intl.DateTimeFormat('zh-TW',{timeZone:'Asia/Tokyo',year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',hour12:false}).format(epoch);}
 const metric=(value,suffix)=>value===null?'未提供':Math.round(value*10)/10+suffix;
 function summary(row){
  const [,label,kind]=wmo(row.code);
  return `<div class="weather-summary"><strong>${iconSVG(kind)} ${label}</strong><span>最低 ${metric(row.low,'°C')} ／ 最高 ${metric(row.high,'°C')}</span><span>降雨機率 ${metric(row.rain,'%')}</span><span>最大風速 ${metric(row.wind,' m/s')}</span><span>最高 UV ${metric(row.uv,'')}</span></div>`;
 }
 function packing(row,seasonal=false){
  const a=advice(row,LOCATIONS[place],seasonal);
  if(selection.day===6&&selection.plan==='A')a.gear.push('神威岬海岬風大，建議帶防風外層並出發前確認步道是否開放');
  return `<div class="weather-packing"><div><h5>穿什麼</h5>${a.clothes.map(x=>`<p>${escape(x)}</p>`).join('')}</div><div><h5>帶什麼</h5><ul>${a.gear.map(x=>`<li>${escape(x)}</li>`).join('')}</ul></div></div>${a.alerts.map(x=>`<p class="weather-alert">${escape(x)}</p>`).join('')}`;
 }
 function render(entry){
  if(!selection)return;
  const date=tripDate(selection.day),result=selectForecast(entry,date),hasCache=usable(entry);
  const old=hasCache&&(Date.now()-entry.fetchedAt>=FRESH||notice!==''||root.navigator.onLine===false);
  $('weatherTripHeading').textContent=`旅行當天 · ${date} · ${LOCATIONS[place].name}`;
  if(result.row){
   const row=result.row,[,label,kind]=wmo(row.code);
   const temp=row.low!==null&&row.high!==null?`${Math.round(row.low)}–${Math.round(row.high)}°C`:'';
   const rain=row.rain!==null?`降雨 ${Math.round(row.rain)}%`:'';
   const alerts=advice(row,LOCATIONS[place]).alerts.length;
   const text=[label,temp,rain,quickTips(row).join('、')].filter(Boolean).map(escape).join(' · ');
   $('weatherLine').innerHTML=iconSVG(kind)+`<span>${text}</span>`+(alerts?'<span class="weather-flag">注意事項</span>':'');
  }else{
   $('weatherLine').textContent=SEASONAL_LINE;
  }
  $('weatherTripBadge').textContent=result.row?(old?'已儲存預報':'當日預報'):'六月行前參考';
  const messages={future:'尚未進入 16 天預報範圍，先提供六月穿搭參考。',
   past:'旅行日期已過，僅保留六月穿搭參考。',
   unavailable:'暫無當日預報資料，先提供六月穿搭參考。'};
  $('weatherTrip').innerHTML=result.row?summary(result.row)+packing(result.row):`<p>${messages[result.kind]}</p>`+packing(null,true);
  const forecastStatus=[notice,hasCache?`${old?'已儲存資料':'資料擷取'}：${stamp(entry.fetchedAt)}（日本時間）`:'尚無可用的天氣資料。',busy?'正在更新…':''].filter(Boolean).join(' ');
  $('weatherStatus').textContent=result.row?forecastStatus:'六月穿搭參考來源查核：2026/11/25。';
  $('weatherRecentStatus').textContent=forecastStatus;
  $('weatherRefresh').disabled=busy;
  $('weatherRefresh').textContent=busy?'更新中…':'更新天氣';
  $('weatherPanel').setAttribute('aria-busy',String(busy));
  $('weatherRecentPanel').setAttribute('aria-busy',String(busy));
  const recent=hasCache?entry.days.filter(x=>x.date>=japanDate()).slice(0,7):[];
  $('weatherRecentSummary').textContent=`近期 7 天預報（今天起算）｜${LOCATIONS[place].name}`;
  $('weatherRecent').innerHTML=recent.length
   ?`<p class="weather-note">${old?'已儲存的':'近期'}預報 · ${recent[0].date} 至 ${recent.at(-1).date} · 日本時間。可左右滑動查看。</p><div class="weather-days" tabindex="0" role="region" aria-label="近期七天預報，可左右捲動">${recent.map(row=>{
    const [,label,kind]=wmo(row.code);
    return `<div class="weather-day"><time datetime="${row.date}">${row.date.slice(5).replace('-','/')}</time>${iconSVG(kind)}<b>${label}</b><span>${metric(row.low,'°')} ～ ${metric(row.high,'°')}</span><small>降雨 ${metric(row.rain,'%')}</small></div>`;
   }).join('')}</div><details><summary>查看 ${recent[0].date} 的近期穿搭建議（與旅行日分開）</summary>${packing(recent[0])}</details>`
   :'<p>暫無近期預報；六月穿搭參考仍可用。</p>';
 }
 async function update(force=false){
  if(!selection)return;
  const id=++generation,location=place;
  busy=true;notice='';render(cached(location));
  const result=await load(location,force);
  if(id!==generation)return;
  busy=false;notice=result.error||'';render(result.entry);
 }
 function change(detail){
  if(!$('weatherPanel'))return;
  selection={day:detail.day,plan:detail.plan,car:detail.car};
  const ids=locationsFor(selection);place=ids[0];
  $('weatherPlace').innerHTML=ids.map(id=>`<option value="${id}">${LOCATIONS[id].name}</option>`).join('');
  update();
 }
 // Route line: each stay shows past-years averages (static HTML) until its dates enter the forecast window.
 async function updateTripLine(){
  const steps=[...document.querySelectorAll('.trip-step[data-wx]')];
  let live=0;
  await Promise.all(steps.map(async step=>{
   const id=step.dataset.wx,from=step.dataset.from,to=step.dataset.to,box=step.querySelector('.trip-wx');
   if(!box||!Object.hasOwn(LOCATIONS,id)||!stayInWindow(from,to))return;
   const {entry}=await load(id);
   const f=stayForecast(entry,from,to);
   if(!f)return;
   live++;
   const [,label,kind]=wmo(f.code);
   const temp=f.low!==null&&f.high!==null?`${Math.round(f.low)}–${Math.round(f.high)}°C`:label;
   const rain=f.rain!==null?` · 降雨 ${Math.round(f.rain)}%`:'';
   box.dataset.kind='forecast';
   box.innerHTML=`<b>${iconSVG(kind)}<span class="sr-only">${escape(label)} </span>${escape(temp)}</b><span>${step.dataset.wxLabel?escape(step.dataset.wxLabel)+' · ':''}預報${rain}</span>`;
   box.title=`${LOCATIONS[id].name}：${label}，${f.date} 起 ${f.days} 天的預報`;
   const wear=step.querySelector('.trip-wear');
   if(wear){
    wear.dataset.kind='forecast';
    wear.innerHTML=stayWear(f,LOCATIONS[id]).map(item=>`<li>${wearSVG(item.icon)}<span>${escape(item.label)}</span></li>`).join('');
   }
  }));
  const note=$('tripWxNote');
  if(note&&live)note.textContent='「預報」為 Open-Meteo 最新資料；其餘為 2016–2025 年同期平均。';
 }
 root.addEventListener('hokkaido:daychange',event=>change(event.detail));
 document.addEventListener('DOMContentLoaded',()=>{
  if(!$('weatherPanel'))return;
  $('weatherPlace').addEventListener('change',event=>{place=event.target.value;update();});
  $('weatherRefresh').addEventListener('click',()=>update(true));
  if(!selection)change({day:0,plan:'A',car:5});
  updateTripLine();
 });
 root.addEventListener('online',()=>{update();updateTripLine();});
 root.addEventListener('offline',()=>{if(selection){notice='目前離線，顯示已存資料。';render(cached(place));}});
 document.addEventListener('visibilitychange',()=>{if(!document.hidden)update();});
 setInterval(()=>{if(!document.hidden)update();},FRESH);
})(typeof window!=='undefined'?window:globalThis);
