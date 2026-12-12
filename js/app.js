'use strict';
const PHOTOS={"bluepond":"https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d4/Biei_Blue-pond.jpg/960px-Biei_Blue-pond.jpg","otaru":"https://thumb.wikimedia.org/wikipedia/commons/thumb/6/69/Otaru_Canal_Center.jpg/960px-Otaru_Canal_Center.jpg","flowers":"https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8a/Shikisai-no-oka.jpg/960px-Shikisai-no-oka.jpg","sapporoLilac":"https://thumb.wikimedia.org/wikipedia/commons/thumb/4/40/Odori_park_at_Sapporo_TV_tower.jpg/960px-Odori_park_at_Sapporo_TV_tower.jpg","farm":"https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cb/Farm_Tomita_2.jpg/960px-Farm_Tomita_2.jpg","shakotan":"https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5b/Cape_Kamui_HDR1.jpg/960px-Cape_Kamui_HDR1.jpg","noboribetsu":"https://thumb.wikimedia.org/wikipedia/commons/thumb/5/52/Jigokudani_%28Hell_Valley%29%2C_Noboribetsu_Onsen%2C_Hokkaido%2C_April_2023_05.jpg/960px-Jigokudani_%28Hell_Valley%29%2C_Noboribetsu_Onsen%2C_Hokkaido%2C_April_2023_05.jpg","jozankei":"https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d9/Jozankei_Onsen_02.jpg/960px-Jozankei_Onsen_02.jpg","hero":"https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5e/Sapporo_TV_Tower_at_Odori_Park_01.jpg/1280px-Sapporo_TV_Tower_at_Odori_Park_01.jpg",
 shikotsu:"https://thumb.wikimedia.org/wikipedia/commons/thumb/0/09/Lake_Shikotsu%2C_Hokkaido%3B_August_2021_%2801%29.jpg/960px-Lake_Shikotsu%2C_Hokkaido%3B_August_2021_%2801%29.jpg",
 festival:"https://thumb.wikimedia.org/wikipedia/commons/thumb/3/30/Yosakoi_Soran_Festival_2026%2C_Sapporo%3B_June_2026_%2813%29.jpg/960px-Yosakoi_Soran_Festival_2026%2C_Sapporo%3B_June_2026_%2813%29.jpg",
 shrine:"https://thumb.wikimedia.org/wikipedia/commons/thumb/9/98/%E5%8C%97%E6%B5%B7%E9%81%93%E7%A5%9E%E5%AE%AE_Hokkaido_Shrine_-_panoramio.jpg/960px-%E5%8C%97%E6%B5%B7%E9%81%93%E7%A5%9E%E5%AE%AE_Hokkaido_Shrine_-_panoramio.jpg"
};
const dates=['6/11 五','6/12 六','6/13 日','6/14 一','6/15 二','6/16 三','6/17 四','6/18 五','6/19 六'];
const STAY_SCHEDULES={
 A:[
  {dates:'6/11–6/13',nights:'2 晚',city:'札幌',hotel:'THE GATE HOTEL 札幌 by HULIC',selected:true,tip:'NT$22,896（已計入預算）・豪華三人房 34 m²・3 單人床・含貴賓廳（6/10 前免費取消）'},
  {dates:'6/13–6/15',nights:'2 晚',city:'富良野',hotel:'Winery Hotel and Condominium HITOHANA',selected:true,tip:'NT$15,940（已計入預算・未含稅）・高級雙床房 36 m²・2 單人床＋沙發床・不含早餐（6/5 前免費取消）'},
  {dates:'6/15–6/16',nights:'1 晚',city:'洞爺湖',hotel:'洞爺湖溫泉湖景飯店',selected:false,tip:'6 月每晚有洞爺湖長期煙火大會，優先選湖側房；6/15 由富良野長途南下，建議訂一泊二食'},
  {dates:'6/16–6/17',nights:'1 晚',city:'小樽',hotel:'OMO5 Otaru by Hoshino Resorts',selected:true,tip:'NT$5,470（已計入預算・未含稅）・三人房 30 m²・3 單人床・不含早餐（5/4 前免費取消）；停車請向飯店確認'},
  {dates:'6/17–6/19',nights:'2 晚',city:'札幌',hotel:'札幌站或大通周邊（可續訂或參考下方 12 間）',selected:false,tip:'6/17 還車後免再開車，方便 6/18 完整購物與 6/19 搭 JR 去機場'}
 ],
 B:[
  {dates:'6/11–6/13',nights:'2 晚',city:'札幌',hotel:'THE GATE HOTEL 札幌 by HULIC',selected:true,tip:'NT$22,896（已計入預算）・豪華三人房 34 m²・3 單人床・含貴賓廳（6/10 前免費取消）'},
  {dates:'6/13–6/15',nights:'2 晚',city:'富良野',hotel:'Winery Hotel and Condominium HITOHANA',selected:true,tip:'NT$15,940（已計入預算・未含稅）・高級雙床房 36 m²・2 單人床＋沙發床・不含早餐（6/5 前免費取消）'},
  {dates:'6/15–6/17',nights:'2 晚',city:'洞爺湖',hotel:'洞爺湖溫泉湖景飯店（連住 2 晚）',selected:false,tip:'免每日收拾行李；優先挑選提供札幌免費或付費接駁巴士的旅館'},
  {dates:'6/17–6/19',nights:'2 晚',city:'札幌',hotel:'札幌站或大通周邊（可續訂或參考下方 12 間）',selected:false,tip:'6/17 下午回到市區即可開逛，6/18 全日購物、6/19 輕鬆前往機場'}
 ]
};

