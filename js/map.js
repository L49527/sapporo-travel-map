// Maps work as a progressive enhancement: when CDN, WebGL or tiles fail, the original SVG remains.
// No API token. The tile server requires a network connection and is supplied as-is.
(async()=>{
const host=document.querySelector('.map-card');
if(location.protocol==='file:'){return;}
const notice=document.getElementById('sapporoMapNotice');
const status=(kind, message)=>{
 if(!notice)return;
 notice.dataset.state=kind;
 const b=notice.querySelector('strong'),t=notice.querySelector('span');
 if(b)b.textContent=kind==='ready'?'':'互動地圖未載入';
 if(t)t.textContent=message||'';
};
const retry=document.getElementById('sapporoMapRetry');if(retry)retry.addEventListener('click',()=>location.reload());
let ready=false;
const toolbar=document.getElementById('liveMapToolbar');
const mapElement=document.getElementById('liveHokkaidoMap');
if(!host||!mapElement||!toolbar)return;
const timeout=setTimeout(()=>{if(!ready){host.classList.remove('is-live-loading','has-live-map');toolbar.hidden=true;status('error','互動地圖載入逾時，已顯示示意圖。')}},15000);

host.classList.add('is-live-loading');
const PLACES={
  sapporo:{name:'札幌',point:[141.3508,43.0618],tag:'6/11–13 已選定 THE GATE HOTEL 札幌・6/17–19 札幌'},
  asahikawa:{name:'旭川',point:[142.3650,43.7632],tag:'6/13 備選：JR 到旭川取車（主案在札幌取車）'},
  biei:{name:'美瑛・白金青池',point:[142.6141,43.4939],tag:'6/14 四季彩之丘、白金青池與白鬚瀑布'},
  furano:{name:'富良野・富田農場',point:[142.4400,43.4144],tag:'6/13 富田農場・HITOHANA 連住 2 晚・精靈露台為順路備選'},
  shikotsu:{name:'支笏湖',point:[141.3141,42.7586],tag:'6/15 順路備選（繞行多約 70 km）'},
  noboribetsu:{name:'登別地獄谷',point:[141.1649,42.4911],tag:'6/15 順路備選：地獄谷步道與溫泉街午餐'},
  toyako:{name:'洞爺湖・有珠山',point:[140.8220,42.5653],tag:'6/15 住 1 晚・6 月湖上煙火；6/16 早上有珠山纜車為備選'},
  niseko:{name:'二世谷高橋牧場',point:[140.7254,42.8494],tag:'6/16 牧場午餐與霜淇淋，沿途看羊蹄山'},
  otaru:{name:'小樽',point:[140.9954,43.1907],tag:'6/16 已選定 OMO5 小樽 1 晚'},
  shakotan:{name:'積丹神威岬',point:[140.3440,43.3281],tag:'6/17 積丹藍海岸（強風時步道可能關閉）'}
};
const params={plan:'A',car:5};
let map=null,markers=[],focus='all';
const routeFeatures=(plan)=>{
  // Straight connections indicate visit order only, NOT navigable street or public-transit routes.
  const key=(arr)=>arr.map(k=>PLACES[k].point);
  const paths=[
    {names:['sapporo','furano','biei','furano'],id:'biei',color:'#be8054',type:'6/13–14 札幌取車・富田農場・美瑛（富良野 2 晚）'},
    {names:['furano','toyako'],id:'onsen',color:'#357d72',type:'6/15 富良野→洞爺湖（支笏湖・登別為順路備選）'},
    {names:['toyako','niseko','otaru','shakotan','sapporo'],id:'coast',color:'#718f96',type:'6/16–17 二世谷高橋牧場・小樽・積丹神威岬'}
  ];
  return paths.map(x=>({type:'Feature',properties:{id:x.id,color:x.color,transport:x.type},geometry:{type:'LineString',coordinates:key(x.names)}}));
};
const routeData=(p)=>({type:'FeatureCollection',features:routeFeatures(p)});
function placesFor(p){
  return ['sapporo','asahikawa','biei','furano','shikotsu','noboribetsu','toyako','niseko','otaru','shakotan'];
}
function redrawMarkers(){
 markers.forEach(m=>m.remove());markers=[];
 for(const id of placesFor(params.plan)){
  const p=PLACES[id];const el=document.createElement('button');el.type='button';el.className='hokkaido-pin '+(id==='sapporo'?'main ':['shakotan','noboribetsu','toyako','shikotsu','asahikawa'].includes(id)?'excursion':'');
  el.setAttribute('aria-label','查看 '+p.name+' 的景點資訊');
  const dot=document.createElement('span');dot.className='p-dot';dot.setAttribute('aria-hidden','true');
  const label=document.createElement('span');label.className='p-text';label.textContent=p.name;
  el.append(dot,label);
  const box=document.createElement('div');const title=document.createElement('strong');title.textContent=p.name;const caption=document.createElement('small');caption.textContent=p.tag;
  const a=document.createElement('a');a.href='https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(p.name+' 北海道');a.target='_blank';a.rel='noopener noreferrer';a.textContent='在 Google Maps 查看 ↗';box.append(title,caption,a);
  const popup=new window.maplibregl.Popup({offset:18,maxWidth:'260px'}).setDOMContent(box);
  const marker=new window.maplibregl.Marker({element:el,anchor:'left'}).setLngLat(p.point).setPopup(popup).addTo(map);
  markers.push(marker);
 }
}
function boundsFor(keys){
 const b=new window.maplibregl.LngLatBounds(); keys.forEach(x=>b.extend(PLACES[x].point));return b;
}
function view(){
 if(!ready || !map)return;
 const ids=focus==='biei'?['asahikawa','biei','furano']
  :focus==='onsen'?['shikotsu','noboribetsu','toyako']
  :focus==='coast'?['niseko','otaru','shakotan','sapporo']
  :placesFor(params.plan);
 map.fitBounds(boundsFor(ids),{padding:{left:42,right:92,top:78,bottom:48},maxZoom:focus==='all'?7.8:9.8,duration:window.matchMedia('(prefers-reduced-motion: reduce)').matches?0:650});
}
function highlightRoutes(){
 if(!ready || !map?.getLayer('trip-lines'))return;
 map.setPaintProperty('trip-lines','line-opacity',focus==='all'?0.88:['case',['==',['get','id'],focus],0.95,0.16]);
}
function applyChoice(plan,car){
 params.plan='A';params.car=Number(car)||5;
 if(!ready||!map?.getSource('trip-paths'))return;
 map.getSource('trip-paths').setData(routeData(params.plan));
 redrawMarkers();view();highlightRoutes();
}
window.addEventListener('hokkaido:routechange',event=>applyChoice(event.detail.plan,event.detail.car));
for(const el of toolbar.querySelectorAll('[data-map-focus]'))el.addEventListener('click',()=>{
 focus=el.dataset.mapFocus;toolbar.querySelectorAll('[data-map-focus]').forEach(b=>{const active=b===el;b.classList.toggle('active',active);b.setAttribute('aria-pressed',String(active))});view();highlightRoutes();
});
try{
 const cssSources=[
  'https://unpkg.com/maplibre-gl@6.16.0/dist/maplibre-gl.css',
  'https://cdn.jsdelivr.net/npm/maplibre-gl@6.16.0/dist/maplibre-gl.css'
 ];
 async function loadCSS(url){
  return new Promise((resolve,reject)=>{
   const link=document.createElement('link');link.rel='stylesheet';link.href=url;
   const timer=setTimeout(()=>{link.remove();reject(new Error('CSS 載入逾時'))},6500);
   link.onload=()=>{clearTimeout(timer);resolve(true)};
   link.onerror=()=>{clearTimeout(timer);link.remove();reject(new Error('CSS 下載失敗'))};
   document.head.appendChild(link);
  });
 }
 let cssLoaded=false;
 for(const src of cssSources){try{await loadCSS(src);cssLoaded=true;break}catch(e){console.warn('MapLibre stylesheet unavailable',src,e.message)}}
 if(!cssLoaded)throw new Error('地圖樣式 CSS 無法載入，已保留離線示意圖');
 let imported;
 try{ imported=await import('https://unpkg.com/maplibre-gl@6.16.0/dist/maplibre-gl.mjs'); }
 catch(e){ imported=await import('https://cdn.jsdelivr.net/npm/maplibre-gl@6.16.0/dist/maplibre-gl.mjs'); }
 window.maplibregl=imported;
 if(!window.WebGLRenderingContext)throw new Error('瀏覽器未提供 WebGL');
 map=new imported.Map({container:mapElement,style:'https://tiles.openfreemap.org/styles/positron',center:[141.55,43.18],zoom:6.8,attributionControl:true,cooperativeGestures:true});
 if(typeof ResizeObserver!=='undefined'){
   let resizeFrame=0;
   const observer=new ResizeObserver(()=>{
     if(resizeFrame)cancelAnimationFrame(resizeFrame);
     resizeFrame=requestAnimationFrame(()=>{
       resizeFrame=0;
       if(map)map.resize();
     });
   });
   observer.observe(mapElement);
   window.addEventListener('pagehide',()=>{
     observer.disconnect();
     if(resizeFrame)cancelAnimationFrame(resizeFrame);
   },{once:true});
 }
 map.addControl(new imported.NavigationControl({showCompass:false}),'top-right');
 let mapStructureReady=false;
 map.on('load',()=>{
   map.addSource('trip-paths',{type:'geojson',data:routeData(params.plan)});
   map.addLayer({id:'trip-lines',type:'line',source:'trip-paths',paint:{'line-color':['get','color'],'line-width':3.4,'line-opacity':0.88,'line-dasharray':[1.5,2]}});
   mapStructureReady=true;
   requestAnimationFrame(()=>{try{map.resize()}catch(e){}});
 });
 function verifyAndShow(){
  if(!mapStructureReady||ready||!map.areTilesLoaded())return;
  const canvas=map.getCanvas();
  if(!canvas||canvas.width<50||canvas.height<50)return;
  let visibleBasemap=false;
  try{visibleBasemap=map.queryRenderedFeatures().some(f=>f.source!=='trip-paths')}catch(e){return}
  if(!visibleBasemap)return;
  console.info('[SapporoMap] Basemap rendered; tilesLoaded=',map.areTilesLoaded());
  ready=true;clearTimeout(timeout);if(typeof poll!=='undefined')clearInterval(poll);
  redrawMarkers();view();highlightRoutes();status('ready','');
  host.classList.remove('is-live-loading');toolbar.hidden=false;host.classList.add('has-live-map');
  const fallbackLabel=host.querySelector('.map-label');if(fallbackLabel)fallbackLabel.textContent='順序連線（非道路導航）｜OpenFreeMap © OpenStreetMap';
  map.resize();
 }
 map.on('idle',verifyAndShow);
 let polls=0;const poll=setInterval(()=>{polls++;if(ready||polls>18){clearInterval(poll);return}verifyAndShow()},850);
 map.on('error',event=>{if(!ready){console.warn('OpenFreeMap 載入失敗，保留離線示意圖',event.error);status('error','地圖載入失敗，已顯示示意圖；請確認網路連線。')}});
}catch(err){console.warn('互動地圖未啟用，仍可查看原有離線示意地圖：',err.message);host.classList.remove('is-live-loading','has-live-map');toolbar.hidden=true;status('error','地圖載入失敗：'+String(err.message||err).slice(0,100)+'。已顯示示意圖。')}
})();
