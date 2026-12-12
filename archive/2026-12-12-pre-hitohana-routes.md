# 封存：HITOHANA 訂房前的中段路線（2026-12-12）

6/13–6/15 改為富良野 Winery Hotel and Condominium HITOHANA 連住 2 晚後，以下資料不再使用，原樣封存備查。

- 方案 A：6/14 支笏湖住宿、6/14「富田農場・精靈露台・前往支笏湖」、6/15「支笏湖・登別地獄谷・洞爺湖」舊版
- 方案 B：6/13 旭川住宿、6/13「旭川租車・美瑛丘陵」、6/14「青池・白鬚瀑布・富田農場」
- 舊版路線摘要、地圖標籤、美食區域與彈性換宿備案

## js/app.js — STAY_SCHEDULES（舊版）
```js
const STAY_SCHEDULES={
 A:[
  {dates:'6/11–6/13',nights:'2 晚',city:'札幌',hotel:'THE GATE HOTEL 札幌 by HULIC',selected:true,tip:'NT$22,896（已計入預算）・豪華三人房 34 m²・3 單人床・含貴賓廳（6/10 前免費取消）'},
  {dates:'6/13–6/14',nights:'1 晚',city:'富良野',hotel:'富良野市區／新富良野周邊',selected:false,tip:'附免費停車較佳，隔天早上順遊富田農場與精靈露台'},
  {dates:'6/14–6/15',nights:'1 晚',city:'支笏湖',hotel:'支笏湖溫泉畔旅館',selected:false,tip:'建議訂一泊二食，晚上湖畔幾乎無外食店'},
  {dates:'6/15–6/16',nights:'1 晚',city:'洞爺湖',hotel:'洞爺湖溫泉湖景飯店',selected:false,tip:'6 月每晚有洞爺湖長期煙火大會，優先選湖側房'},
  {dates:'6/16–6/17',nights:'1 晚',city:'小樽',hotel:'小樽運河周邊飯店',selected:false,tip:'確認附設或特約停車場，方便隔日一早出發積丹半島'},
  {dates:'6/17–6/19',nights:'2 晚',city:'札幌',hotel:'札幌站或大通周邊（可續訂或參考下方 12 間）',selected:false,tip:'6/17 還車後免再開車，方便 6/18 完整購物與 6/19 搭 JR 去機場'}
 ],
 B:[
  {dates:'6/11–6/13',nights:'2 晚',city:'札幌',hotel:'THE GATE HOTEL 札幌 by HULIC',selected:true,tip:'NT$22,896（已計入預算）・豪華三人房 34 m²・3 單人床・含貴賓廳（6/10 前免費取消）'},
  {dates:'6/13–6/14',nights:'1 晚',city:'旭川',hotel:'旭川站前飯店',selected:false,tip:'鄰近租車門市與買物公園，確認飯店停車場高度與費用'},
  {dates:'6/14–6/15',nights:'1 晚',city:'富良野',hotel:'富良野市區／中富良野周邊',selected:false,tip:'隔天上午開回旭川站還車，再轉搭 JR 往洞爺湖'},
  {dates:'6/15–6/17',nights:'2 晚',city:'洞爺湖',hotel:'洞爺湖溫泉湖景飯店（連住 2 晚）',selected:false,tip:'免每日收拾行李；優先挑選提供札幌免費或付費接駁巴士的旅館'},
  {dates:'6/17–6/19',nights:'2 晚',city:'札幌',hotel:'札幌站或大通周邊（可續訂或參考下方 12 間）',selected:false,tip:'6/17 下午回到市區即可開逛，6/18 全日購物、6/19 輕鬆前往機場'}
 ]
};
```

## js/app.js — PLAN_DAYS A 6/14、6/15（舊版）
```js
  stops.push(['上午視時間安排','札幌站周邊購物','若已先退房，可依飯店規定寄放行李。請在取行李的建議時間前結束購物。']);
 }
 stops.push(
  [beforeFlight(checkoutOffset,'起飛前 4 小時 30 分'),'退房、取行李','依飯店的退房期限先辦理，並預留前往車站的時間。'],
  [beforeFlight(transferOffset,'起飛前 4 小時'),'離開札幌、前往新千歲機場','以 60 分鐘估算 JR 與航廈移動。請選擇能配合抵達目標的實際班次。'],
  [beforeFlight(airportOffset,'起飛前至少 3 小時'),'抵達國際線航廈','依航空公司時間報到。若有免稅品，先依海關指示完成確認，再交付托運行李。'],
  ['起飛前','安檢、出境及登機','確認航空公司報到與登機截止時間，並預留退稅或安檢排隊的時間。']
 );
 let note='以上採日本時間，預留起飛前 3 小時抵達航廈。請核對實際交通班次、航空公司報到時間及機場開放時間，必要時提早出發。';
 if(flight==='early')note+=' 若清晨 JR 無法銜接，請先確認可預約的接駁車，或考慮前一晚住機場附近。';
 return {
  title:option.title, flight, flightTime:minutes===null?'':time,
  desc:minutes===null?option.desc:time+' 起飛（日本時間）。'+option.desc,
  image:'city',transport:'JR',stay:'—（返台）',geo:'新千歳空港',stops,note
 };
```