const FLIGHT_OPTIONS={
 early:{label:'早班｜11:00 前',title:'早班機返台',desc:'提前準備行李與伴手禮，直接前往機場。'},
 noon:{label:'中午｜11:00–13:59',title:'中午班機返台',desc:'退房後前往機場。先辦出境相關手續，有餘裕再用餐。'},
 afternoon:{label:'下午｜14:00–15:59',title:'下午班機返台',desc:'預留上午移動時間，可視剩餘時間在機場用餐或補貨。'},
 late:{label:'傍晚／晚班｜16:00 起',title:'札幌購物・返台',desc:'上午可視時間在札幌站周邊採買，請以抵達機場的時間為優先。'}
};
function validFlightTime(time){
 return typeof time==='string' && /^(?:[01][0-9]|2[0-3]):[0-5][0-9]$/.test(time);
}
function flightPreset(time){
 const hour=Number(time.slice(0,2));
 return hour<11?'early':hour<14?'noon':hour<16?'afternoon':'late';
}
function departureDay(preset,time){
 const minutes=validFlightTime(time)?Number(time.slice(0,2))*60+Number(time.slice(3)):null;
 const flight=minutes===null?(Object.hasOwn(FLIGHT_OPTIONS,preset)?preset:'late'):flightPreset(time);
 const option=FLIGHT_OPTIONS[flight];
 const airportBuffer=180, airportTransfer=60, checkoutBuffer=30;
 const airportOffset=airportBuffer;
 const transferOffset=airportOffset+airportTransfer;
 const checkoutOffset=transferOffset+checkoutBuffer;
 function beforeFlight(offset,relative){
  if(minutes===null)return relative;
  const target=minutes-offset;
  const clock=(target+1440)%1440;
  const hh=String(Math.floor(clock/60)).padStart(2,'0');
  const mm=String(clock%60).padStart(2,'0');
  return (target<0?'6/18 ':'')+hh+':'+mm+' 前';
 }
 const stops=[];
 if(flight==='late'){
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
}

const arrivalDay={
 title:'抵達札幌・YOSAKOI 索朗祭',
 desc:'從新千歲進市區入住 THE GATE HOTEL 札幌 by HULIC，晚上直接散步感受索朗祭熱鬧氛圍。',
 image:'festival',transport:'JR',stay:'札幌｜THE GATE HOTEL 札幌 by HULIC（已選定）',geo:'THE GATE HOTEL 札幌 by HULIC',
 stops:[
  ['13:00–15:00','抵達新千歲機場','入境、領取行李；時段依實際航班調整'],
  ['15:00–16:00','JR 快速 Airport 前往札幌站','最快約 33–39 分鐘，從南口步行或走地下步行空間即可抵達飯店'],
  ['16:00–17:30','入住 THE GATE HOTEL 札幌 by HULIC','豪華三人房 34 m²・3 單人床，稍作休息並可體驗住客貴賓廳'],
  ['18:00–21:00','大通公園 YOSAKOI 索朗祭與薄野晚餐','步行至大通會場感受祭典，晚餐推薦薄野成吉思汗烤肉或湯咖哩']
 ],
 note:'6/11 週五適逢 YOSAKOI 索朗祭期間，大通與薄野晚餐尖峰人潮多，熱門餐廳建議提前訂位。'
};

const shoppingDay={
 title:'札幌完整購物日',
 desc:'目標是「全程不提重物逛街」：上午先掃飯店旁 5 分鐘內的札幌站 3 大主力並提回房間放，下午輕裝走地下街往南逛大通，藥妝留到晚餐後狸小路一次買齊。',
 image:'city',transport:'地下步行＋地鐵',stay:'札幌',geo:'大通・狸小路 札幌',
 stops:[
  ['09:30–10:00','飯店 B1 直入地下步行空間（或二條市場早午餐）','走 Chi-Ka-Ho 往北 4 分鐘即達札幌站南口，雨天免撐傘；早起派可先吃二條市場海鮮丼'],
  ['10:00–12:00','大丸札幌店（1F 美妝精品＋B1 甜點伴手禮）','趁剛開門人少先逛；想吃根室花丸建議 11:00 前先到隔壁 Stellar Place 6F 抽號碼牌'],
  ['12:00–13:30','JR Tower Stellar Place（6F 午餐＋日系服飾／MUJI）','與大丸直通，吃完午餐順逛 Center／East 200+ 間日系選物與服飾'],
  ['13:30–15:00','札幌東急百貨 → 買完回飯店放重物休息','5–6F BicCamera 電器、7F UNIQLO／GU、8F HANDS 雜貨；買完走 5 分鐘先提回飯店卸貨'],
  ['15:15–18:15','輕裝南下大通（PARCO・moyuk LOFT・三越）','兩手空空走地下街 8–10 分鐘到大通：只挑想逛的動漫潮牌（PARCO）、文具雜貨（LOFT）或精品禮盒'],
  ['18:30–21:30','薄野晚餐 → 狸小路夜間藥妝／COCONO 超市','吃完烤肉或湯咖哩，百貨 20:00 關門後正好接狸小路藥妝（Satudora／松本清／唐吉訶德）與超市水果']
 ],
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
  {title:'旭川租車・美瑛・青池・白鬚瀑布',desc:'搭 JR 進旭川取車正式開啟山湖海環狀線，直奔美瑛丘陵、青池與白鬚瀑布。',image:'bluepond',transport:'JR＋自駕第 1 天',stay:'富良野｜Winery Hotel and Condominium HITOHANA（已選定）',drive:'76 km · 約 1 小時 39 分',geo:'白金青い池 美瑛',
   stops:[
    ['08:00–09:40','札幌退房 → JR 特急往旭川','從 THE GATE HOTEL 步行至札幌站搭特急（約 1 小時 25 分）'],
    ['09:45–10:30','旭川站周邊取車（5 天自駕起點）','確認 6/17 札幌異地還車方案、ETC 卡、HEP 與備齊駕照譯本'],
    ['10:45–13:30','美瑛拼布之路・四季彩之丘與午餐','行駛美瑛丘陵景觀道路，欣賞初夏田園與花卉'],
    ['14:00–16:00','白金青池・白鬚瀑布','青池步行拍照後順遊白鬚瀑布觀景橋；注意步道熊出沒告示'],
    ['16:30–18:00','開車前往富良野・HITOHANA 入住與晚餐','當日總行車約 76 km（1 小時 39 分）；入住 15:00–22:00，連住 2 晚']
   ],note:'今日為 5 天自駕第 1 天，行車距離最輕鬆（約 76 km）。白鬚瀑布周邊自然步道請走主要觀景區，勿深入林道。'},
  {title:'富良野慢遊・富田農場・精靈露台',desc:'連住 HITOHANA 不用搬行李，整天留在富良野看花田、逛起司與葡萄酒工房，傍晚散步森林精靈露台。',image:'farm',transport:'自駕第 2 天',stay:'富良野｜Winery Hotel and Condominium HITOHANA（已選定）',drive:'約 40 km · 約 1 小時',geo:'ファーム富田 北海道',
   stops:[
    ['09:00–11:30','富田農場・哈密瓜甜點','6 月中旬以初夏花卉與花田散步為主，薰衣草通常要到 7 月盛開'],
    ['11:45–13:15','富良野市區午餐（咖哩蛋包飯／蕎麥麵）','富良野站周邊與富良野 Marche 順遊採買'],
    ['13:30–16:00','富良野起司工房・葡萄酒工廠','試吃起司與冰淇淋、參觀釀酒廠；駕駛勿試飲酒類'],
    ['16:30–19:30','森林精靈露台（ニングルテラス）黃昏與晚餐','木屋小店傍晚點燈最有氣氛；回 HITOHANA 休息（飯店不含早餐，可前一晚先買）']
   ],note:'今日行車短、節奏最輕鬆。明天 6/15 要長途南下洞爺湖，晚上早點休息並先加滿油。'},
  {title:'富良野南下・支笏湖・登別地獄谷・洞爺湖',desc:'一早離開富良野走道東道南下，途經支笏湖短暫停留、登別地獄谷午餐，傍晚抵達洞爺湖溫泉。',image:'noboribetsu',transport:'自駕第 3 天',stay:'洞爺湖',drive:'約 255 km · 約 4 小時',geo:'登別地獄谷 北海道',
   stops:[
    ['07:30–10:00','HITOHANA 退房 → 道東道南下（占冠 IC）','全程最長車程日，出發前加滿油；中途於休息站小憩'],
    ['10:00–10:45','支笏湖畔短暫停留','湖畔遊客中心與山線鐵橋拍照，不住宿只順路看湖'],
    ['11:45–14:30','登別地獄谷步道與溫泉街午餐','欣賞硫磺噴氣谷地與大湯沼，在溫泉街品嚐拉麵或海鮮'],
    ['14:30–16:00','自駕前往洞爺湖溫泉','沿太平洋海岸與山道進入洞爺湖畔辦理入住'],
    ['19:30–21:00','洞爺湖畔泡湯與夜間湖上煙火','6 月適逢洞爺湖長期煙火大會期間（天候許可每日施放）']
   ],note:'今日為週二（6/15），登別溫泉街部分店家（如北登のおうどん）週二公休，下方餐廳卡片會自動標示公休提醒。車程約 4 小時不含休息，兩位駕駛可輪流開車。'},
  {title:'洞爺湖・羊蹄山・二世谷・小樽',desc:'沿著「蝦夷富士」羊蹄山與二世谷高原一路向北，傍晚抵達浪漫的小樽運河住一晚。',image:'otaru',transport:'自駕第 4 天',stay:'小樽｜OMO5 Otaru by Hoshino Resorts（已選定）',drive:'121 km · 約 2 小時 23 分',geo:'小樽運河 北海道',
   stops:[
    ['08:30–10:00','洞爺湖畔散步・筒倉展望台','從高處俯瞰洞爺湖中島與羊蹄山輪廓'],
    ['10:30–13:00','羊蹄山京極名水公園・二世谷高橋牧場','品嚐羊蹄山湧泉與牧場霜淇淋，欣賞壯麗山景'],
    ['13:30–16:00','自駕前往小樽・OMO5 入住（累計 121 km）','山路轉入港町，入住 15:00 起；停車場請事先向飯店確認'],
    ['16:00–20:30','小樽運河黃昏夜景・堺町通晚餐','難得入住小樽一晚，悠閒欣賞點燈後的小樽運河與壽司晚餐']
   ],note:'小樽市區單行道多、運河周邊停車位緊湊，請事先向 OMO5 確認停車方式。今日週三（6/16），政壽司本店與伊勢鮨駅中店公休，請留意下方營業標記。'},
  {title:'積丹半島・神威岬・返回札幌還車',desc:'壓軸探訪夢幻「積丹藍」神威岬與海膽名店，傍晚開回札幌還車，完成 約 666 km 環狀壯遊。',image:'shakotan',transport:'自駕第 5 天',stay:'札幌',drive:'174 km · 約 3 小時 27 分',geo:'神威岬 北海道',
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
   ],note:'小樽安排一日遊、晚上續住 THE GATE HOTEL 札幌，減少換宿次數；回程預留體力給隔天前往旭川與富良野。'},
  {title:'旭川租車・美瑛丘陵・青池',desc:'搭 JR 到旭川同站取車，串聯美瑛丘陵、青池與白鬚瀑布，傍晚入住富良野 HITOHANA 連住 2 晚。',image:'bluepond',transport:'JR＋自駕第 1 天',stay:'富良野｜Winery Hotel and Condominium HITOHANA（已選定）',drive:'約 100 km · 約 2 小時',geo:'白金青い池 美瑛',
   stops:[
    ['08:00–09:40','札幌退房 → JR 特急往旭川','從札幌站搭特急至旭川（約 1 小時 25 分），免開長途高速'],
    ['09:45–10:30','旭川站取車（3 天同站取還）','6/15 旭川原站還車，省下異地還車費且路程好掌握'],
    ['11:00–14:00','美瑛拼布之路・四季彩之丘與午餐','慢遊丘陵景觀道路與農產市集'],
    ['14:30–16:15','白金青池・白鬚瀑布','青池步行拍照後順遊白鬚瀑布觀景橋；注意步道熊出沒告示'],
    ['17:00–20:00','開往富良野・HITOHANA 入住與晚餐','入住時間 15:00–22:00；飯店不含早餐，可順路買隔天早餐']
   ],note:'不再住旭川，第一天直接把美瑛與青池走完，晚上入住富良野連住 2 晚少搬一次行李。'},
  {title:'富良野慢遊・富田農場・精靈露台',desc:'連住 HITOHANA 不用搬行李，整天留在富良野看花田、逛起司與葡萄酒工房，傍晚散步森林精靈露台。',image:'farm',transport:'自駕第 2 天',stay:'富良野｜Winery Hotel and Condominium HITOHANA（已選定）',drive:'約 40 km · 約 1 小時',geo:'ファーム富田 北海道',
   stops:[
    ['09:00–11:30','富田農場・哈密瓜甜點','6 月中旬以初夏花卉與花田散步為主，薰衣草通常要到 7 月盛開'],
    ['11:45–13:15','富良野市區午餐（咖哩蛋包飯／蕎麥麵）','富良野站周邊與富良野 Marche 順遊採買'],
    ['13:30–16:00','富良野起司工房・葡萄酒工廠','試吃起司與冰淇淋、參觀釀酒廠；駕駛勿試飲酒類'],
    ['16:30–19:30','森林精靈露台（ニングルテラス）黃昏與晚餐','木屋小店傍晚點燈最有氣氛；回 HITOHANA 休息']
   ],note:'3 天自駕最悠閒的一日，全程僅約 40 km。隔天上午開回旭川還車，再轉 JR 往洞爺湖。'},
  {title:'旭川還車・搭 JR 經札幌至洞爺湖',desc:'上午回旭川還車結束自駕段，轉搭 JR 特急輕鬆南下洞爺湖，展開兩晚溫泉假期。',image:'shikotsu',transport:'自駕第 3 天＋JR＋巴士',stay:'洞爺湖',drive:'約 60 km（上午還車）',geo:'洞爺湖温泉 北海道',
   stops:[
    ['08:30–10:00','富良野退房 → 開回旭川站加油還車','約 60 km（1 小時 15 分），預留加油與還車檢驗時間'],
    ['10:30–12:00','JR 特急 旭川 → 札幌','在札幌站轉乘並可於站內用餐或買鐵路便當'],
    ['13:00–15:30','JR 特急北斗 札幌 → 洞爺站 → 道南巴士','特急約 2 小時，出站轉道南巴士約 20 分鐘直達洞爺湖溫泉街'],
    ['16:00–21:00','洞爺湖溫泉飯店入住（連住 2 晚）','卸下大行李享受露天湖景湯與晚間湖上煙火']
   ],note:'本日為轉乘移動日，請事先核對 JR 旭川→札幌→洞爺特急銜接時刻與指定席劃位，也可考慮宅配大件行李直接寄往 6/17 札幌飯店。'},
  {title:'洞爺湖・有珠山・湖畔散步',desc:'整天留在洞爺湖不換飯店：搭有珠山纜車看火山地貌、乘船或湖畔慢走泡湯。',image:'noboribetsu',transport:'巴士或計程車',stay:'洞爺湖',geo:'有珠山ロープウェイ 北海道',
   stops:[
    ['09:30–12:00','昭和新山・有珠山纜車眺望火口','從溫泉街搭巴士或計程車約 15 分鐘，登高遠眺火山口與洞爺湖全景'],
    ['12:30–14:30','洞爺湖畔午餐與湖景咖啡','不趕行程，悠閒欣賞湖光山色'],
    ['14:30–17:00','洞爺湖遊覽船或湖畔雕刻公園散步','可搭觀光船登中島，或在湖畔免費足湯歇腳'],
    ['18:00–21:00','溫泉飯店第 2 晚與湖上煙火','連住兩晚不用收行李，徹底感受北海道溫泉慢旅']
   ],note:'若想順訪登別地獄谷，也可視體力改搭 JR 洞爺↔登別往返，或單純把整天留給洞爺湖慢遊。'},
  {title:'返回札幌・下午購物',desc:'睡飽退房後搭 JR 或飯店接駁車回到札幌，下午起直接銜接市區購物模式。',image:'sapporoLilac',transport:'JR',stay:'札幌',geo:'札幌車站 北海道',
   stops:[
    ['09:00–10:30','洞爺湖晨間泡湯與退房','退房後搭道南巴士往 JR 洞爺站（若入住飯店有札幌免費接駁車更省事）'],
    ['10:45–13:15','JR 特急北斗 洞爺 → 札幌','約 2 小時回到札幌市區，抵達後先至飯店寄放行李或入住'],
    ['14:00–18:00','札幌站核心百貨暖身（大丸・Stellar Place・東急）','飯店步行 5 分鐘內先採買電器、日系服飾與伴手禮，免稅大宗留到 6/18 集中打包'],
    ['18:30–21:00','薄野・大通晚餐','回到熟悉的札幌市區大啖湯咖哩、拉麵或烤羊肉']
   ],note:'部分洞爺湖溫泉飯店提供預約制「洞爺湖 → 札幌站」直達接駁巴士，訂房時可先查詢是否能省下一段 JR 與巴士轉乘。'},
  shoppingDay,
  null
 ]
};

