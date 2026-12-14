/* Page fallbacks (merged 2026-12-14): photo error states, story photo choice,
   local-file and slow-map notices. Each block runs on its own events. */

// --- photo error state on hero / story / day images (was js/photo-loader.js)
(()=>{
function mark(e){let img=e.target;if(!img||img.tagName!=='IMG')return;img.closest('.hero-panel,.hero,.tour-card,.story-layout,.day-photo,.day-img')?.classList.add('photo-missing');}
function ok(e){let img=e.target;if(!img||img.tagName!=='IMG')return;img.closest('.hero-panel,.hero,.tour-card,.story-layout,.day-photo,.day-img')?.classList.remove('photo-missing');}
document.addEventListener('error',mark,true);document.addEventListener('load',ok,true);
})();

// --- story section photo (was js/embedded-photo.js)
document.addEventListener("DOMContentLoaded",()=>{const p="./assets/photos/sapporo-odori-backup.webp";for(const id of ["tourC","storyImg"]){const e=document.getElementById(id);if(e){e.src=p;e.alt="使用者提供的札幌大通公園與電視塔實景照片";e.closest(".tour-card,.story-layout")?.classList.remove("photo-missing")}}});

// --- opened as file:// notice (was js/map-local-advice.js)
(function(){
 if(location.protocol!=='file:')return;
 document.addEventListener('DOMContentLoaded', function(){
  var e=document.getElementById('sapporoMapNotice');
  if(!e)return;
  e.dataset.state='error';
  var b=e.querySelector('strong'), t=e.querySelector('span');
  if(b)b.textContent='目前直接開啟本機 HTML';
  if(t)t.textContent='請使用 http://localhost:8000/ 開啟網站，才能可靠測試線上互動地圖。無網路時仍可查看行程示意圖。';
 });
})();

// --- map not loaded after 12 s notice (was js/map-status.js)
window.addEventListener('load',function(){
  setTimeout(function(){var n=document.getElementById('sapporoMapNotice');if(n && !n.dataset.state){n.dataset.state='error';n.querySelector('strong').textContent='互動地圖未載入';n.querySelector('span').textContent='瀏覽器可能阻擋了本機 HTML 的外部模組。請保持網路連線，改用本機伺服器或 GitHub Pages 測試。';}},12000);
});