## js/app.js — PLAN_DAYS B 6/13、6/14（舊版）
```js
 note:'我的選法：百貨大多 20:00 關門、藥妝開到 22:00 後，切記「白天先逛百貨、晚上再掃藥妝」。2027 年適用先付含稅、機場離境確認退稅新制，退稅品勿在境內拆封，收據集中收妥。'
};

const PLAN_DAYS={
 A:[
  arrivalDay,
  {title:'札幌市區・百貨・祭典',desc:'白天輕鬆逛市區景點與百貨，下午回大通感受 YOSAKOI 索朗祭週六高潮。',image:'sapporoLilac',transport:'地鐵＋步行',stay:'札幌｜THE GATE HOTEL 札幌 by HULIC（已選定）',geo:'大通公園 札幌',
   stops:[
    ['09:00–11:00','北海道大學或紅磚舊本廳舍散步','從飯店步行即可展開初夏市區散步，節奏輕鬆'],
    ['11:30–13:30','札幌站核心百貨圈與午餐（大丸・Stellar Place・東急）','飯店步行 1–5 分鐘直達，先逛大丸 B1 伴手禮、Stellar Place 或東急百貨，午餐安排根室花丸或湯咖哩'],
    ['14:00–18:00','大通公園 YOSAKOI 索朗祭週六主場','欣賞全日最熱鬧的街舞演出，中間可回飯店貴賓廳小憩'],
    ['18:30–21:00','薄野晚餐・狸小路夜逛','週六晚間人潮多，建議先預約座位並早點休息準備隔天啟程']
   ],note:'隔天一早退房出發旭川並展開 5 天環狀自駕；可先把過夜精簡行李與台灣駕照＋日文譯本整理好。'},
  {title:'旭川租車・美瑛・青池・白鬚瀑布',desc:'搭 JR 進旭川取車正式開啟山湖海環狀線，直奔美瑛丘陵、青池與白鬚瀑布。',image:'bluepond',transport:'JR＋自駕第 1 天',stay:'富良野',drive:'76 km · 約 1 小時 39 分',geo:'白金青い池 美瑛',
```