const variations={
 A:{
  label:'山湖海環狀路線',
  shortLabel:'自駕 5 天 · 約 666 km',
  carDays:5,
  intro:'一次欣賞丘陵、森林、湖泊、火山與海岸五種自然景觀，富良野連住 2 晚，含積丹半島與小樽住宿 1 晚。',
  short:'丘陵 · 森林 · 湖泊 · 火山 · 海岸',
  notice:'自駕 5 天共約 666 km（純行車約 12 小時半，不含繞行、用餐與休息）；6/15 富良野→洞爺湖約 255 km 為最長車程日。6/13 旭川取車、6/17 札幌還車需注意異地還車費，6/17 週四積丹多家海膽名店公休請先確認營業。',
  modeExplainer:'6/11–12 札幌搭 JR／地鐵；6/13 搭 JR 到旭川取車連開 5 天走環狀線（美瑛→富良野連住 2 晚→支笏湖→登別→洞爺湖→二世谷→小樽→積丹），6/17 札幌還車；6/18–19 搭地鐵與 JR。',
  routes:[
   ['6/13（76 km · 1h39m）','JR 札幌 → 旭川取車 → 美瑛・青池・白鬚瀑布 → 住富良野 HITOHANA'],
   ['6/14（約 40 km）','富田農場・起司／葡萄酒工房・精靈露台（續住 HITOHANA）'],
   ['6/15（約 255 km · 約 4h）','富良野 → 支笏湖 → 登別地獄谷 → 洞爺湖（住洞爺湖）'],
   ['6/16（121 km · 2h23m）','洞爺湖 → 羊蹄山・二世谷 → 小樽（住小樽）'],
   ['6/17（174 km · 3h27m）','小樽 → 積丹半島・神威岬 → 札幌還車（住札幌）']
  ],
  mapQuery:'神威岬 北海道'
 },
 B:{
  label:'減少自駕版（大眾運輸為主）',
  shortLabel:'自駕 3 天＋JR',
  carDays:3,
  intro:'旭川同站取還 3 天自駕專攻美瑛與富良野，富良野與洞爺湖各連住 2 晚，其餘由 JR 與巴士銜接。',
  short:'美瑛 · 富良野 2 晚 · 洞爺湖 2 晚 · 小樽一日',
  notice:'自駕縮減為 3 天（6/13 旭川取車 → 6/15 旭川還車，同站免異地還車費），不走積丹半島；6/12 小樽改一日遊、富良野與洞爺湖各連住 2 晚少換宿。建議核對 JR 北海道特急指定席或飯店接駁巴士。',
  modeExplainer:'6/11–12 札幌與小樽搭 JR；6/13–15 旭川同站租車 3 天遊美瑛、青池與富良野（住 HITOHANA 2 晚）；6/15 還車後搭 JR 經札幌至洞爺湖連住 2 晚；6/17–19 搭 JR 與地鐵。',
  routes:[
   ['6/12（JR 一日遊）','札幌 ↔ 小樽運河・堺町通（晚上回札幌購物）'],
   ['6/13–15（自駕 3 天）','JR 旭川取車 → 美瑛丘陵・青池・白鬚瀑布 → 富良野 HITOHANA 連住 2 晚（富田農場・精靈露台）→ 旭川還車'],
   ['6/15–17（JR＋巴士）','旭川 → 札幌轉特急北斗 → 洞爺湖連住 2 晚（有珠山・湖畔）→ 返回札幌']
  ],
  mapQuery:'洞爺湖温泉 北海道'
 }
};

