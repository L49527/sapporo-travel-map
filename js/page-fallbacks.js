/* Page fallbacks (merged 2026-12-14): photo error states,
   local-file and slow-map notices. Each block runs on its own events. */

// --- photo error state on hero / day images (was js/photo-loader.js)
(()=>{
function mark(e){let img=e.target;if(!img||img.tagName!=='IMG')return;img.closest('.hero-panel,.hero,.tour-card,.day-photo,.day-img')?.classList.add('photo-missing');}
function ok(e){let img=e.target;if(!img||img.tagName!=='IMG')return;img.closest('.hero-panel,.hero,.tour-card,.day-photo,.day-img')?.classList.remove('photo-missing');}
document.addEventListener('error',mark,true);document.addEventListener('load',ok,true);
})();

// --- opened as file:// notice (was js/map-local-advice.js)
(function(){
 if(location.protocol!=='file:')return;
 document.addEventListener('DOMContentLoaded', function(){
  var e=document.getElementById('sapporoMapNotice');
  if(!e)return;
  e.dataset.state='error';
  var b=e.querySelector('strong'), t=e.querySelector('span');
  if(b)b.textContent='目前直接開啟本機 HTML';
  if(t)t.textContent='請用 http://localhost:8000/ 開啟以載入互動地圖；離線時顯示示意圖。';
 });
})();

// --- map not loaded after 12 s notice (was js/map-status.js)
window.addEventListener('load',function(){
  setTimeout(function(){
    var n=document.getElementById('sapporoMapNotice');
    if(!n||n.dataset.state)return;
    n.dataset.state='error';
    var b=n.querySelector('strong'),t=n.querySelector('span');
    if(b)b.textContent='互動地圖未載入';
    if(t)t.textContent='請確認網路連線，或改用本機伺服器／GitHub Pages 開啟。';
  },12000);
});