## js/app.js — variations（舊版）
```js
    ['13:30–16:00','自駕前往小樽（累計 121 km）','山路轉入港町，先至飯店停車與辦理入住'],
    ['16:00–20:30','小樽運河黃昏夜景・堺町通晚餐','難得入住小樽一晚，悠閒欣賞點燈後的小樽運河與壽司晚餐']
   ],note:'小樽市區單行道多、運河周邊停車位緊湊，訂房時請優先確認附設或特約停車場。今日週三（6/16），政壽司本店與伊勢鮨駅中店公休，請留意下方營業標記。'},
  {title:'積丹半島・神威岬・返回札幌還車',desc:'壓軸探訪夢幻「積丹藍」神威岬與海膽名店，傍晚開回札幌還車，完成 648 km 環狀壯遊。',image:'shakotan',transport:'自駕第 5 天',stay:'札幌',drive:'174 km · 約 3 小時 27 分',geo:'神威岬 北海道',
   stops:[
    ['08:30–10:30','小樽出發經余市海岸 → 神威岬','沿積丹半島海岸線行駛，視風勢走訪神威岬女人禁制之門步道'],
    ['11:30–13:30','積丹海膽丼午餐（6 月正值海膽季）','留意 6/17 週四為多家積丹店公休日，務必事先核對營業店家'],
    ['13:30–15:00','島武意海岸展望或余市短暫停留','海天一色的積丹藍海岸線；若風雨大可提早改逛余市／小樽室內景點'],
    ['15:00–18:00','返回札幌市區加油還車（累計 174 km）','今日行車最長（3 小時 27 分），務必預留加油、市區塞車與還車截止時間'],
    ['18:30–21:00','入住札幌後段飯店與薄野晚餐','還車後完全卸下駕駛負擔，享受市區美食']
   ],note:'重要：今日為週四（6/17），積丹多數海膽名店（中村屋、ふじ鮨、すぎ乃）週四休，建議鎖定「お食事処 みさき」或「食堂 鱗晃」並提早抵達！神威岬遇強風可能關閉步道。'},
  shoppingDay,
  null
 ],
 B:[
  arrivalDay,
  {title:'小樽一日遊・晚上札幌購物',desc:'不搬行李輕鬆搭 JR 遊小樽運河與堺町通，傍晚回札幌逛街吃美食。',image:'otaru',transport:'JR＋步行',stay:'札幌｜THE GATE HOTEL 札幌 by HULIC（已選定）',geo:'小樽運河 北海道',
   stops:[
    ['08:45–09:30','JR 札幌 → 小樽（快速約 35 分）','從 THE GATE HOTEL 步行到札幌站直接搭車，不用開車找車位'],
    ['09:45–12:00','三角市場或小樽運河倉庫散步','感受港口老街氛圍，午餐安排海鮮丼、迴轉壽司或若雞炸雞'],
    ['12:00–16:30','堺町通・LeTAO・音樂盒堂・北一硝子','甜點下午茶、玻璃工藝與運河攝影一次收集'],
    ['17:00–21:00','JR 返回札幌・札幌站百貨與薄野晚餐','順逛 Stellar Place（至 21:00）或東急 BicCamera／UNIQLO，再沿地下街散步至薄野用餐']
   ],note:'小樽安排一日遊、晚上續住 THE GATE HOTEL 札幌，減少換宿次數；回程預留體力給隔天前往旭川。'},
  {title:'旭川租車・美瑛丘陵',desc:'搭 JR 到旭川同站取車，輕鬆開進美瑛丘陵，晚上住旭川市區免趕夜路。',image:'flowers',transport:'JR＋自駕第 1 天',stay:'旭川',drive:'約 75 km · 約 1 小時 40 分',geo:'四季彩之丘 美瑛',
   stops:[
    ['08:00–09:40','札幌退房 → JR 特急往旭川','從札幌站搭特急至旭川（約 1 小時 25 分），免開長途高速'],
    ['09:45–10:30','旭川站取車（3 天同站取還）','6/15 旭川原站還車，省下異地還車費且路程好掌握'],
    ['11:00–16:00','美瑛拼布之路・四季彩之丘・美瑛選果','慢遊丘陵景觀道路與農產市集，節奏比單日衝刺從容許多'],
    ['17:00–20:30','返回旭川站前飯店入住與晚餐','步行逛買物公園，品嚐旭川醬油拉麵或在地居酒屋']
   ],note:'減少自駕版第 1 天住旭川，不急著衝青池與富良野，把花田與青池留到隔天最順路。'},
  {title:'青池・白鬚瀑布・富田農場',desc:'從旭川出發串聯青池、白鬚瀑布與富田農場，傍晚入住富良野享受山谷夜色。',image:'bluepond',transport:'自駕第 2 天',stay:'富良野',drive:'約 85 km · 約 1 小時 50 分',geo:'白金青い池 美瑛',
   stops:[
    ['08:30–10:30','美瑛白金青池（趁早光線最清澈）','避開中午觀光團人潮，散步欣賞藍色水面與枯木倒影'],
    ['10:45–11:45','白鬚瀑布與白金溫泉周邊','觀景橋欣賞藍色美瑛川；注意步道熊出沒提醒'],
```