const hotels=[
 {name:"THE GATE HOTEL 札幌 by HULIC",en:"THE GATE HOTEL SAPPORO by HULIC",area:"札幌站南口・北3條西3丁目",region:"selected",rating:"4 星級 · Booking 9.3",selected:true,stayBadge:"6/11–6/13（2 晚）· 已選定",description:"6/11–6/13 已選定札幌前段住宿（Booking 參考 2 晚 NT$22,896，6/10 前免費取消）。位於北3條西3丁目 1-44，緊鄰札幌站南口與地下步行空間，搭 JR 往旭川與散步去大通看 YOSAKOI 都超方便。",stayNote:"6/11–6/13 已選定（A・B 皆適用）",for:["A","B"],url:"https://www.gate-hotel.jp/sapporo/",bookingUrl:"https://www.booking.com/hotel/jp/the-gate-zha-huang-by-hulic.zh-tw.html",photo:"./assets/photos/gate-hotel-sapporo-exterior.webp",photoAlt:"./assets/photos/gate-hotel-sapporo-room.webp",photoSource:"https://www.gate-hotel.jp/sapporo/",photoAltSource:"https://www.booking.com/hotel/jp/the-gate-zha-huang-by-hulic.zh-tw.html",roomType:"豪華三人房（可使用貴賓廳・禁菸）｜3 張單人床",roomSizes:[{"area":34}],roomSizeSource:"https://www.booking.com/hotel/jp/the-gate-zha-huang-by-hulic.zh-tw.html",facilities:"住客專用大浴場、貴賓廳（Premium Lounge）、健身中心、免費 Wi‑Fi、咖啡機、電熱水壺、冰箱；早餐可於入住時加購；洗衣：館內無投幣洗衣公告，請於入住前確認送洗服務",ico:"⭐"},
 {name:"Winery Hotel and Condominium HITOHANA",en:"Winery Hotel and Condominium HITOHANA",area:"富良野・北之峰町 23-10",region:"selected",rating:"4 星級",selected:true,stayBadge:"6/13–6/15（2 晚）· 已選定",stayNote:"6/13–6/15 富良野已選定（A・B 皆適用）",description:"6/13–6/15 已選定富良野中段住宿（Booking 2 晚 TWD 15,940，房價未含稅與其他費用，已計入 15% Genius 折扣）。位於北之峰町，靠近富良野滑雪場與森林精靈露台，連住 2 晚不必每天搬行李。6/5 23:59（當地時間）前可免費取消；入住日前 7 天內取消收 50%，未入住收全額。電話 +81 167-23-8800。照片為富良野周邊示意，非飯店實景。",for:["A","B"],url:"https://www.google.com/maps/search/?api=1&query=Winery+Hotel+and+Condominium+HITOHANA+Furano",photo:"https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cb/Farm_Tomita_2.jpg/960px-Farm_Tomita_2.jpg",photoSource:"https://commons.wikimedia.org/wiki/File:Farm_Tomita_2.jpg",photoAlt:"https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8a/Shikisai-no-oka.jpg/960px-Shikisai-no-oka.jpg",photoAltSource:"https://commons.wikimedia.org/wiki/File:Shikisai-no-oka.jpg",roomType:"高級雙床房｜2 張單人床＋1 張沙發床（3 位成人）",roomSizes:[{"area":36}],roomSizeSource:"https://www.booking.com/",facilities:"免費 Wi‑Fi、空調、景觀、平面電視、加長床（>2 m）；早餐不含，可於入住時加購（TWD 657）；入住 15:00–22:00、退房 11:00 前；洗衣：訂單未列，請於入住前向飯店確認",ico:"🍷"},
 {name:"OMO5 Otaru by Hoshino Resorts",en:"OMO5 Otaru by Hoshino Resorts",area:"小樽・色內 1-6-31（小樽運河旁）",region:"selected",rating:"4 星級",selected:true,stayBadge:"6/16–6/17（1 晚）· 已選定",stayNote:"6/16–6/17 小樽已選定（方案 A）",description:"6/16–6/17 已選定方案 A 小樽住宿（Booking 1 晚 TWD 5,470，房價未含稅與其他費用，已計入 10% Genius 折扣）。位於小樽色內，步行可到小樽運河與堺町通。5/4 23:59（當地時間）前可免費取消；入住日前 42 天內取消收 50%，未入住收全額。電話 +81 50-3134-8096。照片為小樽運河示意，非飯店實景。",for:["A"],url:"https://www.google.com/maps/search/?api=1&query=OMO5+Otaru+by+Hoshino+Resorts",photo:"https://thumb.wikimedia.org/wikipedia/commons/thumb/6/69/Otaru_Canal_Center.jpg/960px-Otaru_Canal_Center.jpg",photoSource:"https://commons.wikimedia.org/wiki/File:Otaru_Canal_Center.jpg",photoAlt:"https://thumb.wikimedia.org/wikipedia/commons/thumb/6/69/Otaru_Canal_Center.jpg/960px-Otaru_Canal_Center.jpg",photoAltSource:"https://commons.wikimedia.org/wiki/File:Otaru_Canal_Center.jpg",roomType:"三人房｜3 張單人床（3 位成人）",roomSizes:[{"area":30}],roomSizeSource:"https://www.booking.com/",facilities:"免費 Wi‑Fi、房內衛浴、空調、平面電視；早餐不含，可於入住時加購（TWD 472）；入住 15:00–00:00、退房 11:00 前；停車與洗衣：訂單未列，請於入住前向飯店確認",ico:"⚓"},
 {name:"京王廣場飯店札幌",en:"Keio Plaza Hotel Sapporo",area:"札幌站西側",region:"station",rating:"4 星級以上",description:"全服務型飯店，鄰近札幌站西側與租車據點，適合作為 6/17–6/19 還車後或搭 JR 往機場的後段兩晚住宿。",for:["A","B"],url:"https://www.keioplaza-sapporo.co.jp/english/",photo:"https://www.keioplaza-sapporo.co.jp/post/list_1118_10.jpg",photoAlt:"https://www.keioplaza-sapporo.co.jp/hotels/room/images/standard_triple/ph01.jpg",photoSource:"https://www.keioplaza-sapporo.co.jp/event/detail_1118.html",photoAltSource:"https://www.keioplaza-sapporo.co.jp/hotels/room/standard_triple.html",roomType:"Standard Triple｜3 張單人床",roomSizes:[{"area":31.4}],roomSizeSource:"https://www.keioplaza-sapporo.co.jp/hotels/room/standard_triple.html",facilities:"房內 Wi‑Fi、電視、冰箱、電熱水壺、加濕空氣清淨機、保險箱；洗衣：提供付費送洗／熨燙服務",ico:"🏙️"},
 {name:"三井花園飯店札幌西",en:"Mitsui Garden Hotel Sapporo West",area:"札幌站",region:"station",rating:"4 星級左右",description:"頂樓轉角套房可供 3 人入住，館內有住客大浴場，適合 6/17–6/19 後段採買兼泡湯。",for:["A","B"],url:"https://www.gardenhotels.co.jp/sapporo-west/eng/",photo:"https://www.gardenhotels.co.jp/assets/images/sapporo-west/photogallery/exterior_day_2_.jpg",photoAlt:"https://www.gardenhotels.co.jp/assets/images/sapporo-west/home-2025/mv2.jpg",photoSource:"https://www.gardenhotels.co.jp/sapporo-west/eng/photogallery/",photoAltSource:"https://www.gardenhotels.co.jp/sapporo-west/eng/",photoFallback:"https://lifebank.tw/wp-content/uploads/2023/02/%E5%85%AD%E8%8A%B1%E4%BA%AD%E7%B8%BD%E5%BA%97-2.jpg",roomType:"Junior Suite Twin｜雙床，3 人入住加床",roomSizes:[{"area":60.7}],roomSizeSource:"https://www.gardenhotels.co.jp/brochure/eng/sapporo-west/sapporo-west.pdf#page=2",facilities:"浴室、廁所、洗面台分開；Wi‑Fi、冰箱；洗衣：2 樓投幣洗衣（洗脫／烘乾）；館內有住客大浴場",ico:"♨️"},
 {name:"札幌索拉利亞西鐵飯店",en:"Solaria Nishitetsu Hotel Sapporo",area:"札幌站",region:"station",rating:"4 星級左右",description:"兼顧舒適客房與大浴場，緊鄰札幌站與舊道廳，適合 6/17–6/19 購物與回程搭 JR。",for:["A","B"],url:"https://solaria-sapporo.nnr-h.com/",photo:"https://www.agoda.com/wp-content/uploads/2024/10/Exterior_View_of_Solaria_Nishitetsu_Hotel_Sapporo_1200x799.jpg",photoAlt:"https://storage.googleapis.com/studio-cms-assets/projects/rROnGyjdqA/s-2400x1600_v-frms_webp_9a46cbb9-85f4-4c79-8dd8-5b7250fd6184.jpg",photoSource:"https://www.agoda.com/ms-my/travel-guides/japan/sapporo/sapporos-finest-a-guide-to-the-top-recommended-hotels-for-your-stay/",photoAltSource:"https://solaria-sapporo.nnr-h.com/stay/deluxe-triple",roomType:"Deluxe Triple｜3 張單人床",roomSizes:[{"area":43}],roomSizeSource:"https://solaria-sapporo.nnr-h.com/stay/deluxe-triple",facilities:"浴室、廁所、洗面台分離；Wi‑Fi、電視、冰箱、電熱水壺；洗衣：付費外包送洗；館內大浴場",ico:"🛀"},
 {name:"札幌 Cross Hotel",en:"Cross Hotel Sapporo",area:"札幌站與大通之間",region:"station",rating:"4 星級左右",description:"札幌站與大通兩邊都好走，6/17–6/19 逛百貨、吃飯與回程搭 JR 都很方便。",for:["A","B"],url:"https://cross-sapporo.orixhotelsandresorts.com/",photo:"https://aw-d.tripcdn.com/images/1mc6z12000egl5hlr00B9.jpg",photoAlt:"https://cross-sapporo.orixhotelsandresorts.com/uploads/2023/06/9dcc6254a3c6e2bf65970cfbd829f26b-1.jpg",photoSource:"https://kr.trip.com/hotels/sapporo-hotel-detail-703370/cross-hotel-sapporo/review.html",photoAltSource:"https://cross-sapporo.orixhotelsandresorts.com/contents/cross-triple/",photoFallback:"https://aw-d.tripcdn.com/images/1mc6z12000egl5hlr00B9.jpg",roomType:"Cross Floor Triple｜3 張單人床",roomSizes:[{"label":"Luxury","area":28},{"label":"Grande","area":35}],roomSizeSource:"https://cross-sapporo.orixhotelsandresorts.com/contents/cross-triple/",facilities:"景觀浴缸、洗面台與廁所分離；Wi‑Fi、電視、睡衣、NU THERAPY 備品、咖啡與茶；洗衣：付費送洗／乾洗服務",ico:"🌆"},
 {name:"札幌大通 La’gent Stay",en:"La’gent Stay Sapporo Odori",area:"大通／狸小路",region:"odori",rating:"4 星級左右",description:"狸小路與餐廳密集，館內有天然溫泉大浴場，6/18 購物完直接提回飯店很輕鬆。",for:["A","B"],url:"https://lagent.jp/sapporo-odori/en/",photo:"https://storage.googleapis.com/hafh-prod-travel_story_stay_image/4pcwt866h43stf2eulu9t23ti0em",photoAlt:"https://lagent.jp/sapporo-odori/wp-content/uploads/sites/13/2025/08/FLT3_01.jpg",photoSource:"https://www.hafh.com/en/travel-stories/548",photoAltSource:"https://lagent.jp/sapporo-odori/room/",roomType:"Family & Leisure 3 為 3 張床；Quadruple Room B 為雙床＋加床或沙發床",roomSizes:[{"label":"Quadruple Room B","area":29},{"label":"Family & Leisure 3","area":40}],roomSizeSource:"https://lagent.jp/sapporo-odori/room/",facilities:"Wi‑Fi、電視、冰箱；Family & Leisure 3 有廚房和房內洗衣機；館內另有投幣洗衣、大浴場與便利商店",ico:"🍣"},
 {name:"東急 Stay 札幌大通",en:"Tokyu Stay Sapporo Odori",area:"大通／狸小路",region:"odori",rating:"3 星級以上",description:"每房備有洗脫烘洗衣機，跑完道央道南 4 晚後，6/17 回到札幌洗衣服打包最方便。",for:["A","B"],url:"https://www.tokyustay.co.jp/en/hotel/sapporo-odori/",photo:"https://dom.jtb.co.jp/yado/photo2/XL/1/1529159/15291594000000096.jpg",photoAlt:"https://www.tokyustay.co.jp/hotel/SPO/img/room/top_pic_roomtype06_01.jpg?20220603=",photoSource:"https://www.jtb.co.jp/kokunai-hotel/htl/1529159/",photoAltSource:"https://www.tokyustay.co.jp/hotel/SPO/room/",roomType:"Stay Premier｜3 人入住可加床",roomSizes:[{"area":49}],roomSizeSource:"https://www.tokyustay.co.jp/en/hotel/sapporo-odori/",facilities:"洗衣：每房洗衣乾衣機；小廚房、微波爐、Wi‑Fi、獨立浴室與廁所；適合後段整理行李",ico:"🧺"},
 {name:"札幌 RESOL Trinity 飯店",en:"Hotel Resol Trinity Sapporo",area:"大通公園",region:"odori",rating:"3 星級以上",description:"緊鄰大通公園與地下街，和洋室空間寬敞，14 樓景觀大浴場適合逛街後放鬆。",for:["A","B"],url:"https://en.www.resol-hotel.jp/trinity-sapporo/",photo:"https://www.resol-hotel.jp/assets/hotels/images/trinity-sapporo/top/mainvisual_pht_01_pc.jpg",photoAlt:"https://www.resol-hotel.jp/assets/hotels/images/trinity-sapporo/rooms/japanese_pht_pc.jpg",photoSource:"https://www.resol-hotel.jp/trinity-sapporo/",photoAltSource:"https://www.resol-hotel.jp/trinity-sapporo/rooms/",roomType:"和洋室（3 人入住）｜2 張床＋日式被褥",roomSizes:[{"area":46}],roomSizeSource:"https://www.resol-hotel.jp/trinity-sapporo/rooms/",facilities:"Wi‑Fi、迷你冰箱、空調、書桌；洗衣：14 樓投幣洗衣；14 樓景觀大浴場、餐廳",ico:"🌿"},
 {name:"札幌 Emion 飯店",en:"Hotel Emion Sapporo",area:"札幌站北口",region:"station",rating:"4 星級左右",description:"札幌站北口步行約 4 分鐘，客房有兩個洗面台，方便三人輪流梳洗與最後一日搭車。",for:["A","B"],url:"https://www.hotelemion-sapporo.jp/",photo:"https://www.st-t.co.jp/assets/image/emion_sapporo-appear.jpg",photoSource:"https://www.st-t.co.jp/plan/sapporo_base/",photoAlt:"https://www.hotelemion-sapporo.jp/assets/image/standard-fourth1.webp",photoAltSource:"https://www.hotelemion-sapporo.jp/rooms/standard-fourth/",roomType:"Standard Fourth（3 人入住）｜3 張標準床",roomSizes:[{"area":43}],roomSizeSource:"https://www.hotelemion-sapporo.jp/rooms/standard-fourth/",facilities:"獨立浴室及兩個洗面台；館內大浴場；洗衣：投幣洗衣",ico:"♨️"},
 {name:"札幌格蘭飯店",en:"Sapporo Grand Hotel",area:"札幌站與大通之間",region:"station",rating:"4 星級以上",description:"位於札幌站與大通之間，與地下步行空間直連，別館三人房配置三張標準床。",for:["A","B"],url:"https://grand1934.com/",photo:"https://grand1934.com/img/top/pc-hotel.jpg",photoSource:"https://grand1934.com/",photoAlt:"https://grand1934.com/img/room/standard/sty-standard-triple-room-ma.jpg",photoAltSource:"https://grand1934.com/accommodation/standard/standard-triple-room/",roomType:"別館 Standard Triple｜3 張單人床",roomSizes:[{"area":41}],roomSizeSource:"https://grand1934.com/accommodation/standard/standard-triple-room/",facilities:"Wi‑Fi、冰箱、加濕空氣清淨機；洗衣：付費送洗",ico:"🏙️"},
 {name:"札幌蒙特利 Edelhof 飯店",en:"Hotel Monterey Edelhof Sapporo",area:"札幌站南側",region:"station",rating:"4 星級左右",description:"本館 16–22 樓的轉角房有大片窗戶，從 JR 札幌站南口步行約 7 分鐘。",for:["A","B"],url:"https://www.hotelmonterey.co.jp/edelhof/",photo:"https://www.hotelmonterey.co.jp/img/hotelinfo/img_edl.jpg",photoSource:"https://www.hotelmonterey.co.jp/hotellist/sapporo.html",photoAlt:"https://www.hotelmonterey.co.jp/upload_file/monedl/stay/deluxe_corner_twin_triple_960x600.jpg",photoAltSource:"https://www.hotelmonterey.co.jp/edelhof/stay/room/29.html",roomType:"Deluxe Corner Twin（3 人入住）｜雙床＋加床",roomSizes:[{"area":40}],roomSizeSource:"https://www.hotelmonterey.co.jp/edelhof/stay/room/29.html",facilities:"智慧電視、Wi‑Fi、加濕空氣清淨機；洗衣：館內投幣洗衣",ico:"🌆"},
 {name:"札幌 STREAM 飯店",en:"SAPPORO STREAM HOTEL",area:"薄野站",region:"odori",rating:"4 星級左右",description:"位於 COCONO SUSUKINO 商場樓上，步行可到狸小路，6/18 逛街採買回房超近。",for:["A","B"],url:"https://www.tokyuhotels.co.jp/sapporostream/",photo:"https://prcdn.freetls.fastly.net/release_image/5113/2976/5113-2976-857d6c3f52cb5bd80c87202431a65e0d-1435x948.jpg?auto=webp&fit=bounds&format=jpeg&height=480&width=720",photoSource:"https://prtimes.jp/main/html/rd/p/000002976.000005113.html",photoAlt:"https://www.tokyuhotels.co.jp/sapporostream/room/room_Superior%2B_FamilyDXTW_a_images_06.jpg",photoAltSource:"https://www-new.tokyuhotels.co.jp/sapporostream/room/superior_plus_family-deluxe-twin/index.html",roomType:"Deluxe Family Twin（3 人入住）｜雙床＋加床",roomSizes:[{"area":37}],roomSizeSource:"https://www-new.tokyuhotels.co.jp/sapporostream/room/superior_plus_family-deluxe-twin/index.html",facilities:"浴室與廁所分開；洗衣：8 樓投幣洗衣；此房型可使用附桑拿的溫浴設施",ico:"🏙️"},
 {name:"VIA INN PRIME 札幌大通",en:"VIA INN PRIME Sapporo Odori",area:"大通／狸小路",region:"odori",rating:"3 星級左右",description:"大通站步行約 3 分鐘，緊鄰狸小路商店街，館內頂樓設有大浴場。",for:["A","B"],url:"https://www.viainn.com/sapporo-o/",photo:"https://s3-ap-northeast-1.amazonaws.com/l-ey-images/1541/154137/1023271_20240322163019722.jpg",photoSource:"https://yado.knt.co.jp/photo/S010979/",photoAlt:"https://s3-ap-northeast-1.amazonaws.com/l-ey-images/1541/154137/993906_20230711142652238.jpg",photoAltSource:"https://yado.knt.co.jp/photo/S010979/",roomType:"Family（3 人入住）｜可配置 3 張床",roomSizes:[{"area":31}],roomSizeSource:"https://www.viainn.com/sapporo-o/room/",facilities:"浴室、廁所、洗面台分開；頂樓大浴場；洗衣：投幣洗衣",ico:"♨️"}
];

