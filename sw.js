const CACHE_NAME='sapporo-travel-shell-v270';
const PHOTO_CACHE_NAME='sapporo-travel-photos-v270';
const SHELL_PRECACHE=["./js/guide.js?v=20261227t2233","./css/guide.css?v=20261227t2241","./css/weather.css?v=20261226t0004","./css/ui-polish.css?v=20261226t2351","./css/payment.css?v=20261226t0004","./js/weather.js?v=20261226t2001","./","./index.html","./css/site.css?v=20261226t1959","./css/tax-refund.css?v=20261226t0004","./js/app.js?v=20261227t2233","./js/cover-carousel.js?v=20261226t0004","./js/checklist.js?v=20261227t2241","./js/map.js?v=20261227t2138","./js/pwa-register.js?v=20261226t0004","./js/dining-catalog.js?v=20261227t2209","./js/closed-day.js?v=20261211","./js/food-guide.js?v=20261227t2233","./js/interaction-effects.js?v=20261226t1959","./js/ui-polish.js?v=20261227t2233","./js/coupons.js?v=20261227t2209","./css/coupons.css?v=20261227t2209","./manifest.webmanifest","./icons/icon.svg","./icons/icon-192.png","./icons/icon-512.png","./icons/icon-maskable-512.png","./icons/apple-touch-icon.png","./assets/photos/sapporo-odori-cover.webp","./assets/photos/toya-fireworks-cover.webp","./assets/photos/sapporo-odori-backup.webp","./assets/illustrations/japan-tax-refund-2026-v1.webp","./css/print.css?v=20261125","./js/print.js?v=20261226t0004","./js/mobile-nav.js?v=20261227t2233","./css/layout-ux.css?v=20261227t2159","./js/page-fallbacks.js?v=20261226t0004"];
const PHOTO_PRECACHE=["./assets/photos/gate-hotel-sapporo-exterior.webp","./assets/photos/gate-hotel-sapporo-room.webp","./assets/photos/gate-hotel-sapporo-bath.webp","./assets/photos/hotels/hitohana-exterior.webp","./assets/photos/hotels/hitohana-room.webp","./assets/photos/hotels/hitohana-living.webp","./assets/photos/hotels/omo5-otaru-exterior.webp","./assets/photos/hotels/omo5-otaru-room.webp","./assets/photos/hotels/omo5-otaru-cafe.webp","./assets/photos/hotels/toya-manseikaku-exterior.webp","./assets/photos/hotels/toya-manseikaku-room.webp","./assets/photos/hotels/toya-manseikaku-bath.webp","./assets/photos/hotels/toya-nonokaze-exterior.webp","./assets/photos/hotels/toya-nonokaze-room.webp","./assets/photos/hotels/toya-nonokaze-bath.webp","./assets/photos/specialties/薯條三兄弟.webp","./assets/photos/specialties/北海道哈密瓜果凍.webp","./assets/photos/specialties/神宮の梅.webp","./assets/photos/restaurants/RESTAURANT ASPERGES.webp","./assets/photos/restaurants/どんぶり茶屋 二條市場店.webp","./assets/photos/restaurants/ajinoDaioNoboribetsu.webp","./assets/photos/restaurants/bieiSenkaBiei.jpg","./assets/photos/restaurants/ajidokoroTakedaOtaru.webp","./assets/photos/restaurants/boyoteiToyako.webp","./assets/photos/restaurants/cafeYoshimiAkarenga.webp","./assets/photos/restaurants/campanaRokkateiFurano.webp","./assets/photos/restaurants/chibaNoboribetsu.webp","./assets/photos/restaurants/darumaHonten.webp","./assets/photos/restaurants/donFurano.jpg","./assets/photos/restaurants/enmakenNoboribetsu.webp","./assets/photos/restaurants/ezoDiningKokoFurano.jpg","./assets/photos/restaurants/farmTomitaSouvenirs.webp","./assets/photos/restaurants/fenixMokuFurano.jpg","./assets/photos/restaurants/fujizushiShakotan.webp","./assets/photos/restaurants/fukuzushi.webp","./assets/photos/restaurants/furanoCheesePizza.webp","./assets/photos/restaurants/furanoWineHouse.webp","./assets/photos/restaurants/garakuSapporoHonten.webp","./assets/photos/restaurants/hachikyoHonten.webp","./assets/photos/restaurants/hanabusaNewChitose.webp","./assets/photos/restaurants/hokkaidoBbqNobojin.webp","./assets/photos/restaurants/ichibaShokudoFurano.webp","./assets/photos/restaurants/ichigenNewChitose.webp","./assets/photos/restaurants/ichigenSohonten.webp","./assets/photos/restaurants/isezushiOtaruEkinaka.webp","./assets/photos/restaurants/jacksonvilleMoyukSapporo.webp","./assets/photos/restaurants/juneCoffeeSapporo.webp","./assets/photos/restaurants/kakizakiSeafoodKobo.webp","./assets/photos/restaurants/kamaeiKamaboko.webp","./assets/photos/restaurants/kamaeiFactoryStore.webp","./assets/photos/restaurants/kaniHonkeSapporoEkimae.webp","./assets/photos/restaurants/kantaroNewChitose.webp","./assets/photos/restaurants/keyakiNewChitose.webp","./assets/photos/restaurants/keyakiSusukinoHonten.webp","./assets/photos/restaurants/kitchenFarmFsGateFurano.jpg","./assets/photos/restaurants/kitaguniFuranoBreakfast.jpg","./assets/photos/restaurants/kitaNoboruUdon.webp","./assets/photos/restaurants/kitchenEvelsaFurano.jpg","./assets/photos/restaurants/kitanogurumeSeafood.webp","./assets/photos/restaurants/kodamaya.webp","./assets/photos/restaurants/kumagera.webp","./assets/photos/restaurants/lakeHillFarmToyako.webp","./assets/photos/restaurants/lungoCarnivalTanukikoji.webp","./assets/photos/restaurants/mandrianoNiseko.webp","./assets/photos/restaurants/maruyamaKyojuCurry.webp","./assets/photos/restaurants/masajinFurano.webp","./assets/photos/restaurants/masayaOkonomiyakiFurano.webp","./assets/photos/restaurants/matsuiJingisukanOdoriMinami1.webp","./assets/photos/restaurants/misakiShakotan.webp","./assets/photos/restaurants/moriNoTokeiFurano.webp","./assets/photos/restaurants/nakamurayaShakotan.webp","./assets/photos/restaurants/narutoHonten.webp","./assets/photos/restaurants/naturalDiningFurano.webp","./assets/photos/restaurants/nemuroHanamaruJrTower.webp","./assets/photos/restaurants/newFuranoPrinceBreakfast.webp","./assets/photos/restaurants/noboribetsuOnsenIchiba.webp","./assets/photos/restaurants/northernTerraceDiner.webp","./assets/photos/restaurants/ohisoNijoMarket.webp","./assets/photos/restaurants/okushibaSoseiji.webp","./assets/photos/restaurants/omo5OtaruBreakfast.webp","./assets/photos/restaurants/otaruMasazushiHonten.webp","./assets/photos/restaurants/otaruNewSankoNewChitose.webp","./assets/photos/restaurants/otaruPoseidonSakaimachi.webp","./assets/photos/restaurants/parfaitSatoHonten.webp","./assets/photos/restaurants/prativoNiseko.webp","./assets/photos/restaurants/rinkouShokudo.webp","./assets/photos/restaurants/robataFurano.webp","./assets/photos/restaurants/roninCoffeeFurano.jpg","./assets/photos/restaurants/saigenRamenFurano.webp","./assets/photos/restaurants/sandriaHonten.webp","./assets/photos/restaurants/sendoanToyako.webp","./assets/photos/restaurants/sapporoBeerGarden.webp","./assets/photos/restaurants/sennariFurano.webp","./assets/photos/restaurants/shingenMinami6.webp","./assets/photos/restaurants/shirakabaSansoNewChitose.webp","./assets/photos/restaurants/siloObservatoryToyako.webp","./assets/photos/restaurants/starbucksSapporoStellarPlace.webp","./assets/photos/restaurants/suagePlus.webp","./assets/photos/restaurants/suginoUnizenShakotan.webp","./assets/photos/restaurants/suzukifukutaroFurano.webp","./assets/photos/restaurants/takinamiShokudo.webp","./assets/photos/restaurants/tomikawaHinodeFurano.webp","./assets/photos/restaurants/topicalSushiFurano.webp","./assets/photos/restaurants/tomitaMelonHouse.webp","./assets/photos/restaurants/toritatsuTanukikoji.webp","./assets/photos/restaurants/toyaManseikakuBreakfast.webp","./assets/photos/restaurants/toyaManseikakuDinner.jpg","./assets/photos/restaurants/uomasaMarketSushi.webp","./assets/photos/restaurants/warakuOtaru.webp","./assets/photos/restaurants/yakinikuMangooFurano.webp","./assets/photos/restaurants/yoshidayaTeppanHamburg.webp","./assets/photos/specialties/bieiCornBread.webp","./assets/photos/specialties/furanoLavenderCandle.webp","./assets/photos/specialties/furanoLavenderOil.jpg","./assets/photos/specialties/furanoMarche.webp","./assets/photos/specialties/nisekoMilkKobo.jpg","./assets/photos/specialties/wakasaimoToya.jpg","./assets/photos/restaurants/唯我獨尊 Yuiga Doxon.webp","./assets/photos/restaurants/yamanosaruOtaruEkimae.jpg","./assets/photos/restaurants/furanoBar.jpg","./assets/photos/restaurants/gansoSapporoRamenYokocho.jpg","./assets/photos/restaurants/parfaiteriaMil.jpg","./assets/photos/restaurants/kinotoyaOdoriPark.jpg","./assets/photos/restaurants/rokkateiSapporoHonten.jpg","./assets/photos/restaurants/letaoOtaruHonten.jpg","./assets/photos/restaurants/furanoDelice.jpg","./assets/photos/restaurants/farmTomitaLavenderSoft.jpg","./assets/photos/restaurants/kitakaroNewChitose.jpg","./assets/photos/restaurants/royceChocolateWorld.jpg","./assets/photos/restaurants/calbeePlusNewChitose.jpg","./assets/photos/specialties/ctsDomesticTop10.jpg","./assets/photos/specialties/ctsLetaoNouvelleVague.jpg","./assets/photos/restaurants/kinotoyaNewChitose.jpg","./assets/photos/specialties/ctsBieiSenka.jpg","./assets/photos/restaurants/parfaiteriaPal.jpg","./assets/photos/restaurants/torikizokuSusukino.jpg","./assets/photos/restaurants/espressoDWorksCoconoSusukino.jpg","./assets/photos/restaurants/ameWaYasashikuNo2.jpg","./assets/photos/restaurants/samaSapporoOdori.jpg","./assets/photos/restaurants/toritonMaruyama.jpg","./assets/photos/restaurants/marusanMikamiShoten.jpg","./assets/photos/restaurants/otaruRinyuAsaichi.jpg","./assets/photos/restaurants/ginNoKaneOtaru.jpg","./assets/photos/specialties/ameWaYasashikuNo2Kit.jpg","./assets/photos/specialties/ginNoKaneHelloKittyCup.jpg","./assets/photos/specialties/sapporoNougakkouCheeseCake.jpg","./assets/photos/specialties/sapporoNougakkouCheeseCake2.jpg","./assets/photos/specialties/senshuanNamaNorthman.jpg","./assets/photos/specialties/snowCheeseDaimaru.jpg","./assets/photos/specialties/kinotoyaCheeseTart.jpg","./assets/photos/specialties/sapporoNougakkouAnButter.jpg","./assets/photos/specialties/sapporoNougakkouBakedCheeseCake.jpg","./assets/photos/restaurants/rokkateiJinguChaya.jpg","./assets/photos/restaurants/maruyamaJin.jpg","./assets/photos/restaurants/grazieSusukino.jpg","./assets/photos/restaurants/lumiereEtOmbre.jpg","./assets/photos/specialties/kamikawaTaisetsu.jpg","./assets/photos/specialties/sapporoClassicBeer.jpg","./assets/photos/specialties/kokushiMusoHokkaido.jpg","./assets/photos/specialties/michizakuraSake.jpg","./assets/photos/specialties/otokoyamaSake.jpg","./assets/photos/specialties/kunimareOnigoroshi.jpg","./assets/photos/specialties/tokachiKamikawa.webp","./assets/photos/specialties/tokachiMuhaiShochu.jpg","./assets/photos/specialties/goryoSake.jpg","./assets/photos/restaurants/sushidonTanukikoji.jpg","./assets/photos/restaurants/yakinikuBarTamuraAkarenga.jpg","./assets/photos/restaurants/yamanakaFarmOtaru.jpg","./assets/photos/restaurants/otaruWarehouseNo1.jpg","./assets/photos/specialties/chiikawaOtaru.jpg","./assets/photos/specialties/snoopyVillageOtaru.jpg","./assets/photos/specialties/miffyPortTownOtaru.jpg","./assets/photos/specialties/shiroiKoibito.jpg","./assets/photos/specialties/maruseiButterSand.jpg","./assets/photos/specialties/kaitakuOkaki.jpg","./assets/photos/specialties/royceNamaChocolate.jpg","./assets/photos/specialties/letaoDoubleFromage.jpg","./assets/photos/specialties/otaruOrgelMuseum.jpg","./assets/photos/specialties/shakotanSeafoodSouvenirs.jpg","./assets/illustrations/new-chitose-duty-free-guide-v2.webp","./assets/logos/biccamera.svg","./assets/logos/donki.svg","./assets/logos/satudora.svg","./assets/logos/tsuruha.svg","./assets/logos/matsumoto.svg","./assets/logos/sundrug.svg","./assets/logos/cocokara.svg","./assets/logos/sugi.svg","./assets/logos/daimaru.svg","./assets/logos/alpen.svg"];
const PRECACHE=SHELL_PRECACHE.concat(PHOTO_PRECACHE);
const isImageRequest=req=>req.destination==='image'||/\.(webp|png|jpg|jpeg|svg|ico)$/i.test(new URL(req.url).pathname);
// Share an in-progress download when several tabs ask to prepare photos.
let photoPreparation;
function fillPhotos(){
 if(!photoPreparation){
  photoPreparation=(async()=>{
   const cache=await caches.open(PHOTO_CACHE_NAME);
   const queue=PHOTO_PRECACHE.slice();
   const worker=async()=>{
    while(queue.length){
     const url=queue.shift();
     try{
      if(!await cache.match(url))await cache.add(url);
     }catch{}
    }
   };
   await Promise.all([worker(),worker(),worker(),worker()]);
  })().finally(()=>{photoPreparation=null;});
 }
 return photoPreparation;
}
async function allCached(name,urls){
 const cache=await caches.open(name);
 const entries=await Promise.all(urls.map(url=>cache.match(url)));
 return entries.every(Boolean);
}
const remoteImage=async(event,req)=>{
 // Wikimedia thumbnails are fetched in CORS mode so the response is readable
 // (an opaque response would be padded to several MB of storage quota each).
 const cache=await caches.open(PHOTO_CACHE_NAME);
 const cached=await cache.match(req.url);
 const refresh=fetch(req.url,{mode:'cors',credentials:'omit'}).then(res=>{if(res&&res.ok)cache.put(req.url,res.clone()).catch(()=>{});return res}).catch(()=>null);
 if(cached){event.waitUntil(refresh);return cached}
 return (await refresh)||fetch(req).catch(()=>Response.error());
};
self.addEventListener('install',event=>{
 event.waitUntil((async()=>{
  // The shell must be complete: if any file fails, the install fails and the
  // previous service worker keeps serving a consistent version.
  const shell=await caches.open(CACHE_NAME);
  await Promise.all(SHELL_PRECACHE.map(url=>shell.add(new Request(url,{cache:'reload'}))));
  await self.skipWaiting();
 })());
});
self.addEventListener('activate',event=>{
 event.waitUntil((async()=>{
  const keys=await caches.keys();
  const stale=keys.filter(key=>
   (key.startsWith('sapporo-travel-shell-')&&key!==CACHE_NAME) ||
   (key.startsWith('sapporo-travel-photos-')&&key!==PHOTO_CACHE_NAME));
  await Promise.all(stale.map(key=>caches.delete(key)));
  await self.clients.claim();
 })());
});
self.addEventListener('message',event=>{
 if(event.data?.type!=='prepare-offline')return;
 event.waitUntil((async()=>{
  let shell=false;
  try{
   shell=await allCached(CACHE_NAME,SHELL_PRECACHE);
  }catch(err){
   console.warn('[SapporoPWA] Offline preparation unavailable',err);
  }
  event.source?.postMessage({type:'offline-status',shell,photos:false});
 })());
});
self.addEventListener('fetch',event=>{
 const req=event.request;
 if(req.method!=='GET')return;
 const url=new URL(req.url);
 if(url.origin!==self.location.origin){
  if((url.hostname==='thumb.wikimedia.org'||url.hostname==='upload.wikimedia.org')&&isImageRequest(req))event.respondWith(remoteImage(event,req));
  return;
 }
 if(!url.pathname.startsWith(new URL('./',self.registration.scope).pathname))return;
 const isDocument=req.mode==='navigate';
 const image=isImageRequest(req);
 event.respondWith((async()=>{
  if(image){
   const cached=await caches.match(req,{ignoreSearch:true});
   if(cached)return cached;
   try{
    const res=await fetch(req);
    if(res&&res.ok){
     const copy=res.clone();
     event.waitUntil(caches.open(PHOTO_CACHE_NAME).then(c=>c.put(req,copy)).catch(()=>{}));
    }
    return res;
   }catch(err){
    // Never answer an image request with HTML; let <img> fire its onerror.
    return Response.error();
   }
  }
  try{
   // Documents must never come from the HTTP cache: a stale index.html would
   // keep pointing at older css/js versions even after an update.
   const res=isDocument
    ?await fetch(req.url,{cache:'reload',credentials:'same-origin'})
    :await fetch(req);
   if(res&&res.ok&&!isDocument){
    const cache=await caches.open(CACHE_NAME);
    cache.put(req,res.clone()).catch(()=>{});
   }
   return res;
  }catch(err){
   const cached=await caches.match(req,{ignoreSearch:true});
   if(cached)return cached;
   if(isDocument){
    const home=await caches.match(new URL('./index.html',self.registration.scope));
    if(home)return home;
   }
   throw err;
  }
 })());
});