## js/map.js — PLACES 與路線（舊版）
```js
const PLACES={
  sapporo:{name:'札幌',point:[141.3508,43.0618],tag:'6/11–13 已選定 THE GATE HOTEL 札幌・6/17–19 札幌'},
  asahikawa:{name:'旭川',point:[142.3650,43.7632],tag:'6/13 取車起點（方案 B 亦住 1 晚並於 6/15 原站還車）'},
  biei:{name:'美瑛・白金青池',point:[142.6141,43.4939],tag:'美瑛丘陵、白金青池與白鬚瀑布'},
  furano:{name:'富良野・富田農場',point:[142.4400,43.4144],tag:'富田農場、精靈露台與富良野住宿 1 晚'},
  shikotsu:{name:'支笏湖',point:[141.3141,42.7586],tag:'方案 A 6/14 湖畔溫泉住宿 1 晚'},
  noboribetsu:{name:'登別地獄谷',point:[141.1649,42.4911],tag:'方案 A 6/15 火山地熱步道與溫泉街午餐'},
  toyako:{name:'洞爺湖・有珠山',point:[140.8220,42.5653],tag:'方案 A 住 1 晚（6/15）｜方案 B 連住 2 晚（6/15–17）'},
  niseko:{name:'羊蹄山・二世谷',point:[140.6874,42.8048],tag:'方案 A 6/16 洞爺湖往小樽沿線山景'},
  otaru:{name:'小樽',point:[140.9954,43.1907],tag:'方案 A 6/16 住 1 晚｜方案 B 6/12 JR 一日遊'},
  shakotan:{name:'積丹神威岬',point:[140.3440,43.3281],tag:'方案 A 6/17 積丹藍海岸（強風時步道可能關閉）'}
};
const params={plan:'A',car:5};
let map=null,markers=[],focus='all';
const routeFeatures=(plan)=>{
  // Straight connections indicate visit order only, NOT navigable street or public-transit routes.
  const key=(arr)=>arr.map(k=>PLACES[k].point);
  if(plan==='B'){
    const paths=[
      {names:['sapporo','otaru','sapporo'],id:'coast',color:'#718f96',type:'6/12 JR 一日遊'},
      {names:['sapporo','asahikawa','biei','furano','asahikawa'],id:'biei',color:'#be8054',type:'6/13–15 旭川租還 3 天自駕'},
      {names:['asahikawa','sapporo','toyako','sapporo'],id:'onsen',color:'#357d72',type:'6/15–17 JR 洞爺湖 2 晚'}
    ];
    return paths.map(x=>({type:'Feature',properties:{id:x.id,color:x.color,transport:x.type},geometry:{type:'LineString',coordinates:key(x.names)}}));
  }
  const paths=[
    {names:['sapporo','asahikawa','biei','furano'],id:'biei',color:'#be8054',type:'6/13 JR＋美瑛富良野'},
    {names:['furano','shikotsu','noboribetsu','toyako'],id:'onsen',color:'#357d72',type:'6/14–15 支笏湖・登別・洞爺湖'},
    {names:['toyako','niseko','otaru','shakotan','sapporo'],id:'coast',color:'#718f96',type:'6/16–17 二世谷・小樽・積丹神威岬'}
  ];
  return paths.map(x=>({type:'Feature',properties:{id:x.id,color:x.color,transport:x.type},geometry:{type:'LineString',coordinates:key(x.names)}}));
```

## js/food-guide.js — 每日區域與景點（舊版）
```js
 '4A':['s13','s4'],
const LABELS=['抵達札幌・索朗祭','市區祭典／小樽','旭川・美瑛','富良野／支笏湖','登別・洞爺湖','二世谷小樽／有珠山','積丹神威岬／回札幌','札幌完整購物日','新千歲機場返台'];
 '2B':[['旭川站',43.7632,142.3650],['美瑛丘陵・四季彩之丘',43.5479,142.4668]],
 '3A':[['富田農場',43.4170,142.4257],['森林精靈露台',43.3189,142.3578],['支笏湖',42.7586,141.3141]],
 '3B':[['白金青池',43.4939,142.6141],['白鬚瀑布',43.4754,142.6426],['富田農場',43.4170,142.4257]],
 '4A':[['支笏湖',42.7586,141.3141],['登別地獄谷',42.4911,141.1649],['洞爺湖溫泉',42.5653,140.8220]],
  '2B':['asahikawa','biei','furano'],
  '3A':['tomita','furano','shikotsu'],
  '3B':['biei','tomita','furano'],
  '4A':['shikotsu','noboribetsu','toyako','station'],
 if(day===3&&plan==='A')detail='支笏湖溫泉街晚間外食選擇少，建議飯店訂一泊二食；下方提供富良野午餐與湖畔甜點。';
```

## js/checklist.js — 訂房項目（舊版）
```js
 ['hotelSapporo1','確認 6/11–13 札幌住宿：THE GATE HOTEL 札幌 by HULIC','豪華三人房 34 m²・3 單人床・可使用貴賓廳；留意 6/8 付款與 6/10 免費取消期限。','已選定 · 出發前複核'],
 ['hotelLoopA','預訂方案 A 中段 4 晚（富良野・支笏湖・洞爺湖・小樽）＋ 6/17–19 札幌 2 晚','支笏湖與洞爺湖優先訂一泊二食；小樽與富良野確認附設停車位。','出發前 1～3 個月',null,null,'A'],
 ['hotelLoopB','預訂方案 B 中段 4 晚（旭川 1 晚・富良野 1 晚・洞爺湖 2 晚）＋ 6/17–19 札幌 2 晚','洞爺湖連住兩晚可優先查詢提供札幌站接駁巴士的溫泉飯店。','出發前 1～3 個月',null,null,'B'],
```

## index.html — 彈性換宿備案（舊版）
```html
<p class="stay-alt-note">彈性換宿備案參考：若中段想放慢美瑛／富良野節奏或改住札幌近郊溫泉，也可調整為「札幌 2 晚（6/11–13）→ 美瑛 1 晚（6/13–14）→ 富良野 1 晚（6/14–15）→ 定山溪或其他溫泉 1 晚（6/15–16）→ 小樽 1 晚（6/16–17）→ 札幌 2 晚（6/17–19）」。</p>
```