const railEstimate={A:2600,B:5400};
function updateTransitLinks(){
 const sources=[
  ['JR 北海道：新千歲機場交通','https://www.jrhokkaido.co.jp/global/english/travel/airport.html'],
  ['JR 北海道：札幌－旭川・特急列車','https://www.jrhokkaido.co.jp/global/english/travel/furanobiei/course/3a.html'],
  ['北海道高速公路周遊券（HEP）','https://www.driveplaza.com/en/trip/drawari/hokkaido_expass/']
 ];
 if(state.plan==='B'){
  sources.push(['JR 北海道：洞爺・登別特急列車','https://www.jrhokkaido.co.jp/global/english/travel/']);
 }else{
  sources.push(['日本自駕駕照譯本規定（JAF）','https://english.jaf.or.jp/driving-in-japan/drive-in-japan/switch-to-japanese-license']);
 }
 $('#transitNote').textContent=state.plan==='A'
  ?'方案 A 為 6/13 旭川取車、6/17 札幌還車（5 天自駕 約 666 km），請事先確認異地還車費與 HEP 高速公路周遊券。'
  :'方案 B 為 6/13–15 旭川同站租車 3 天（免異地還車費），其餘搭 JR 特急與道南巴士，請提前確認洞爺特急班次與飯店接駁車。';
 $('#transitResources').innerHTML=sources.map(([label,url])=>
  `<a href="${url}" target="_blank" rel="noopener noreferrer">${label} ↗</a>`).join('');
}
function adjustRailEstimate(){let el=document.getElementById('rail'); if(!el || el.dataset.manuallyEdited==='yes')return;el.value=railEstimate[state.plan];}

