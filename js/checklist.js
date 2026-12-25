(()=>{'use strict';
const STORE='sapporo2027_checklist_v1';
const categories=[
{id:'booking',icon:'✈',name:'預訂與確認',en:'Reservations',tasks:[
 ['festival','確認 6/11–12 札幌 YOSAKOI 索朗祭與洞爺湖煙火時段','核對 YOSAKOI 舞台時刻與洞爺湖夜間湖上煙火施放時間。','出發前 2～4 週'],
 ['spots','檢查景點營業、花況及溫泉設施時間','6 月中旬非薰衣草盛開期；確認有珠山纜車與神威岬開放資訊。','出發前 1～2 週'],
 ['weather','下載備用雨天路線、查看官方天氣預報','尤其 6/17 積丹神威岬受強風影響可能封閉；山區湖畔溫差明顯。','出發前 3 天'],
 ['offlinePlan','儲存每日行程、飯店地址（含 MapCode）及緊急聯絡方式','可將網頁和行程 JSON 存到手機，另備離線地圖與租車車機用 MapCode。','出發前 3 天']
]},
{id:'immigration',icon:'▣',name:'護照與日本入境',en:'Entry & documents',tasks:[
 ['passport','確認護照效期與姓名拼音','須符合日本及航空公司規範；勿一律以「必須六個月」替代實際規定。','出發前 1～3 個月','https://www.immigration.gov.tw/5382/5385/12162/12191/52087/'],
 ['vjw','準備 Visit Japan Web 入境及海關資料','日本官方提供線上申報，建議預先登錄；須有能出示的 QR Code 或依現場規定使用其他方式。','出發前 1～2 週','https://www.vjw.digital.go.jp/'],
 ['docs','準備來回機票、各晚住宿確認資料與護照','建議於手機及離線備份留存，必要時出示。','出發前 3 天'],
 ['contacts','記下旅行緊急聯絡人與保險資訊','手機中保存聯絡方式及報案／理賠流程。','出發前 3 天']
]},
{id:'insurance',icon:'✚',name:'保險與健康',en:'Insurance & health',tasks:[
 ['insure','確認旅平險與海外醫療保障','留意海外突發疾病、醫療費用與緊急支援等承保範圍。','出發前 2～4 週'],
 ['delay','比較旅遊不便險條款','班機延誤、行李遺失、旅程取消等有等待時間與除外責任，依保單認定。','出發前 2～4 週'],
 ['meds','準備個人藥品與處方證明（如適用）','處方藥若涉及輸入限制，出發前確認日本規定。','出發前 1～2 週'],
 ['health','確認旅伴需求與戶外活動安全','青池、白鬚瀑布、地獄谷與神威岬步道視體力與天候調整。','出發前 1～2 週']
]},
{id:'transport',icon:'▥',name:'交通與租車',en:'Transport & rental',tasks:[
 ['airport','確認新千歲機場至札幌的 JR 快速 Airport 班次','核對 6/11 抵達與 6/19 回程航班銜接。','出發前 1～2 週'],
 ['jrAsahikawa','（旭川取車才需要）預訂 6/13 JR 特急 札幌 → 旭川車票','札幌取車可略過這項；選旭川取車時建議劃指定席並配合取車時間。','出發前 2～4 週','https://www.jrhokkaido.co.jp/global/english/travel/furanobiei/course/3a.html'],
 ['rentA','預訂租車：6/13 札幌（或旭川）取車 → 6/17 札幌還車（5 天）','札幌取車同店還車；旭川取車要確認異地還車費（乗り捨て料金）。另確認 ETC 卡、HEP 高速公路周遊券、NOC 補償與 3 人行李後車廂空間。','出發前 1～3 個月','https://www.driveplaza.com/en/trip/drawari/hokkaido_expass/',null,'A'],
 ['license','備妥有效台灣駕照正本＋指定日文譯本＋護照','在日本開車必帶上述三項文件，若多人輪流駕駛須全員備齊。','出發前 2～4 週','https://english.jaf.or.jp/driving-in-japan/drive-in-japan/switch-to-japanese-license'],
 ['routeA','核對約 730 km 路線、加油站與小樽停車場','特別確認 6/17 積丹回札幌還車前的滿油加油站與門市截止時間；確認 6/17 週四有營業的海膽店。','出發前 1～2 週',null,null,'A'],
]},
{id:'packing',icon:'▤',name:'行李打包清單',en:'Packing checklist',tasks:[
 ['coat','輕薄防風外套或保暖外搭','北海道 6 月早晚、湖畔與積丹海岸偏涼風大。','出發前 3 天'],
 ['layer','薄長袖、T 恤、長褲及換洗衣物','以分層穿搭為主；換宿行程可利用大件行李宅配減輕搬運。','出發前 3 天'],
 ['shoes','好走的防滑鞋與備用襪','地獄谷、神威岬、白鬚瀑布與市區移動均需要好走的鞋。','出發前 3 天'],
 ['rain','折疊傘／輕量防水外套','海岬與山區風大時雨衣或防水外套比雨傘更實用。','出發前 3 天'],
 ['sun','防曬乳、太陽眼鏡、帽子（附帽繩）','湖區、丘陵與自駕日照強。','出發前 3 天'],
 ['care','盥洗用品、泡湯小毛巾與個人備品','確認溫泉旅館與飯店備品清單。','出發前 3 天'],
 ['bags','過夜小袋、購物袋及預留行李空間','中段換宿用小袋打包 1–2 天衣物更輕鬆，6/18 購物預留托運空間。','出發前 3 天']
]},
{id:'payment',icon:'¥',name:'電子設備與支付',en:'Devices & payment',tasks:[
 ['net','設定日本 eSIM／漫遊或 Wi-Fi','確認抵達後可連線，用於導航、查 JR 與即時天氣。','出發前 1 週'],
 ['battery','充電線、車充（USB-C）與行動電源','長途自駕必備車充與手機架；行動電源須隨身攜帶上機。','出發前 3 天'],
 ['wallet','信用卡、日圓現金與小額零錢','鄉間停車場、北海道／各市町村宿泊稅與溫泉入湯稅（現場另付）、海產小店常只收現金。','出發前 1 週'],
 ['transitcard','確認交通 IC 卡與可用餘額','札幌地鐵、JR 札幌—小樽可用；跨區特急需另購票。','出發前 1 週'],
 ['apps','離線地圖、翻譯 App、各飯店地址與電話','出發前下載北海道離線地圖，預防山區收訊不佳。','出發前 3 天']
]},
{id:'taxrefund',icon:'¥',name:'日本免稅・退稅新制',en:'Tax-free refund 2027',tasks:[
 ['taxrule','了解 2026/11 新制：購物先付款含稅價格','2027 年退稅須等離境時海關確認攜出日本後，由免稅店／受託業者退款。','出發前 1～2 週','https://www.mlit.go.jp/kankocho/tax-free/page01_000001_00028.html'],
 ['taxthreshold','確認符合免稅門檻及購物資格','同店同日未稅滿 ¥5,000；購物時依店家規定出示護照或 VJW 資料。','購物當天','https://www.customs.go.jp/kaigairyoko/taxrefund.htm'],
 ['taxrefundmethod','在店家完成退款方式登記','每家店或受託退稅業者的收款方式與時間可能不同。','購物當天'],
 ['taxgoods','完整保存所有欲退稅商品與交易憑證','不要在日本境內消耗欲退稅的食品、飲料、化妝品；同筆交易漏帶商品可能整筆無法退稅。','出境前 1 天'],
 ['tax90days','確認購買後 90 天內完成日本海關確認','要在購買日起 90 天內離境驗證並攜商品出境。','返台前 1 天'],
 ['taxbeforecheckin','新千歲機場先做免稅海關確認，再托運行李','國際線出發大廳辦理；可用免稅終端或指定 Wi-Fi 區域的 Visit Japan Web，依現場要求出示商品。','6/19 回程當天','https://www.mlit.go.jp/kankocho/tax-free/page01_000001_00028.html'],
 ['taxbuffertime','返台當日額外預留退稅查驗時間','退稅查驗若要求開箱或檢查，不可因趕時間直接跳過；避開最後一刻。','6/19 回程當天']
]},
{id:'return',icon:'↺',name:'返台注意事項',en:'Returning to Taiwan',tasks:[
 ['ban','確認農畜產品、鮮果與食品入境限制','豬肉及部分動物產品、鮮果等可能禁止攜入；有疑慮先詢問檢疫人員。','返台前 1 天','https://www.aphia.gov.tw/ws.php?id=10719'],
 ['customs','核對免稅額度、藥品及商品申報規則','特殊食品、植物與免稅商品以當時海關公告為準。','返台前 1 天','https://web.customs.gov.tw/taipei/singlehtml/3392?cntId=cus2_3392_3392_1351'],
 ['returnair','確認回程航班、機場交通與行李重量','提早安排 JR 往新千歲；尖峰時段與轉乘需保留彈性。','返台前 1 天']
]}
];
const $=id=>document.getElementById(id);
// Reminder list only: nothing is ticked or stored. Clear the old tick record left by earlier versions.
try{localStorage.removeItem(STORE);}catch(_){}
const expanded=new Set(['booking','transport','taxrefund']);
let route={plan:'A',car:5};
function applicable(task){
 const plans=task[6];
 if(plans&&!plans.includes(route.plan))return false;
 return true;
}
function tasksFor(cat){return cat.tasks.filter(applicable);}
const CAT_ICONS={booking:'M3 7a2 2 0 0 0 0 4v6h18v-6a2 2 0 0 1 0-4V5H3zM14 5v12',immigration:'M6 3h12v18H6zM9 10a3 3 0 1 0 6 0a3 3 0 1 0-6 0M9 17h6',insurance:'M12 3l7 3v5c0 5-3 8-7 10-4-2-7-5-7-10V6zM12 9v6M9 12h6',transport:'M5 17v-6l2-5h10l2 5v6zM5 11h14M5 17v2M19 17v2M8 14h1M15 14h1',packing:'M4 8h16v12H4zM9 8V5h6v3M9 12v4M15 12v4',payment:'M3 7h17v12H3zM3 7l12-3v3M15 13h5',taxrefund:'M6 3h12v18l-3-2-3 2-3-2-3 2zM9 8h6M9 12h6',return:'M4 12a8 8 0 1 0 2.5-5.8M4 4v4h4',custom:'M12 5v14M5 12h14'};
function catIcon(id){const span=elt('span','checklist-card-icon');span.setAttribute('aria-hidden','true');span.innerHTML=`<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" focusable="false"><path d="${CAT_ICONS[id]||CAT_ICONS.booking}"/></svg>`;return span}
function elt(tag,cls,txt){let e=document.createElement(tag);if(cls)e.className=cls;if(txt!==undefined)e.textContent=txt;return e}
function render(){
 const root=$('checklistCategories');if(!root)return;root.replaceChildren();let total=0;
 for(const cat of categories){
  const tasks=tasksFor(cat);total+=tasks.length;
  const card=elt('article','checklist-card');
  const toggle=elt('button','checklist-card-toggle');toggle.type='button';
  toggle.setAttribute('aria-expanded',expanded.has(cat.id)?'true':'false');toggle.setAttribute('aria-controls','prep-group-'+cat.id);
  toggle.append(catIcon(cat.id));
  const title=elt('span','checklist-card-head');title.append(elt('strong','',cat.name),elt('small','',cat.en));
  toggle.append(title,elt('span','checklist-card-count',tasks.length+' 項'),elt('span','checklist-card-arrow','›'));
  toggle.addEventListener('click',()=>{expanded.has(cat.id)?expanded.delete(cat.id):expanded.add(cat.id);render();});
  card.append(toggle);
  const body=elt('div','checklist-card-body');body.id='prep-group-'+cat.id;body.hidden=!expanded.has(cat.id);
  const list=elt('ul','checklist-reminders');
  for(const t of tasks){
   const li=elt('li','checklist-task checklist-reminder');
   const cp=elt('span','checklist-task-copy');
   cp.append(elt('span','checklist-task-text',t[1]));
   if(t[2])cp.append(elt('span','checklist-task-help',t[2]));
   if(t[3])cp.append(elt('span','checklist-task-meta',t[3]));
   if(t[4]){let a=elt('a','checklist-task-link','查看官方規定 ↗');a.href=t[4];a.target='_blank';a.rel='noopener noreferrer';cp.append(a);}
   li.append(cp);list.append(li);
  }
  body.append(list);card.append(body);root.append(card);
 }
 const countEl=$('checklistCount');if(countEl)countEl.textContent=total+' 項';
}
function countdown(){
 const override=new URLSearchParams(location.search).get('today');
 const now=/^\d{4}-\d{2}-\d{2}$/.test(override||'')?new Date(override+'T12:00:00+09:00'):new Date(Date.now());
 const ymd=new Date(now.getTime()+9*3600000).toISOString().slice(0,10);
 const daysUntil=Math.round((Date.parse('2027-06-11')-Date.parse(ymd))/86400000);
 const numEl=$('checklistCountdown'),txtEl=$('checklistCountdownText');
 if(numEl&&txtEl){
  numEl.textContent=daysUntil>0?String(daysUntil).padStart(3,'0'):daysUntil===0?'TODAY':'✓';
  txtEl.textContent=daysUntil>0?'天後出發 · DAYS TO GO':daysUntil===0?'今天出發！':'旅行日期已過';
 }
 const bLink=$('briefStatusLink'),bLabel=$('briefCountdownLabel'),bNum=$('briefCountdownNum');
 if(bLink&&bLabel&&bNum){
  if(daysUntil>0){
   bLabel.textContent='距離出發';
   bNum.textContent=daysUntil+' 天';
   bLink.setAttribute('href','#checklist');
   bLink.classList.remove('is-live');
  }else if(daysUntil>-9){
   const dayNum=1-daysUntil;
   bLabel.textContent='旅程進行中 · 前往今日';
   bNum.textContent='DAY '+dayNum;
   bLink.setAttribute('href','#days');
   bLink.classList.add('is-live');
   if(!bLink.dataset.liveBound){
    bLink.dataset.liveBound='1';
    bLink.addEventListener('click',e=>{
     const todayBtn=$('todayBtn');
     if(todayBtn&&!todayBtn.hidden){e.preventDefault();todayBtn.click();}
    });
   }
  }else{
   bLabel.textContent='2027 北海道九日旅程';
   bNum.textContent='已完成';
   bLink.setAttribute('href','#days');
   bLink.classList.remove('is-live');
  }
 }
}
window.addEventListener('hokkaido:routechange',event=>{
 route=event.detail;
 render();
});
countdown();render();
})();
