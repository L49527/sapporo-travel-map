
(()=>{
 'use strict';
 const photos=[{"title":"札幌大通公園與電視塔","url":"./assets/photos/sapporo-odori-cover.webp","alt":"札幌大通公園的綠樹、花壇與電視塔","position":"53% 50%","source":""},{"title":"小樽運河","url":"https://thumb.wikimedia.org/wikipedia/commons/thumb/6/69/Otaru_Canal_Center.jpg/1280px-Otaru_Canal_Center.jpg","alt":"小樽運河與歷史倉庫建築的夏季景色","position":"50% 50%","source":"https://commons.wikimedia.org/wiki/File:Otaru_Canal_Center.jpg"},{"title":"美瑛白金青池","url":"https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d4/Biei_Blue-pond.jpg/1280px-Biei_Blue-pond.jpg","alt":"美瑛白金青池與水中樹木","position":"50% 50%","source":"https://commons.wikimedia.org/wiki/File:Biei_Blue-pond.jpg"},{"title":"積丹神威岬","url":"https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5b/Cape_Kamui_HDR1.jpg/1280px-Cape_Kamui_HDR1.jpg","alt":"積丹神威岬的海岬與藍色海洋","position":"54% 50%","source":"https://commons.wikimedia.org/wiki/File:Cape_Kamui_HDR1.jpg"},{"title":"洞爺湖・湖上煙火","url":"./assets/photos/toya-fireworks-cover.webp","alt":"洞爺湖夜晚的湖上煙火與湖面倒影","position":"50% 40%","source":""},{"title":"薄野・札幌霓虹夜景","url":"https://sapporotravel.s3-ap-northeast-1.amazonaws.com/st/ph/img/susukino_05-scaled.jpg","alt":"札幌薄野商圈夜間燈光、招牌與街道景觀","position":"50% 50%","source":"https://www.sapporo.travel/sightseeing.photolibrary/area/area02/9003/"},{"title":"札幌車站夜景","url":"https://thumb.wikimedia.org/wikipedia/commons/thumb/0/04/Sapporo_Station_at_night_202507.jpg/1280px-Sapporo_Station_at_night_202507.jpg","alt":"夜晚點燈的札幌車站與JR塔","position":"50% 50%","source":"https://commons.wikimedia.org/wiki/File:Sapporo_Station_at_night_202507.jpg"}];
 // Share the original embedded cover photo with the day-by-day gallery.
 // This ensures the opening day and any failed remote-day picture always show a real photograph.
 if(typeof PHOTOS!=='undefined')PHOTOS.hero=photos[0].url;
 const hero=document.querySelector('.hero-sapporo');
 const visual=hero&&hero.querySelector('.hero-visual');
 const pagination=hero&&hero.querySelector('.cover-pagination');
 if(!hero||!visual||!pagination)return;
 const original=document.getElementById('heroImage');
 if(original){original.src=photos[0].url;original.alt=photos[0].alt;}
 const stack=document.createElement('div');
 stack.className='cover-photo-stack';
 stack.setAttribute('aria-hidden','true');
 const images=photos.map((photo,i)=>{
   const img=document.createElement('img');
   img.className='cover-photo'+(i===0?' is-current':'');
   img.alt='';
   img.decoding='async';
   img.style.setProperty('object-position',photo.position,'important');
   if(i===0){img.src=photo.url;img.fetchPriority='high';}
   stack.appendChild(img);
   return img;
 });
 visual.appendChild(stack);
 // Preserve an offline photograph to prevent a stuck cover if Wikimedia cannot load.
 const offlineImage=document.createElement('img');
 offlineImage.className='cover-photo';
 offlineImage.alt='';
 offlineImage.decoding='async';
 offlineImage.style.setProperty('object-position','55% 45%','important');
 offlineImage.src="./assets/photos/sapporo-odori-backup.webp";
 stack.appendChild(offlineImage);
 const dots=photos.map((photo,i)=>{
   const button=document.createElement('button');
   button.type='button';
   button.className='cover-dot'+(i===0?' is-current':'');
   button.dataset.cover=String(i);
   button.setAttribute('aria-label','第 '+(i+1)+' 張：'+photo.title);
   button.setAttribute('aria-pressed',String(i===0));
   button.title=photo.title;
   button.appendChild(document.createElement('span'));
   pagination.appendChild(button);
   return button;
 });
 pagination.querySelectorAll('.cover-dot:not([data-cover-new])').forEach(button=>{
   if(!dots.includes(button))button.remove();
 });
 const INTERVAL_MS=5500;
 const reduced=window.matchMedia('(prefers-reduced-motion: reduce)');
 const ready=new Set([0]);
 const failed=new Set();
 let current=0,timer=null;
 offlineImage.addEventListener('load',()=>ready.add(8));
 offlineImage.addEventListener('error',()=>failed.add(8));
 images.forEach((img,i)=>{
   img.addEventListener('load',()=>ready.add(i));
   img.addEventListener('error',()=>{failed.add(i);console.warn('[SapporoCarousel] Image unavailable',i+1,photos[i].title);});
 });
 const loadDeferredSlides=()=>{
   images.forEach((img,i)=>{
     if(i>0&&!img.src){img.loading='lazy';img.src=photos[i].url;}
   });
 };
 if(document.readyState==='complete')setTimeout(loadDeferredSlides,1200);
 else window.addEventListener('load',()=>setTimeout(loadDeferredSlides,1200),{once:true});
 function available(index){
   const img=index===8?offlineImage:images[index];
   return Boolean(img)&&(ready.has(index)||(img.complete&&img.naturalWidth>0));
 }
 function updateProgress(){
   dots.forEach(button=>button.classList.remove('is-current'));
   void hero.offsetWidth;
   dots.forEach((button,i)=>{
     const active=i===current;
     button.classList.toggle('is-current',active);
     button.setAttribute('aria-pressed',String(active));
   });
   hero.classList.toggle('is-paused',document.hidden||reduced.matches);
 }
 function show(index){
   if(!available(index))return false;
   [...images,offlineImage].forEach((img,i)=>img.classList.toggle('is-current',i===index));
   current=index;
   updateProgress();
   return true;
 }
 function advance(){
   const base=current===8?0:current;
   for(let offset=1;offset<photos.length;offset++){
     const next=(base+offset)%photos.length;
     if(!failed.has(next)&&available(next)){show(next);return;}
   }
   if(current!==8&&available(8)){show(8);return;}
   if(available(0))show(0);
 }
 function clearTimer(){if(timer!==null){clearInterval(timer);timer=null;}}
 function scheduleNext(){
   clearTimer();
   hero.classList.toggle('is-paused',document.hidden||reduced.matches);
   if(!document.hidden&&!reduced.matches)timer=setInterval(advance,INTERVAL_MS);
 }
 function select(index){
   if(!images[index])return;
   if(index>0&&!images[index].src){images[index].src=photos[index].url;}
   if(!show(index)&&!failed.has(index)){
     images[index].addEventListener('load',()=>{show(index);scheduleNext();},{once:true});
   }
   scheduleNext();
 }
 dots.forEach((button,i)=>button.addEventListener('click',()=>select(i)));
 document.addEventListener('visibilitychange',()=>{
   if(document.hidden){clearTimer();hero.classList.add('is-paused');}
   else{updateProgress();scheduleNext();}
 });
 let touchStart=null;
 hero.addEventListener('touchstart',event=>{
   if(event.touches.length===1)touchStart=event.touches[0].clientX;
 },{passive:true});
 hero.addEventListener('touchend',event=>{
   if(touchStart===null)return;
   if(!event.changedTouches||!event.changedTouches.length){touchStart=null;return;}
   const distance=event.changedTouches[0].clientX-touchStart;
   touchStart=null;
   if(Math.abs(distance)>55){
     const base=current>=photos.length?0:current;
     const step=distance<0?1:-1;
     select((base+step+photos.length)%photos.length);
   }
 },{passive:true});
 const onMotionChange=()=>{updateProgress();scheduleNext();};
 if(reduced.addEventListener)reduced.addEventListener('change',onMotionChange);
 else if(reduced.addListener)reduced.addListener(onMotionChange);
 updateProgress();
 scheduleNext();
})();