const state={plan:'A',car:5,day:0,filter:'all',flight:'late',flightTime:''};
const FLIGHT_STORE='sapporo2027_flight_v1';
const FLIGHT_TIME_STORE='sapporo2027_flight_time';

function readTripUrl(){
 const params=new URLSearchParams(location.search);
 const plan=params.get('plan');
 const day=params.get('day');
 const flight=params.get('flight');
 state.plan=plan==='B'||plan==='C'?'B':'A';
 state.car=variations[state.plan].carDays;
 state.day=/^[1-9]$/.test(day)?Number(day)-1:0;
 const linkedTime=params.get('flightTime');
 const legacyLink=!params.has('flight') && ['A','B','C'].includes(plan) && /^[1-9]$/.test(day);
 let preset=flight;
 let time=linkedTime;
 if(!validFlightTime(linkedTime) && !Object.hasOwn(FLIGHT_OPTIONS,flight) && !legacyLink){
  try{
   preset=localStorage.getItem(FLIGHT_STORE);
   time=localStorage.getItem(FLIGHT_TIME_STORE);
  }catch(_){}
 }
 state.flightTime=validFlightTime(time)?time:'';
 state.flight=state.flightTime?flightPreset(state.flightTime):Object.hasOwn(FLIGHT_OPTIONS,preset)?preset:'late';
 const today=tripDayIndex();
 if(today>=0&&!/^[1-9]$/.test(day))state.day=today;
}
function fitCarToPlan(){state.car=variations[state.plan].carDays;}
// Index of today's trip day in Japan time (UTC+9), or -1 outside the trip.
// ?today=2027-06-15 overrides the date for previewing.
function tripDayIndex(){
 const override=new URLSearchParams(location.search).get('today');
 const now=/^\d{4}-\d{2}-\d{2}$/.test(override||'')?new Date(override+'T12:00:00+09:00'):new Date(Date.now());
 const ymd=new Date(now.getTime()+9*3600000).toISOString().slice(0,10);
 const i=Math.round((Date.parse(ymd)-Date.parse('2027-06-11'))/86400000);
 return i>=0&&i<9?i:-1;
}
function setFlight(preset,time=''){
 state.flightTime=validFlightTime(time)?time:'';
 state.flight=state.flightTime?flightPreset(state.flightTime):preset;
 try{
  localStorage.setItem(FLIGHT_STORE,state.flight);
  localStorage.setItem(FLIGHT_TIME_STORE,state.flightTime);
 }catch(_){}
 syncTripUrl();
 renderDays();
}

function setTripParams(url){
 url.searchParams.set('plan',state.plan);
 url.searchParams.set('car',String(state.car));
 url.searchParams.set('day',String(state.day+1));
 url.searchParams.set('flight',state.flight);
 if(state.flightTime)url.searchParams.set('flightTime',state.flightTime);
 else url.searchParams.delete('flightTime');
 return url;
}

function syncTripUrl(){
 if(location.protocol==='http:'||location.protocol==='https:'){
  history.replaceState(history.state,'',setTripParams(new URL(location.href)));
 }
}

function tripShareUrl(){
 const localPreview=location.protocol==='file:'||['localhost','127.0.0.1','[::1]'].includes(location.hostname);
 const url=setTripParams(new URL(localPreview?'https://l49527.github.io/sapporo-travel-map/':location.href));
 url.hash='days';
 return url.href;
}

async function shareDay(){
 const field=$('#shareDayUrl');
 const status=$('#shareDayStatus');
 const url=tripShareUrl();
 try{
  await navigator.clipboard.writeText(url);
  field.hidden=true;
  status.textContent='已複製行程連結';
 }catch(_){
  field.value=url;
  field.hidden=false;
  field.focus();
  field.select();
  status.textContent='請複製下方連結';
 }
}

const BUDGET_STORE='sapporo2027_budget_v5';
const BUDGET_FIELDS=['people','flight','roomBooked','roomBooked2','roomBooked3','room','roomMode','roomSecond','roomTriple','food','rail','car','activity','other'];
function saveBudget(){try{const data={};for(const id of BUDGET_FIELDS)data[id]=$('#'+id)?.value??'';data.railEdited=$('#rail')?.dataset.manuallyEdited==='yes';localStorage.setItem(BUDGET_STORE,JSON.stringify(data));}catch(_){}}
function restoreBudget(){
 let raw;
 try{raw=localStorage.getItem(BUDGET_STORE);}catch(_){return;}
 if(!raw)return;
 let data;
 try{data=JSON.parse(raw);}catch(_){return;}
 if(!data||typeof data!=='object')return;
 for(const id of BUDGET_FIELDS){
  const field=$('#'+id);
  if(id==='people'&&!isValidPeople(Number(data[id])))continue;
  if(field&&data[id]!=null&&data[id]!=='')field.value=String(data[id]).slice(0,12);
 }
 $('#roomMode').value=data.roomMode==='two'?'two':'triple';
 if(data.railEdited)$('#rail').dataset.manuallyEdited='yes';
}
const hotelPhotoTimers=[];
const $=s=>document.querySelector(s),$$=s=>Array.from(document.querySelectorAll(s));
const clean=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const money=n=>'NT$'+Math.round(n).toLocaleString('en-US');
const DAY_FALLBACK_PHOTO='./assets/photos/sapporo-odori-backup.webp';
const DAY_PHOTO_LABELS={
 city:'札幌大通公園與電視塔',
 otaru:'小樽運河',
 bluepond:'美瑛白金青池',
 flowers:'美瑛四季彩之丘',
 farm:'富良野富田農場',
 sapporoLilac:'札幌大通公園初夏綠意',
 festival:'2026 年札幌 YOSAKOI 索朗祭',
 shrine:'北海道神宮',
 noboribetsu:'登別地獄谷',
 shikotsu:'支笏湖',
 shakotan:'積丹神威岬',
 jozankei:'定山溪溫泉與豐平川'
};
function getDay(i){
 if(i===8)return departureDay(state.flight,state.flightTime);
 return PLAN_DAYS[state.plan][i];
}
function renderPlanInsights(){
 const stayHost=$('#stayTimeline');
 if(stayHost){
  const items=STAY_SCHEDULES[state.plan];
  stayHost.innerHTML=items.map(s=>`<div class="stay-pill${s.selected?' is-booked':''}"><div class="stay-pill-top"><b>${clean(s.city)}</b><span>${clean(s.nights)}</span></div><div class="stay-pill-dates">${clean(s.dates)}</div><div class="stay-pill-hotel">${s.selected?'<em class="booked-badge">已選定</em> ':''}${clean(s.hotel)}</div><p>${clean(s.tip)}</p></div>`).join('');
 }
}
function renderControls(){
 for(const el of $$('[data-plan]')){
  const selected=el.dataset.plan===state.plan;
  el.classList.toggle('active',selected);
  el.setAttribute('aria-pressed',String(selected));
 }
 const plan=variations[state.plan];
 $('#planNotice').textContent=plan.notice;
 $('#modeExplainer').textContent=plan.modeExplainer;
 renderPlanInsights();
 updateTransitLinks();
 adjustRailEstimate();
 renderMap();
 renderDays();
 renderHotels();
 renderBudget();
}
function renderMap(){
 const v=variations[state.plan];
 $('#mapTitle').textContent='PLAN '+state.plan+'｜'+v.label;
 $('#mapDesc').textContent=v.intro;
 $('#mapLines').innerHTML=v.routes.map(([head,desc])=>`<div class="map-route"><strong>${clean(head)}</strong><p>${clean(desc)}</p></div>`).join('');
 $('#mapLink').href='https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(v.mapQuery);
 const map={
  sapporo:[324,274,'札幌'],
  asahikawa:[540,108,'旭川'],
  biei:[536,162,'美瑛・青池'],
  furano:[516,214,'富良野'],
  shikotsu:[342,334,'支笏湖'],
  noboribetsu:[284,386,'登別'],
  toyako:[220,378,'洞爺湖'],
  niseko:[196,314,'羊蹄山・二世谷'],
  otaru:[256,252,'小樽'],
  shakotan:[144,218,'神威岬']
 };
 const names=state.plan==='A'
  ?['sapporo','asahikawa','biei','furano','shikotsu','noboribetsu','toyako','niseko','otaru','shakotan']
  :['sapporo','otaru','asahikawa','biei','furano','toyako'];
 $('#mapPoints').innerHTML=names.map(n=>{
  const [x,y,t]=map[n];
  const isMain=n==='sapporo';
  const lx=n==='shakotan'||n==='toyako'||n==='niseko'?x-14:x+13;
  const anchor=n==='shakotan'||n==='toyako'||n==='niseko'?'end':'start';
  return `<g><circle cx="${x}" cy="${y}" r="${isMain?11:7.5}" fill="${isMain?'#d97249':'#176b88'}" stroke="#fff" stroke-width="3"/><text x="${lx}" y="${y-8}" text-anchor="${anchor}" font-family="sans-serif" font-size="13" font-weight="700" fill="#213b4a" paint-order="stroke" stroke="#e7efee" stroke-width="4">${t}</text></g>`;
 }).join('');
 const path=state.plan==='A'
  ?[map.sapporo,map.asahikawa,map.biei,map.furano,map.shikotsu,map.noboribetsu,map.toyako,map.niseko,map.otaru,map.shakotan,map.sapporo]
  :[map.otaru,map.sapporo,map.asahikawa,map.biei,map.furano,map.asahikawa,map.sapporo,map.toyako,map.sapporo];
 $('#mapRoutes').setAttribute('stroke-dasharray',state.plan==='B'?'8 10':'none');
 $('#mapRoutes').setAttribute('d','M'+path.map(([x,y])=>x+' '+y).join(' L'));
 window.dispatchEvent(new CustomEvent('hokkaido:routechange',{detail:{plan:state.plan,car:state.car}}));
}
function selectDay(day){
 state.day=day;
 syncTripUrl();
 renderDays();
}
function renderDays(){
 $('#shareDayUrl').hidden=true;
 $('#shareDayStatus').textContent='';
 $('#dayNav').innerHTML=dates.map((dt,i)=>{
  const d=getDay(i);
  const stayShort=(d.stay||'').split('｜')[0];
  return `<button class="day-nav ${i===state.day?'active':''}" type="button" data-day="${i}" ${i===state.day?'aria-current="date"':''}><span class="n">${String(i+1).padStart(2,'0')}</span><span><span class="day-nav-date">${clean(dt)}${stayShort&&stayShort!=='—（返台）'?' · 住'+clean(stayShort):''}</span><small>${clean(d.title)}</small></span></button>`;
 }).join('');
 for(const button of $$('[data-day]')){
  button.onclick=()=>{
   selectDay(Number(button.dataset.day));
   if(innerWidth<760)$('#days').scrollIntoView({behavior:'smooth'});
  };
 }
 const day=getDay(state.day);
 $('#dayDate').textContent='DAY '+String(state.day+1).padStart(2,'0')+' / 2027.06.'+(11+state.day);
 $('#dayTransport').textContent=day.transport+(day.drive?' · '+day.drive:'');
 const stayEl=$('#dayStay');
 if(stayEl){
  stayEl.textContent='住宿｜'+(day.stay||'—');
  stayEl.hidden=!day.stay;
 }
 $('#dayTitle').textContent=day.title;
 $('#dayDesc').textContent=day.desc;
 renderDayPhoto(day.image);
 $('#dayTimeline').innerHTML=day.stops.map(([time,title,detail])=>
  `<div class="time-step"><time>${clean(time)}</time><div><strong>${clean(title)}</strong><p>${clean(detail)}</p></div></div>`).join('');
 $('#dayNotice').textContent='注意事項｜'+day.note;
 $('#prevDay').disabled=state.day===0;
 $('#nextDay').disabled=state.day===dates.length-1;
 renderFlightSwitch();
 window.dispatchEvent(new CustomEvent('hokkaido:daychange',{detail:{day:state.day,plan:state.plan,car:state.car}}));
}
function renderDayPhoto(key){
 const image=$('#dayImage');
 const caption=$('#dayImageCaption');
 const src=key==='city'?'./assets/photos/sapporo-odori-cover.webp':PHOTOS[key];
 if(image.getAttribute('src')===src)return;
 caption.hidden=true;
 image.hidden=false;
 image.alt=(DAY_PHOTO_LABELS[key]||'當日景點')+'實景';
 image.src=src;
}
function renderFlightSwitch(){
 $('#flightSwitch').hidden=state.day!==8;
 for(const button of $$('[data-flight]')){
  const selected=button.dataset.flight===state.flight;
  button.classList.toggle('active',selected);
  button.setAttribute('aria-pressed',String(selected));
 }
 $('#flightTime').value=state.flightTime;
 $('#clearFlightTime').hidden=!state.flightTime;
}
function initFlightSwitch(){
 $('#flightPresets').innerHTML=Object.entries(FLIGHT_OPTIONS).map(([value,option])=>
  `<button type="button" data-flight="${value}" aria-pressed="false">${option.label}</button>`).join('');
 for(const button of $$('[data-flight]'))button.onclick=()=>setFlight(button.dataset.flight);
 $('#flightTime').addEventListener('change',event=>setFlight(state.flight,event.target.value));
 $('#clearFlightTime').onclick=()=>{
  setFlight(state.flight);
  $('#flightTime').focus();
 };
}
function goToday(){
 const i=tripDayIndex();
 if(i<0)return;
 selectDay(i);
 $('#days').scrollIntoView({behavior:'smooth',block:'start'});
}
function renderHighlights(){const x=[['札幌・YOSAKOI 索朗祭','CITY & FESTIVAL','6/11–12 連住 THE GATE HOTEL 札幌，步行直達大通公園參與初夏最熱血祭典。','festival','大通公園 札幌'],['美瑛・青池與富良野花田','HILLS & FLOWERS','6/13–14 旭川取車走美瑛丘陵、白金青池、白鬚瀑布與富田農場、精靈露台。','bluepond','白金青池'],['支笏湖・登別與洞爺湖','LAKES & ONSEN','串聯支笏湖清澈湖水、登別地獄谷火山景觀與洞爺湖溫泉湖上煙火。','shikotsu','洞爺湖温泉'],['小樽運河・積丹神威岬','COAST & HARBOR','方案 A 住小樽一晚並探訪積丹藍神威岬；方案 B 則安排 6/12 小樽輕鬆一日遊。','shakotan','神威岬 北海道']];$('#highlightGrid').innerHTML=x.map(a=>`<article class="highlight-card"><img loading="lazy" src="${PHOTOS[a[3]]}" alt="${a[0]}"><div><div class="k">${a[1]}</div><h3>${a[0]}</h3><p>${a[2]}</p><a href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(a[4])}" target="_blank" rel="noopener noreferrer">查看目的地 ↗</a></div></article>`).join('')}
function renderRoomSizes(hotel){
 const sizes=hotel.roomSizes.map(({label,area})=>`<li>${label?`<span>${clean(label)}</span> `:''}<strong>${area} m²</strong> <span class="room-ping">（約 ${(area*0.3025).toFixed(1)} 坪）</span></li>`).join('');
 return `<div class="room-size">
   <div class="room-size-head"><b>客房面積</b><a href="${clean(hotel.roomSizeSource)}" target="_blank" rel="noopener noreferrer">官方規格 ↗</a></div>
   <ul>${sizes}</ul>
 </div>`;
}
function renderHotels(){
 $('[data-filter="all"]').textContent=`全部 ${hotels.length} 間`;
 hotelPhotoTimers.splice(0).forEach(clearInterval);if(typeof window!=='undefined'&&window.__hotelIos){window.__hotelIos.splice(0).forEach(o=>{try{o.disconnect()}catch(_){}});}
 const arr=hotels.filter(h=>{
  if(state.filter==='all')return true;
  if(state.filter==='selected')return !!h.selected;
  if(state.filter==='station'||state.filter==='odori')return h.region===state.filter;
  return h.for.includes(state.filter);
 });
 $('#hotelGrid').innerHTML=arr.map(h=>{
  const slides=[h.photo,h.photoAlt].filter((src,i,a)=>src&&a.indexOf(src)===i);
  const bookingLink=h.bookingUrl?`<a href="${clean(h.bookingUrl)}" target="_blank" rel="noopener noreferrer">Booking ↗</a>`:'';
  const badge=h.stayBadge?`<span class="hotel-booked-chip">${clean(h.stayBadge)}</span>`:'';
  return `<article class="hotel${h.selected?' is-selected-hotel':''}"><figure class="hotel-photo${slides.length>1?' is-rotating':''}" data-slides="${clean(JSON.stringify(slides))}"><img loading="lazy" src="${clean(slides[0])}" data-fallback="${clean(h.photoFallback||'')}" alt="${clean(h.name)}外觀與客房照片"><figcaption><a href="${clean(h.photoSource)}" target="_blank" rel="noopener noreferrer">外觀來源 ↗</a>${h.photoAltSource?`<a href="${clean(h.photoAltSource)}" target="_blank" rel="noopener noreferrer">客房照片來源 ↗</a>`:''}</figcaption></figure><div class="area">${clean(h.area)} · ${clean(h.rating)} ${badge}</div><h3>${clean(h.name)}</h3><div class="en">${clean(h.en)}</div><div class="room-type"><b>3 人入住房型</b>　${clean(h.roomType||'請依訂房頁確認')}</div>${renderRoomSizes(h)}<div class="facilities"><b>設施</b>　${clean(h.facilities||'請依飯店公告確認')}</div><p>${clean(h.description)}</p><footer><span>${h.selected?clean(h.stayNote||'已選定'):'6/17–6/19 札幌後段候選'}</span><div class="hotel-footer-links">${bookingLink}<a href="${h.url}" target="_blank" rel="noopener noreferrer">飯店官網 ↗</a></div></footer></article>`;
 }).join('');
 $$('.hotel-photo img').forEach(img=>img.addEventListener('error',()=>{const fallback=img.dataset.fallback;if(fallback&&img.src!==fallback){img.src=fallback;return}img.closest('.hotel-photo')?.classList.add('photo-missing')}));
 $$('.hotel-photo.is-rotating').forEach(figure=>{const img=figure.querySelector('img'),slides=JSON.parse(figure.dataset.slides||'[]');if(slides.length<2)return;const reduced=(typeof matchMedia==='function'&&matchMedia('(prefers-reduced-motion: reduce)').matches)||(typeof window!=='undefined'&&window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches);if(reduced)return;let index=0,visible=false;const tick=()=>{if(document.hidden||!visible)return;index=(index+1)%slides.length;img.classList.add('is-fading');window.setTimeout(()=>{img.src=slides[index];img.classList.remove('is-fading')},240)};const timer=setInterval(tick,8000);hotelPhotoTimers.push(timer);if('IntersectionObserver' in window){const io=new IntersectionObserver(entries=>{visible=entries[0].isIntersecting},{threshold:0.1});io.observe(figure);if(typeof window!=='undefined'){if(!window.__hotelIos)window.__hotelIos=[];window.__hotelIos.push(io);}}else{visible=true;}});
 $$('[data-filter]').forEach(button=>{
  const selected=button.dataset.filter===state.filter;
  button.classList.toggle('active',selected);
  button.setAttribute('aria-pressed',String(selected));
 });
}
function value(id){return Math.max(0,Number($('#'+id).value)||0)}

function updateRoomFields(threePeople){
 for(const id of ['roomBookedField','roomBooked2Field','roomBooked3Field','roomModeField','roomSecondField','roomTripleField','roomComparison']){
  $('#'+id).hidden=!threePeople;
 }
 $('#roomLabel').textContent=threePeople?'其餘 3 晚｜兩間房第 1 間每晚 NT$':'雙人房每晚 NT$';
}
function lodgingCost(people){
 const firstRoom=value('room');
 if(people!==3)return Math.ceil(people/2)*8*firstRoom;

 const booked=value('roomBooked')+value('roomBooked2')+value('roomBooked3');
 const secondRoom=$('#roomSecond').value===''?firstRoom:value('roomSecond');
 const twoRooms=booked+3*(firstRoom+secondRoom);
 const triple=$('#roomTriple').value===''?null:booked+3*value('roomTriple');
 $('#roomComparison').textContent='八晚住宿總計（含已訂 5 晚 '+money(booked)+'）｜一間三人房 '+(triple===null?'待輸入房價':money(triple))+'｜兩間房 '+money(twoRooms);
 return $('#roomMode').value==='triple'?triple:twoRooms;
}

function isValidPeople(people){return Number.isInteger(people)&&people>=1&&people<=15;}
function renderBudget(){
 const peopleField=$('#people');
 const people=peopleField.valueAsNumber;
 const valid=isValidPeople(people);
 peopleField.setAttribute('aria-invalid',String(!valid));
 $('#peopleError').hidden=valid;
 updateRoomFields(people===3);
 const planInfo=variations[state.plan];
 $('#budgetLabel').textContent='PLAN '+state.plan+' / '+planInfo.label+' · '+planInfo.shortLabel;
 if(!valid){
  $('#perCost').textContent='—';
  $('#allCost').textContent='請輸入 1～15 的整數後試算。';
  $('#budgetParts').replaceChildren();
  return;
 }
 const flight=value('flight'), food=value('food')*9, rail=value('rail');
 const rental=value('car')*state.car, activity=value('activity'), other=value('other');
 const lodging=lodgingCost(people);
 const bookedGate=people===3?value('roomBooked'):0;
 const bookedFurano=people===3?value('roomBooked2'):0;
 const bookedOtaru=people===3?value('roomBooked3'):0;
 const booked=bookedGate+bookedFurano+bookedOtaru;
 const remainingLodging=lodging===null?null:Math.max(0,lodging-booked);
 const total=people*(flight+food+rail+activity+other)+(lodging??0)+rental;
 const lodgingPerPerson=lodging===null?null:lodging/people;

 $('#perCost').textContent=lodging===null?'—':money(total/people);
 $('#allCost').textContent=lodging===null?'輸入三人房每晚房價後顯示全團預算':`${people} 人全團總預算　${money(total)}`;
 const parts=people===3
  ?[
   ['機票',flight],
   ['已訂飯店（Gate Hotel 2 晚分攤）',bookedGate/people],
   ['已訂飯店（富良野 HITOHANA 2 晚分攤）',bookedFurano/people],
   ['已訂飯店（小樽 OMO5 1 晚分攤）',bookedOtaru/people],
   ['其餘 3 晚住宿分攤',remainingLodging===null?null:remainingLodging/people],
   ['八晚住宿分攤小計',lodgingPerPerson],
   ['9 天餐飲',food],
   ['JR／巴士／地鐵',rail],
   [`租車分攤（${state.car} 天）`,rental/people],
   ['景點與溫泉體驗',activity],
   ['其他預備費',other]
  ]
  :[['機票',flight],['八晚住宿分攤',lodgingPerPerson],['9 天餐飲',food],['JR／巴士／地鐵',rail],[`租車分攤（${state.car} 天）`,rental/people],['景點與溫泉體驗',activity],['其他預備費',other]];
 $('#budgetParts').innerHTML=parts.map(([label,amount])=>`<div><span>${label}</span><b>${amount===null?'待輸入房價':money(amount)}</b></div>`).join('');
 saveBudget();
}
function copyDay(){let d=getDay(state.day),t=`2027/6/${11+state.day} ${d.title}\n交通：${d.transport}${d.drive?'（'+d.drive+'）':''}\n住宿：${d.stay||'—'}\n`+d.stops.map(a=>a.join('｜')).join('\n')+'\n注意：'+d.note;const cb=()=>{let btn=$('#copyDay');btn.textContent='已複製 ✓';setTimeout(()=>btn.textContent='複製當日行程　⧉',1500)};if(navigator.clipboard?.writeText){navigator.clipboard.writeText(t).then(cb).catch(()=>fallback(t,cb))}else fallback(t,cb)}function fallback(t,cb){let inp=document.createElement('textarea');document.body.appendChild(inp);inp.value=t;inp.select();document.execCommand('copy');inp.remove();cb()}
function exportJson(){const ds=dates.map((date,i)=>({day:i+1,date,...getDay(i)}));let content=JSON.stringify({destination:'札幌・北海道',dates:'2027/06/11 - 2027/06/19',plan:state.plan,planName:variations[state.plan].label,carRentalDays:state.car,stays:STAY_SCHEDULES[state.plan],days:ds,hotels,notice:'規劃參考，非即時房價、班次或活動預約資訊'},null,2);let url=URL.createObjectURL(new Blob([content],{type:'application/json;charset=utf-8'}));let a=document.createElement('a');a.href=url;a.download='Sapporo-2027-9D8N-'+state.plan+'-'+state.car+'day.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),5000)}
function init(){
 readTripUrl();
 for(const [id,photo] of [['tourA','shakotan'],['tourB','bluepond'],['storyImg','shikotsu']]){
  const el=$('#'+id);
  if(el)el.src=PHOTOS[photo];
 }
 for(const button of $$('[data-plan]')){
  button.onclick=()=>{
   state.plan=button.dataset.plan;
   fitCarToPlan();
   syncTripUrl();
   renderControls();
  };
 }
 for(const button of $$('[data-filter]')){
  button.onclick=()=>{
   state.filter=button.dataset.filter;
   renderHotels();
  };
 }

 restoreBudget();
 for(const input of $$('#budget input')){
  input.addEventListener('input',()=>{
   if(input.id==='rail')input.dataset.manuallyEdited='yes';
   renderBudget();
  });
 }
 $('#roomMode').addEventListener('change',renderBudget);
 $('#prevDay').onclick=()=>{if(state.day>0)selectDay(state.day-1)};
 $('#nextDay').onclick=()=>{if(state.day<dates.length-1)selectDay(state.day+1)};
 $('#copyDay').onclick=copyDay;
 $('#shareDay').onclick=shareDay;
 $('#downloadJson').onclick=exportJson;
 initFlightSwitch();
 $('#menuBtn').onclick=()=>{
  const nav=$('#mainLinks');
  nav.classList.toggle('open');
  $('#menuBtn').setAttribute('aria-expanded',String(nav.classList.contains('open')));
 };
 for(const link of $$('#mainLinks a')){
  link.addEventListener('click',()=>{
   $('#mainLinks').classList.remove('open');
   $('#menuBtn').setAttribute('aria-expanded','false');
  });
 }
 // Phones: fold the long hotel list behind a summary button.
 const hotelFold=$('#hotelFold');
 if(hotelFold&&typeof matchMedia==='function'&&matchMedia('(max-width: 768px)').matches)hotelFold.open=false;
 const todayBtn=$('#todayBtn');
 if(todayBtn&&tripDayIndex()>=0){
  todayBtn.hidden=false;
  todayBtn.textContent='今天 Day '+(tripDayIndex()+1);
  todayBtn.onclick=goToday;
 }
 renderHighlights();
 renderControls();
}
document.addEventListener('DOMContentLoaded',()=>{
 const image=$('#dayImage');
 const caption=$('#dayImageCaption');
 image.addEventListener('error',()=>{
  caption.hidden=false;
  if(image.getAttribute('src')===DAY_FALLBACK_PHOTO){
   image.hidden=true;
   caption.textContent='景點照片暫時無法載入。';
   return;
  }
  caption.textContent='景點照片暫時無法載入，目前顯示札幌大通公園備援照片。';
  image.alt='札幌大通公園與電視塔實景';
  image.src=DAY_FALLBACK_PHOTO;
 });
 init();
});
