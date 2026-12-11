'use strict';
const PHOTOS={"bluepond":"https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d4/Biei_Blue-pond.jpg/960px-Biei_Blue-pond.jpg","otaru":"https://thumb.wikimedia.org/wikipedia/commons/thumb/6/69/Otaru_Canal_Center.jpg/960px-Otaru_Canal_Center.jpg","flowers":"https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8a/Shikisai-no-oka.jpg/960px-Shikisai-no-oka.jpg","sapporoLilac":"https://thumb.wikimedia.org/wikipedia/commons/thumb/4/40/Odori_park_at_Sapporo_TV_tower.jpg/960px-Odori_park_at_Sapporo_TV_tower.jpg","farm":"https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cb/Farm_Tomita_2.jpg/960px-Farm_Tomita_2.jpg","shakotan":"https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5b/Cape_Kamui_HDR1.jpg/960px-Cape_Kamui_HDR1.jpg","noboribetsu":"https://thumb.wikimedia.org/wikipedia/commons/thumb/5/52/Jigokudani_%28Hell_Valley%29%2C_Noboribetsu_Onsen%2C_Hokkaido%2C_April_2023_05.jpg/960px-Jigokudani_%28Hell_Valley%29%2C_Noboribetsu_Onsen%2C_Hokkaido%2C_April_2023_05.jpg","jozankei":"https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d9/Jozankei_Onsen_02.jpg/960px-Jozankei_Onsen_02.jpg","hero":"https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5e/Sapporo_TV_Tower_at_Odori_Park_01.jpg/1280px-Sapporo_TV_Tower_at_Odori_Park_01.jpg",
 shikotsu:"https://thumb.wikimedia.org/wikipedia/commons/thumb/0/09/Lake_Shikotsu%2C_Hokkaido%3B_August_2021_%2801%29.jpg/960px-Lake_Shikotsu%2C_Hokkaido%3B_August_2021_%2801%29.jpg",
 festival:"https://thumb.wikimedia.org/wikipedia/commons/thumb/3/30/Yosakoi_Soran_Festival_2026%2C_Sapporo%3B_June_2026_%2813%29.jpg/960px-Yosakoi_Soran_Festival_2026%2C_Sapporo%3B_June_2026_%2813%29.jpg",
 shrine:"https://thumb.wikimedia.org/wikipedia/commons/thumb/9/98/%E5%8C%97%E6%B5%B7%E9%81%93%E7%A5%9E%E5%AE%AE_Hokkaido_Shrine_-_panoramio.jpg/960px-%E5%8C%97%E6%B5%B7%E9%81%93%E7%A5%9E%E5%AE%AE_Hokkaido_Shrine_-_panoramio.jpg"
};
const dates=['6/11 五','6/12 六','6/13 日','6/14 一','6/15 二','6/16 三','6/17 四','6/18 五','6/19 六'];
const baseDays=[
 {title:'抵達札幌・薄野美食',desc:'從機場到城市，把第一天留給舒適的節奏。',image:'city',transport:'JR＋地鐵',geo:'札幌車站',stops:[['13:00–15:00','抵達新千歲機場','入境、領取行李；時段依實際航班調整'],['15:00–16:00','JR 快速列車到札幌','最快約 33 分鐘，依車種而異'],['16:00–17:30','飯店入住及休息','推薦連住札幌車站或大通周邊'],['18:00–21:00','薄野晚餐、狸小路散步','味噌拉麵、成吉思汗烤肉或海鮮；湯咖哩留到隔天午餐']],note:'第一天不安排郊外景點，避免航班或入境時間延誤。6/11 週五晚上薄野熱門餐廳建議先訂位。'},
 {title:'札幌市區・YOSAKOI 週六預熱',desc:'走訪札幌綠意與紅磚啤酒廠，下午回大通感受 YOSAKOI 週六熱潮。',image:'sapporoLilac',transport:'地鐵＋步行',geo:'札幌啤酒博物館 札幌',stops:[['09:00–11:00','北海道大學・銀杏並木散步','初夏校園綠蔭與歷史建築，節奏輕鬆'],['11:30–13:00','札幌站或大通周邊午餐','可選海鮮丼、拉麵或提前避開祭典尖峰'],['13:30–16:00','札幌啤酒博物館或莫埃來沼公園','依體力二選一；啤酒博物館搭公車最方便，莫埃來沼適合晴天散步'],['16:30–20:30','大通公園 YOSAKOI 週六演出與晚餐','提前感受週末祭典氣氛；週六薄野熱門餐廳建議先訂位']],note:'6/12 為 YOSAKOI 索朗祭週六場，大通與薄野晚間人潮多。若想留體力給隔天最終日，下午可輕鬆在咖啡館或地下街休息。'},
 {title:'YOSAKOI 索朗祭',desc:'全日本最有活力的街頭舞蹈之一，在初夏札幌熱鬧上演。',image:'festival',transport:'步行＋地鐵',geo:'大通公園 札幌',stops:[['09:00–11:00','札幌鐘樓、北海道廳舊本廳舍','沿札幌市區慢慢散步'],['11:00–12:30','午餐：湯咖哩','提前避開祭典熱門用餐時段'],['13:00–18:00','大通公園 YOSAKOI 演出','2027/6/13 為最後一天；場次及地點待公告'],['18:00–21:00','祭典延伸、晚餐與薄野','預留彈性，視演出時刻調整']],note:'2027 年節日日期已公布；實際舞台及遊行時刻需臨行確認。雨天備案：演出多半照常，可改看室內會場，或去札幌站地下街與大通地下街。'},
 {title:'小樽・余市海岸小旅行',desc:'運河、海鮮、音樂盒與余市蒸餾所，JR 可串成一日旅程。',image:'otaru',transport:'JR＋步行',geo:'小樽運河',stops:[['08:45–10:15','札幌 → 小樽轉車 → 余市','先查 JR 函館本線班次；小樽以西不能直接刷常用 IC 卡'],['10:15–12:00','余市蒸餾所／小鎮散步','導覽須預約且以日文進行；也可不預約參觀開放區'],['12:00–13:30','前往小樽、海鮮午餐','余市→小樽約 25 分鐘但班距長，以當日車次調整午餐時間'],['13:30–17:30','小樽運河・堺町通・LeTAO','玻璃工藝、音樂盒和運河散步'],['17:30–19:00','JR 返回札幌','晚餐自行選擇']],note:'余市導覽須提前預約，若交通轉乘不順，刪除余市、將小樽玩深度即可。雨天備案：小樽音樂盒堂、玻璃館等室內景點集中在堺町通。'},
 {title:'富良野・美瑛・青池',desc:'初夏丘陵、白樺綠意與青池；全程開車最多的一日。',image:'bluepond',transport:'租車第 1 天',geo:'白金青い池 美瑛',stops:[['08:00–10:40','札幌取車 → 富田農場','取車須配合實際營業時間；途中休息'],['10:40–11:35','富田農場','初夏花卉、甜點；6 月中薰衣草通常尚未盛開'],['11:35–13:20','四季彩之丘・午餐','丘陵風景，依實際開花及入園時間調整'],['13:20–14:45','白金青池','步行拍照、欣賞池水顏色'],['14:45–15:35','白鬚瀑布','白金溫泉周邊步道'],['15:35–19:30','返回札幌、加油還車','路程長，預留塞車、休息與還車時間']],note:'約 10–12 小時長途自駕日；全程路線約 350 公里，實際依導航。單人駕駛建議降低停靠點或改一日團。雨天備案：青池雨後顏色較混濁，可改為富良野起司工房、美瑛選果等室內停靠點。白鬚瀑布周邊步道有熊出沒可能，請走觀景台、勿深入林道。'},
 {title:'北海道神宮祭・神轎遊行',desc:'6 月 16 日的札幌傳統祭典，從神宮到市區都很熱鬧。',image:'shrine',transport:'地鐵＋步行',geo:'北海道神宮 札幌',stops:[['08:30–10:15','北海道神宮、圓山公園','晨間參拜與森林步行'],['10:15–12:30','咖啡、午餐及移動','避開人潮並提前找觀賞位置'],['12:30–16:30','神轎遊行與祭典','依 2027 年公布的實際遊行路線和時間調整'],['17:00–20:30','中島公園祭典攤販','人潮較多，依當日狀況選擇']],note:'2027/6/14–16 活動已列於札幌官方觀光網站；神轎遊行安排於 6/16。雨天備案：神轎遊行通常照常舉行，下午可改北海道博物館或札幌啤酒博物館。'},
 null,
 {title:'札幌彈性採買・備案日',desc:'留一天給市場早午餐、未竟景點與最後伴手禮採買，回程前從容打包。',image:'city',transport:'地鐵＋步行',geo:'狸小路 札幌',stops:[['09:00–11:00','二條市場或札幌場外市場晨逛','品嚐海鮮早餐，順便挑選常溫海產乾貨'],['11:00–13:30','市區補遺景點或咖啡慢遊','可依天候補去圓山、中島公園、白色戀人公園或前幾天錯過的景點'],['13:30–17:30','札幌站・大通・狸小路集中採買','一次買齊伴手禮與藥妝；退稅商品保留完整包裝與收據'],['18:00–20:30','告別晚餐與回飯店整理行李','安排螃蟹、成吉思汗或湯咖哩，並確認隔天退房與機場交通']],note:'預留這一天作為彈性緩衝（例如 6/17 若因強風無法走神威岬，可依天氣對調或補排近郊）。免稅品不可在日本境內拆封消耗，方便 6/19 機場海關確認。'}
];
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
  image:'city',transport:'JR／機場接駁',geo:'新千歳空港',stops,note
 };
}
// Plan C keeps 6/15 in Sapporo so the "slow travel" route has a genuinely light day.
const slowDayC={title:'札幌近郊慢遊・藻岩山夜景',desc:'C 方案不跑美瑛長途：上午近郊散步，下午留白休息，晚上看夜景。',image:'city',transport:'地鐵＋市電',geo:'藻岩山 札幌',landmarks:[
 ['白色戀人公園',43.08869,141.27168],
 ['大通公園',43.0604,141.3542],
 ['藻岩山纜車山麓站',43.0316,141.3307]
],stops:[['09:30–10:00','睡飽再出門','前幾天行程密集，今天不設鬧鐘'],['10:00–12:00','白色戀人公園','地鐵東西線宮之澤站步行約 7 分鐘；工廠參觀需購票'],['12:00–13:30','午餐','回大通或圓山一帶用餐'],['13:30–17:30','自由時間','回飯店休息、洗衣，或在大通公園咖啡店慢慢坐'],['18:30–21:00','藻岩山纜車夜景','市電到纜車入口，再搭接駁巴士；6 月日落約 19:15，19:30 後夜景最好']],note:'藻岩山纜車營業時間與票價出發前確認；雨天或起霧時看不到夜景，可改去札幌站 JR Tower 展望室 T38。'};
const variations={
 A:{label:'自然景觀',intro:'山與湖，走進北海道的初夏。',short:'湖泊、火山、森林、丘陵',rental1:'6/15 美瑛・富良野自駕；6/17 登別以 JR＋當地巴士探訪，支笏湖不硬排。',rental2:'6/15 富良野・美瑛，6/17 支笏湖＋登別，各租車一天；不連續租車。',day6:{
  1:{title:'登別地獄谷・溫泉',desc:'今天不開車。JR＋當地巴士走火山地熱與溫泉，把支笏湖留給下次。',image:'noboribetsu',transport:'JR＋巴士',geo:'登別地獄谷',stops:[['08:30–10:30','札幌 → 登別','搭 JR 特急／轉當地巴士，時間與車次出發前確認'],['10:30–12:30','登別地獄谷','步道、硫磺岩壁與地熱煙霧'],['12:30–14:00','登別午餐','溫泉街用餐'],['14:00–16:00','日歸溫泉或大湯沼附近','依步道及日歸設施開放時間調整'],['16:00–18:30','巴士＋JR 返回札幌','傍晚自由活動']],note:'1 天租車方案不建議再串支笏湖：跨區公車轉乘會令行程過於緊湊。'},
  2:{title:'支笏湖・登別地獄谷',desc:'一日看見碧藍湖水、火山谷地與溫泉。',image:'shikotsu',transport:'租車第 2 天',geo:'支笏湖',stops:[['08:00–09:20','札幌取車 → 支笏湖','沿路進入國立公園周邊'],['09:20–11:20','支笏湖散步、湖畔咖啡','遊船或活動需另行查詢'],['11:20–12:40','開車前往登別','經高速與一般道路，依導航安排'],['12:40–14:45','登別地獄谷、午餐','步道觀賞火山地貌'],['14:45–16:00','日歸溫泉','注意部分設施的入浴截止時間'],['16:00–19:00','加油、返回札幌還車','租車據點營業時間需事先確認']],note:'此為第二個獨立租車日；建議取還同據點，確認 ETC／油資／過路費。'}
 },route1:['札幌 → 富田農場 → 四季彩之丘 → 青池 → 白鬚瀑布 → 札幌','6/17 登別：札幌 JR → 登別 → 巴士至溫泉街／地獄谷。'],route2:['6/15 札幌 → 富良野 → 美瑛 → 青池 → 札幌','6/17 札幌 → 支笏湖 → 登別地獄谷 → 札幌']},
 B:{label:'海景美食',intro:'沿海岸出發，把積丹藍與海味收藏起來。',short:'積丹、海膽、小樽、余市',rental1:'6/15 美瑛・富良野自駕；6/17 搭中央巴士 N 路線（積丹神威岬＋小樽）定期觀光巴士。',rental2:'6/15 富良野・美瑛自駕；6/17 再租車前往積丹半島，天候允許才走神威岬。',day6:{
  1:{title:'積丹半島巴士一日團',desc:'想看積丹藍，又不想租第二天車：優先尋找 2027 年 6 月中可成團的當地一日巴士團。',image:'shakotan',transport:'預約一日團',geo:'神威岬 北海道',stops:[['07:30–09:00','依旅行社集合時間出發','先確認 2027 年 6 月有無出團及集合點'],['上午','前往積丹半島','實際停靠點依團型'],['中午','海鮮／海膽午餐','海膽供應及價格依漁況、店家當日為準'],['下午','神威岬或島武意海岸','風大、雨天時可能限制步道進入'],['17:30–19:30','返回札幌','實際時間依巴士團']],note:'重要：尚未確認 2027 年 6/17 有可預訂的積丹巴士團。若未成團或無法銜接，改小樽／余市、或選 2 天租車。'},
  2:{title:'積丹藍・神威岬自駕',desc:'順著小樽與余市以西的海岸線，前往神威岬與夏季海鮮餐廳。',image:'shakotan',transport:'租車第 2 天',geo:'神威岬 北海道',stops:[['08:00–10:30','札幌取車 → 積丹','經余市方向，預留休息'],['10:30–12:00','神威岬步道','視風速與步道開放狀態決定是否走至岬端'],['12:00–13:30','海膽丼午餐','6 月起通常進入海膽季；供應以漁況為準'],['13:30–15:00','島武意海岸觀景','視天氣及體力調整'],['15:00–19:00','返回札幌、加油還車','可中途短暫休息']],note:'積丹半島路程長，雨天或強風下以安全為先；未必能走完神威岬。'}
 },route1:['札幌 → 富田農場 → 四季彩之丘 → 青池 → 札幌','6/17：札幌站 → 中央巴士 N 路線（積丹神威岬／小樽）→ 札幌站'],route2:['6/15 札幌 → 富良野 → 美瑛 → 青池 → 札幌','6/17 札幌 → 余市 → 神威岬 → 島武意海岸 → 札幌']},
 C:{label:'舒適慢遊',intro:'泡湯、散步、賞風景，讓旅程有真正的休息。',short:'定山溪、溫泉、在地散步',rental1:'6/15 留在札幌近郊慢遊；6/17 租車一天走定山溪＋支笏湖。C 方案只需要租車 1 天。',rental2:'C 方案只需要租車 1 天（6/17 定山溪＋支笏湖）。',day6:{
  1:{title:'定山溪溫泉慢遊',desc:'溪谷、咖啡與溫泉，不開車也能輕鬆到達。',image:'jozankei',transport:'巴士',geo:'定山溪温泉',stops:[['09:00–10:20','札幌搭巴士到定山溪','直達巴士約 60 分鐘、一般巴士約 80 分鐘'],['10:20–12:00','二見吊橋・溪谷散步','初夏森林與清澈溪流'],['12:00–13:45','午餐、咖啡','當地商店散步'],['14:00–16:00','日歸溫泉','建議提前查詢接受非住客的時段'],['16:00–17:30','返回札幌','晚上自由購物或回飯店休息']],note:'若不想太忙，今天不加其他跨區景點，體驗北海道溫泉慢旅行。'},
  2:{title:'定山溪＋支笏湖輕自駕',desc:'比美瑛自駕日更輕鬆，享受森林步道、湖景與泡湯。',image:'jozankei',transport:'租車 1 天',geo:'定山溪温泉',stops:[['08:30–09:30','札幌取車 → 定山溪','約 50–70 分鐘，依路況'],['09:30–11:45','定山溪溪谷、咖啡','森林步道和風景散步'],['11:45–13:30','午餐與短程泡湯','建議選可日歸入浴的設施'],['13:30–15:00','開車前往支笏湖','依導航路線及道路狀況調整'],['15:00–16:30','支笏湖畔散步','可選湖景咖啡'],['16:30–19:00','札幌還車','預留晚間交通與加油時間']],note:'C 方案唯一的租車日，以休閒為主；若希望更悠閒，6/17 只遊定山溪即可。定山溪二見步道與支笏湖周邊有熊出沒可能，請走主要步道。'}
 },route1:['6/15 札幌市區：白色戀人公園 → 藻岩山夜景（地鐵＋市電）','6/17 札幌 → 定山溪 → 支笏湖 → 札幌（租車）'],route2:['6/15 札幌市區：白色戀人公園 → 藻岩山夜景（地鐵＋市電）','6/17 札幌 → 定山溪 → 支笏湖 → 札幌（租車）']}
};
const hotels=[
 {name:"京王廣場飯店札幌",en:"Keio Plaza Hotel Sapporo",area:"札幌站西側",rating:"4 星級以上",description:"全服務型飯店，適合重視舒適與租車動線的 A 方案。飯店附近有租車據點，仍需確認可用時段。",for:["A"],url:"https://www.keioplaza-sapporo.co.jp/english/",photo:"https://www.keioplaza-sapporo.co.jp/post/list_1118_10.jpg",photoAlt:"https://www.keioplaza-sapporo.co.jp/hotels/room/images/standard_triple/ph01.jpg",photoSource:"https://www.keioplaza-sapporo.co.jp/event/detail_1118.html",photoAltSource:"https://www.keioplaza-sapporo.co.jp/hotels/room/standard_triple.html",roomType:"Standard Triple｜3 張單人床",roomSizes:[{"area":31.4}],roomSizeSource:"https://www.keioplaza-sapporo.co.jp/hotels/room/standard_triple.html",facilities:"房內 Wi‑Fi、電視、冰箱、電熱水壺、加濕空氣清淨機、保險箱；洗衣：提供付費送洗／熨燙服務",ico:"🏙️"},
 {name:"三井花園飯店札幌西",en:"Mitsui Garden Hotel Sapporo West",area:"札幌站",rating:"4 星級左右",description:"頂樓轉角套房可供 3 人入住，館內有住客大浴場。",for:["A","B"],url:"https://www.gardenhotels.co.jp/sapporo-west/eng/",photo:"https://www.gardenhotels.co.jp/assets/images/sapporo-west/photogallery/exterior_day_2_.jpg",photoAlt:"https://www.gardenhotels.co.jp/assets/images/sapporo-west/home-2025/mv2.jpg",photoSource:"https://www.gardenhotels.co.jp/sapporo-west/eng/photogallery/",photoAltSource:"https://www.gardenhotels.co.jp/sapporo-west/eng/",photoFallback:"https://lifebank.tw/wp-content/uploads/2023/02/%E5%85%AD%E8%8A%B1%E4%BA%AD%E7%B8%BD%E5%BA%97-2.jpg",roomType:"Junior Suite Twin｜雙床，3 人入住加床",roomSizes:[{"area":60.7}],roomSizeSource:"https://www.gardenhotels.co.jp/brochure/eng/sapporo-west/sapporo-west.pdf#page=2",facilities:"浴室、廁所、洗面台分開；Wi‑Fi、冰箱；洗衣：2 樓投幣洗衣（洗脫／烘乾）；館內有住客大浴場",ico:"♨️"},
 {name:"札幌索拉利亞西鐵飯店",en:"Solaria Nishitetsu Hotel Sapporo",area:"札幌站",rating:"4 星級左右",description:"兼顧舒適客房與大浴場，早上搭 JR、晚上泡湯很適合。",for:["A"],url:"https://solaria-sapporo.nnr-h.com/",photo:"https://www.agoda.com/wp-content/uploads/2024/10/Exterior_View_of_Solaria_Nishitetsu_Hotel_Sapporo_1200x799.jpg",photoAlt:"https://storage.googleapis.com/studio-cms-assets/projects/rROnGyjdqA/s-2400x1600_v-frms_webp_9a46cbb9-85f4-4c79-8dd8-5b7250fd6184.jpg",photoSource:"https://www.agoda.com/ms-my/travel-guides/japan/sapporo/sapporos-finest-a-guide-to-the-top-recommended-hotels-for-your-stay/",photoAltSource:"https://solaria-sapporo.nnr-h.com/stay/deluxe-triple",roomType:"Deluxe Triple｜3 張單人床",roomSizes:[{"area":43}],roomSizeSource:"https://solaria-sapporo.nnr-h.com/stay/deluxe-triple",facilities:"浴室、廁所、洗面台分離；Wi‑Fi、電視、冰箱、電熱水壺；洗衣：付費外包送洗；館內大浴場",ico:"🛀"},
 {name:"札幌 Cross Hotel",en:"Cross Hotel Sapporo",area:"札幌站與大通之間",rating:"4 星級左右",description:"札幌站與大通兩邊都好走，吃飯逛街與小樽交通均方便。",for:["B","A"],url:"https://cross-sapporo.orixhotelsandresorts.com/",photo:"https://aw-d.tripcdn.com/images/1mc6z12000egl5hlr00B9.jpg",photoAlt:"https://cross-sapporo.orixhotelsandresorts.com/uploads/2023/06/9dcc6254a3c6e2bf65970cfbd829f26b-1.jpg",photoSource:"https://kr.trip.com/hotels/sapporo-hotel-detail-703370/cross-hotel-sapporo/review.html",photoAltSource:"https://cross-sapporo.orixhotelsandresorts.com/contents/cross-triple/",photoFallback:"https://aw-d.tripcdn.com/images/1mc6z12000egl5hlr00B9.jpg",roomType:"Cross Floor Triple｜3 張單人床",roomSizes:[{"label":"Luxury","area":28},{"label":"Grande","area":35}],roomSizeSource:"https://cross-sapporo.orixhotelsandresorts.com/contents/cross-triple/",facilities:"景觀浴缸、洗面台與廁所分離；Wi‑Fi、電視、睡衣、NU THERAPY 備品、咖啡與茶；洗衣：付費送洗／乾洗服務",ico:"🌆"},
 {name:"札幌大通 La’gent Stay",en:"La’gent Stay Sapporo Odori",area:"大通／狸小路",rating:"4 星級左右",description:"餐廳、商店密集，住客天然溫泉大浴場很適合晚上放鬆。",for:["B","C"],url:"https://lagent.jp/sapporo-odori/en/",photo:"https://storage.googleapis.com/hafh-prod-travel_story_stay_image/4pcwt866h43stf2eulu9t23ti0em",photoAlt:"https://lagent.jp/sapporo-odori/wp-content/uploads/sites/13/2025/08/FLT3_01.jpg",photoSource:"https://www.hafh.com/en/travel-stories/548",photoAltSource:"https://lagent.jp/sapporo-odori/room/",roomType:"Family & Leisure 3 為 3 張床；Quadruple Room B 為雙床＋加床或沙發床",roomSizes:[{"label":"Quadruple Room B","area":29},{"label":"Family & Leisure 3","area":40}],roomSizeSource:"https://lagent.jp/sapporo-odori/room/",facilities:"Wi‑Fi、電視、冰箱；Family & Leisure 3 有廚房和房內洗衣機；館內另有投幣洗衣、大浴場與便利商店",ico:"🍣"},
 {name:"東急 Stay 札幌大通",en:"Tokyu Stay Sapporo Odori",area:"大通／狸小路",rating:"3 星級以上",description:"部分房型備有洗脫烘設備，連住八晚、行李輕量化很方便。",for:["C","B"],url:"https://www.tokyustay.co.jp/en/hotel/sapporo-odori/",photo:"https://dom.jtb.co.jp/yado/photo2/XL/1/1529159/15291594000000096.jpg",photoAlt:"https://www.tokyustay.co.jp/hotel/SPO/img/room/top_pic_roomtype06_01.jpg?20220603=",photoSource:"https://www.jtb.co.jp/kokunai-hotel/htl/1529159/",photoAltSource:"https://www.tokyustay.co.jp/hotel/SPO/room/",roomType:"Stay Premier｜3 人入住可加床",roomSizes:[{"area":49}],roomSizeSource:"https://www.tokyustay.co.jp/en/hotel/sapporo-odori/",facilities:"洗衣：每房洗衣乾衣機；小廚房、微波爐、Wi‑Fi、獨立浴室與廁所；適合連住",ico:"🧺"},
 {name:"札幌 RESOL Trinity 飯店",en:"Hotel Resol Trinity Sapporo",area:"大通公園",rating:"3 星級以上",description:"緊鄰大通公園，對 YOSAKOI 祭典與市區散步非常方便。",for:["C"],url:"https://en.www.resol-hotel.jp/trinity-sapporo/",photo:"https://www.resol-hotel.jp/assets/hotels/images/trinity-sapporo/top/mainvisual_pht_01_pc.jpg",photoAlt:"https://www.resol-hotel.jp/assets/hotels/images/trinity-sapporo/rooms/japanese_pht_pc.jpg",photoSource:"https://www.resol-hotel.jp/trinity-sapporo/",photoAltSource:"https://www.resol-hotel.jp/trinity-sapporo/rooms/",roomType:"和洋室（3 人入住）｜2 張床＋日式被褥",roomSizes:[{"area":46}],roomSizeSource:"https://www.resol-hotel.jp/trinity-sapporo/rooms/",facilities:"Wi‑Fi、迷你冰箱、空調、書桌；洗衣：14 樓投幣洗衣；14 樓景觀大浴場、餐廳",ico:"🌿"},
 {name:"札幌 Emion 飯店",en:"Hotel Emion Sapporo",area:"札幌站北口",rating:"4 星級左右",description:"札幌站北口步行約 4 分鐘，客房有兩個洗面台，方便三人輪流梳洗。",for:["A","B"],url:"https://www.hotelemion-sapporo.jp/",photo:"https://www.st-t.co.jp/assets/image/emion_sapporo-appear.jpg",photoSource:"https://www.st-t.co.jp/plan/sapporo_base/",photoAlt:"https://www.hotelemion-sapporo.jp/assets/image/standard-fourth1.webp",photoAltSource:"https://www.hotelemion-sapporo.jp/rooms/standard-fourth/",roomType:"Standard Fourth（3 人入住）｜3 張標準床",roomSizes:[{"area":43}],roomSizeSource:"https://www.hotelemion-sapporo.jp/rooms/standard-fourth/",facilities:"獨立浴室及兩個洗面台；館內大浴場；洗衣：投幣洗衣",ico:"♨️"},
 {name:"札幌格蘭飯店",en:"Sapporo Grand Hotel",area:"札幌站與大通之間",rating:"4 星級以上",description:"位於札幌站與大通之間，別館的三人房配置三張標準床。",for:["A","B","C"],url:"https://grand1934.com/",photo:"https://grand1934.com/img/top/pc-hotel.jpg",photoSource:"https://grand1934.com/",photoAlt:"https://grand1934.com/img/room/standard/sty-standard-triple-room-ma.jpg",photoAltSource:"https://grand1934.com/accommodation/standard/standard-triple-room/",roomType:"別館 Standard Triple｜3 張單人床",roomSizes:[{"area":41}],roomSizeSource:"https://grand1934.com/accommodation/standard/standard-triple-room/",facilities:"Wi‑Fi、冰箱、加濕空氣清淨機；洗衣：付費送洗",ico:"🏙️"},
 {name:"札幌蒙特利 Edelhof 飯店",en:"Hotel Monterey Edelhof Sapporo",area:"札幌站南側",rating:"4 星級左右",description:"本館 16–22 樓的轉角房有大片窗戶，從 JR 札幌站南口步行約 7 分鐘。",for:["A","B"],url:"https://www.hotelmonterey.co.jp/edelhof/",photo:"https://www.hotelmonterey.co.jp/img/hotelinfo/img_edl.jpg",photoSource:"https://www.hotelmonterey.co.jp/hotellist/sapporo.html",photoAlt:"https://www.hotelmonterey.co.jp/upload_file/monedl/stay/deluxe_corner_twin_triple_960x600.jpg",photoAltSource:"https://www.hotelmonterey.co.jp/edelhof/stay/room/29.html",roomType:"Deluxe Corner Twin（3 人入住）｜雙床＋加床",roomSizes:[{"area":40}],roomSizeSource:"https://www.hotelmonterey.co.jp/edelhof/stay/room/29.html",facilities:"智慧電視、Wi‑Fi、加濕空氣清淨機；洗衣：館內投幣洗衣",ico:"🌆"},
 {name:"札幌 STREAM 飯店",en:"SAPPORO STREAM HOTEL",area:"薄野站",rating:"4 星級左右",description:"位於 COCONO SUSUKINO 商場樓上，步行可到狸小路。",for:["B","C"],url:"https://www.tokyuhotels.co.jp/sapporostream/",photo:"https://prcdn.freetls.fastly.net/release_image/5113/2976/5113-2976-857d6c3f52cb5bd80c87202431a65e0d-1435x948.jpg?auto=webp&fit=bounds&format=jpeg&height=480&width=720",photoSource:"https://prtimes.jp/main/html/rd/p/000002976.000005113.html",photoAlt:"https://www.tokyuhotels.co.jp/sapporostream/room/room_Superior%2B_FamilyDXTW_a_images_06.jpg",photoAltSource:"https://www-new.tokyuhotels.co.jp/sapporostream/room/superior_plus_family-deluxe-twin/index.html",roomType:"Deluxe Family Twin（3 人入住）｜雙床＋加床",roomSizes:[{"area":37}],roomSizeSource:"https://www-new.tokyuhotels.co.jp/sapporostream/room/superior_plus_family-deluxe-twin/index.html",facilities:"浴室與廁所分開；洗衣：8 樓投幣洗衣；此房型可使用附桑拿的溫浴設施",ico:"🏙️"},
 {name:"VIA INN PRIME 札幌大通",en:"VIA INN PRIME Sapporo Odori",area:"大通／狸小路",rating:"3 星級左右",description:"大通站步行約 3 分鐘，附近有狸小路商店街，館內頂樓設有大浴場。",for:["B","C"],url:"https://www.viainn.com/sapporo-o/",photo:"https://s3-ap-northeast-1.amazonaws.com/l-ey-images/1541/154137/1023271_20240322163019722.jpg",photoSource:"https://yado.knt.co.jp/photo/S010979/",photoAlt:"https://s3-ap-northeast-1.amazonaws.com/l-ey-images/1541/154137/993906_20230711142652238.jpg",photoAltSource:"https://yado.knt.co.jp/photo/S010979/",roomType:"Family（3 人入住）｜可配置 3 張床",roomSizes:[{"area":31}],roomSizeSource:"https://www.viainn.com/sapporo-o/room/",facilities:"浴室、廁所、洗面台分開；頂樓大浴場；洗衣：投幣洗衣",ico:"♨️"}
];


// 不租車方案：依公開的 2026 年營運資料編製 2027 年規劃版；非 2027 已訂座班次。
const noCarDayFour={title:'富良野・美瑛｜定期觀光巴士',desc:'不用開車：從札幌站搭一日觀光巴士走富田農場、四季彩之丘及白金青池；實際景點順序以 2027 開賣行程為準。',image:'bluepond',transport:'預約觀光巴士（不租車）',geo:'美瑛 白金青池 北海道',stops:[
 ['08:35–09:10','札幌站集合、換票','2026 年中央巴士參考為 09:10 出發，請核對 2027 年班次與集合點'],
 ['09:10–12:00','觀光巴士前往富良野','巴士沿路移動、由營運商安排途中休息與景點'],
 ['12:00–16:40','富田農場・四季彩之丘・白金青池','依當年定期觀光路線安排停留；6 月中薰衣草尚非盛開期'],
 ['16:40–19:10','返回札幌站','2026 年同路線約 19:06 抵達；實際依當日交通及 2027 時刻'],
 ['19:30 後','札幌晚餐','無須還車，晚上回原飯店']
 ],note:'2026 年官方「富田農場、四季彩之丘、青池」路線成人 ¥9,300（含午餐），2027 年是否營運及票價尚未公布。也可改為 JR 札幌→旭川→美瑛＋預約 Biei View Bus，請避免把不連接的班次硬排在一起。'};
const noCarDaySix={
 A:{title:'登別地獄谷｜JR＋當地巴士',desc:'搭特急列車前往登別，再轉乘當地巴士到地獄谷及溫泉街。支笏湖需要另一個獨立的巴士團，不與登別硬併。',image:'noboribetsu',transport:'JR 特急＋道南巴士',geo:'登別地獄谷 北海道',stops:[
  ['08:00–09:45','札幌 → JR 登別站','JR 特急約 1～1.5 小時，班次與座席依 2027 時刻表預訂'],
  ['09:45–10:15','登別站 → 登別溫泉','轉當地巴士約 15 分鐘，班距可能較長'],
  ['10:15–12:30','登別地獄谷散步','按步道開放狀況參觀火山噴氣地形'],
  ['12:30–15:30','午餐＋日歸溫泉','事先確認溫泉館日間入浴及最後入場時間'],
  ['15:30–18:30','巴士 → JR → 札幌','回程需預留巴士與列車轉乘時間']
 ],note:'登別站不在溫泉街，務必轉乘當地巴士；6/17 不順帶支笏湖。2026 年 JR 特急普通車票價與班次供參考，2027 年待公布。'},
 B:{title:'積丹神威岬｜定期觀光巴士',desc:'不用開車也可看到積丹藍。優先預約札幌出發、同時停神威岬與小樽的季節性定期觀光巴士。',image:'shakotan',transport:'預約定期觀光巴士',geo:'積丹 神威岬 北海道',stops:[
  ['07:45–08:10','札幌站集合、登車','2026 年中央巴士 N 路線參考 08:10 出發'],
  ['08:10–12:15','余市方向 → 神威岬','2026 路線含途中休息與神威岬停留，若強風步道可能關閉'],
  ['12:15–16:45','小樽運河・堺町通・白色戀人公園','2026 年巴士套裝停靠；與 Day 3 小樽內容部分重複，可調整 Day 3 改深遊余市'],
  ['約 18:00','返回札幌站','2026 年參考 18:01 返回，2027 年班次尚待確認']
 ],note:'2026 年官方 N 路線成人 ¥6,500，並非 2027 年報價；不應假設隨時能搭一般公車直達神威岬。若當天停駛，可改小樽／余市深遊或預約其他有證照的一日團。'},
 C:{title:'定山溪溫泉｜直達巴士慢遊',desc:'札幌出發搭預約制河童 Liner 或一般巴士，泡湯散步後同日回札幌；不用開車。',image:'jozankei',transport:'定山溪直達／一般巴士',geo:'定山溪温泉 北海道',stops:[
  ['08:45–10:15','札幌站 → 定山溪溫泉','可預約河童 Liner 約一小時，或地鐵＋一般巴士轉乘'],
  ['10:15–12:15','二見吊橋及溪谷步道','散步拍照，注意雨後步道狀況'],
  ['12:15–14:00','溫泉街午餐及咖啡','休閒慢遊、不趕景點'],
  ['14:00–16:00','日歸泡湯','先確認各溫泉設施接待日與時間'],
  ['16:00–17:30','巴士回札幌','預約回程班次或查一般巴士，晚上自由活動']
 ],note:'河童 Liner 需預約；2026 年網路預付參考單程 ¥1,460，車次與票價在 2027 年應重新確認。'}
};
const noCarRoutes={
 A:['6/15：札幌站 → 中央巴士 F 路線（富田農場／四季彩之丘／青池）→ 札幌站','6/17：札幌 JR 特急 → 登別站 → 當地巴士 → 登別地獄谷／溫泉 → 原路返回'],
 B:['6/15：札幌站 → 中央巴士 F 路線（富良野／美瑛／青池）→ 札幌站','6/17：札幌站 → 中央巴士 N 路線（積丹神威岬／小樽）→ 札幌站'],
 C:['6/15：札幌市區慢遊（白色戀人公園 → 藻岩山夜景）','6/17：札幌站 → 河童 Liner／一般巴士 → 定山溪溫泉 → 札幌站']
};
const noCarNotice={
 A:'全程不租車。6/15 使用札幌出發的富良野／美瑛定期觀光巴士；6/17 以 JR＋當地巴士前往登別，支笏湖不與登別硬併。',
 B:'全程不租車。6/15 美瑛／富良野搭一日巴士；6/17 參加積丹神威岬季節性巴士。2027 年班次與開團狀態都需確認。',
 C:'全程不租車。6/15 留在札幌近郊慢遊、下午留白；6/17 定山溪搭河童 Liner 或一般巴士。'
};
const railEstimate={0:{A:5800,B:4700,C:4000},1:{A:3200,B:3100,C:2800},2:{A:2100,B:2100,C:2100}};
const cityTransitSources=[
 ['札幌市地鐵時刻','https://www.city.sapporo.jp/st/s110/113189.html'],
 ['藻岩山纜車交通','https://www.sapporo.travel/spot/facility/mount_moiwayama/']
];
function updateTransitLinks(){
 const sources=[['JR 北海道：新千歲機場交通','https://www.jrhokkaido.co.jp/global/english/travel/airport.html']];
 if(state.plan==='C'){
  sources.push(...cityTransitSources);
  if(state.car===0)sources.push(['定山溪河童 Liner','https://www.jotetsu.co.jp/bus/kappa_liner/']);
 }else{
  if(state.car===0)sources.push(
   ['富良野・美瑛定期觀光巴士','https://teikan.chuo-bus.co.jp/en/course/14739'],
   ['JR 北海道：美瑛交通替代方案','https://www.jrhokkaido.co.jp/global/english/travel/furanobiei/course/3a.html']
  );
  if(state.plan==='B' && state.car<2)sources.push(['積丹神威岬季節性巴士','https://teikan.chuo-bus.co.jp/tw/course/18092']);
 }
 $('#transitNote').textContent=state.plan==='C'
  ?'6/15 搭地鐵與市電，另查藻岩山纜車營運。'+(state.car===0?'6/17 如搭河童 Liner，請先確認預約。':'6/17 請確認租車門市與取還車時間。')
  :'此行程可能搭預約制觀光巴士。請先核對停靠點、班次與預約方式。';
 $('#transitResources').innerHTML=sources.map(([label,url])=>
  `<a href="${url}" target="_blank" rel="noopener noreferrer">${label} ↗</a>`).join('');
}
function adjustRailEstimate(){let el=document.getElementById('rail'); if(!el || el.dataset.manuallyEdited==='yes')return;el.value=railEstimate[state.car][state.plan]}

const state={plan:'A',car:0,day:0,filter:'all',flight:'late',flightTime:''};
const FLIGHT_STORE='sapporo2027_flight_v1';
const FLIGHT_TIME_STORE='sapporo2027_flight_time';

function readTripUrl(){
 const params=new URLSearchParams(location.search);
 const plan=params.get('plan');
 const car=params.get('car');
 const day=params.get('day');
 const flight=params.get('flight');
 state.plan=['A','B','C'].includes(plan)?plan:'A';
 state.car=/^[0-2]$/.test(car)?Number(car):0;
 state.day=/^[1-9]$/.test(day)?Number(day)-1:0;
 const linkedTime=params.get('flightTime');
 // Older shared links include the route, rental days and day but omit the default (late) flight.
 const legacyLink=!params.has('flight') && ['A','B','C'].includes(plan) && /^[0-2]$/.test(car) && /^[1-9]$/.test(day);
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
 fitCarToPlan();
 // During the trip, open on today's page unless the link names a day.
 const today=tripDayIndex();
 if(today>=0&&!/^[1-9]$/.test(day))state.day=today;
}
// Plan C only needs one rental day, so "rent 2 days" falls back to 1.
function fitCarToPlan(){if(state.plan==='C'&&state.car===2)state.car=1;}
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

const BUDGET_STORE='sapporo2027_budget_v1';
const BUDGET_FIELDS=['people','flight','room','roomMode','roomSecond','roomTriple','food','rail','car','activity','other'];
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
 $('#roomMode').value=data.roomMode==='triple'?'triple':'two';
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
 festival:'2026 年札幌 YOSAKOI 索朗祭',
 shrine:'北海道神宮',
 noboribetsu:'登別地獄谷',
 shikotsu:'支笏湖',
 shakotan:'積丹神威岬',
 jozankei:'定山溪溫泉與豐平川'
};
function getDay(i){
 if(i===8)return departureDay(state.flight,state.flightTime);
 if(i===4&&state.plan==='C')return slowDayC;
 if(state.car===0)return i===4?noCarDayFour:i===6?noCarDaySix[state.plan]:baseDays[i];
 if(i===6){
  if(state.plan==='B'&&state.car===1)return noCarDaySix.B;
  if(state.plan==='C')return variations.C.day6[2];
  return variations[state.plan].day6[state.car];
 }
 return baseDays[i];
}
function renderControls(){
 for(const el of $$('[data-plan]')){
  const selected=el.dataset.plan===state.plan;
  el.classList.toggle('active',selected);
  el.setAttribute('aria-pressed',String(selected));
 }
 for(const el of $$('[data-car]')){
  const selected=Number(el.dataset.car)===state.car;
  el.classList.toggle('active',selected);
  el.setAttribute('aria-pressed',String(selected));
  el.disabled=state.plan==='C'&&el.dataset.car==='2';
  el.title=el.disabled?'C 方案只需要租車 1 天':'';
 }
 const plan=variations[state.plan];
 $('#planNotice').textContent=state.car===0?noCarNotice[state.plan]:state.car===1?plan.rental1:plan.rental2;
 if(state.plan==='C'){
  $('#modeExplainer').textContent=state.car===0
   ?'6/15 搭地鐵與市電遊札幌近郊，6/17 搭巴士往返定山溪。'
   :'6/15 搭地鐵與市電遊札幌近郊，6/17 租車一天遊定山溪與支笏湖。';
 }else{
  const modes=[
   '市區搭 JR／地鐵，富良野與美瑛搭一日觀光巴士。其他郊區依方案搭車。',
   '6/15 美瑛與富良野自駕，6/17 搭大眾運輸或觀光巴士。',
   '6/15 美瑛與富良野、6/17 郊區各租車一天，市區搭大眾運輸。'
  ];
  $('#modeExplainer').textContent=modes[state.car];
 }
 updateTransitLinks();
 adjustRailEstimate();
 renderMap();
 renderDays();
 renderHotels();
 renderBudget();
}
function renderMap(){let v=variations[state.plan];$('#mapTitle').textContent='PLAN '+state.plan+'｜'+v.label;$('#mapDesc').textContent=v.intro;let r=state.car===0?noCarRoutes[state.plan]:state.car===1?v.route1:v.route2;$('#mapLines').innerHTML=r.map((x,i)=>`<div class="map-route"><strong>${i===0?'6/15｜'+getDay(4).title:'6/17｜'+getDay(6).title}</strong><p>${clean(x)}</p></div>`).join('');$('#mapLink').href='https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(getDay(6).geo);
 const map={sapporo:[318,300,'札幌'],furano:[486,207,'富良野'],biei:[487,158,'美瑛'],blue:[539,177,'青池'],otaru:[251,279,'小樽'],yoichi:[201,265,'余市'],shakotan:[144,205,'積丹'],shikotsu:[323,355,'支笏湖'],noboribetsu:[236,388,'登別'],jozankei:[258,336,'定山溪']};
 let names=state.plan==='C'?['sapporo','otaru']:['sapporo','furano','biei','blue','otaru'];if(state.plan==='A')names.push('noboribetsu',...(state.car===2?['shikotsu']:[]));if(state.plan==='B')names.push('yoichi','shakotan');if(state.plan==='C')names.push('jozankei',...(state.car>=1?['shikotsu']:[]));names=[...new Set(names)];$('#mapPoints').innerHTML=names.map((n,i)=>{const [x,y,t]=map[n];return `<g><circle cx="${x}" cy="${y}" r="${n==='sapporo'?12:8}" fill="${n==='sapporo'?'#d97249':'#176b88'}" stroke="#fff" stroke-width="3"/><text x="${x+13}" y="${y-8}" font-family="sans-serif" font-size="14" font-weight="700" fill="#213b4a" paint-order="stroke" stroke="#e7efee" stroke-width="4">${t}</text></g>`}).join('');const path=state.plan==='C'?[map.sapporo]:[map.sapporo,map.furano,map.biei,map.blue,map.sapporo];$('#mapRoutes').setAttribute('stroke-dasharray',state.car===0?'8 10':'none');if(state.plan==='C'){path.push(map.jozankei,...(state.car>=1?[map.shikotsu]:[]),map.sapporo)}else if(state.car===2){let more=state.plan==='A'?['shikotsu','noboribetsu']:['yoichi','shakotan'];path.push(...more.map(n=>map[n]),map.sapporo)}$('#mapRoutes').setAttribute('d','M'+path.map(([x,y])=>x+' '+y).join(' L'));window.dispatchEvent(new CustomEvent('hokkaido:routechange',{detail:{plan:state.plan,car:state.car}}));}
function selectDay(day){
 state.day=day;
 syncTripUrl();
 renderDays();
}
function renderDays(){
 $('#shareDayUrl').hidden=true;
 $('#shareDayStatus').textContent='';
 $('#dayNav').innerHTML=dates.map((dt,i)=>`<button class="day-nav ${i===state.day?'active':''}" type="button" data-day="${i}" ${i===state.day?'aria-current="date"':''}><span class="n">${String(i+1).padStart(2,'0')}</span><span><span class="day-nav-date">${clean(dt)}</span><small>${clean(getDay(i).title)}</small></span></button>`).join('');
 for(const button of $$('[data-day]')){
  button.onclick=()=>{
   selectDay(Number(button.dataset.day));
   if(innerWidth<760)$('#days').scrollIntoView({behavior:'smooth'});
  };
 }
 const day=getDay(state.day);
 $('#dayDate').textContent='DAY '+String(state.day+1).padStart(2,'0')+' / 2027.06.'+(11+state.day);
 $('#dayTransport').textContent=day.transport;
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
function renderHighlights(){const x=[['札幌・大通公園','CITY & CULTURE','6/13 於札幌市區參加 YOSAKOI，6/16 感受北海道神宮祭。','hero','大通公園 札幌'],['小樽・運河散步','HISTORIC PORT','歷史倉庫、甜點、玻璃工藝，搭 JR 輕鬆抵達。','otaru','小樽運河'],['美瑛・白金青池','NATURE & LANDSCAPE','青色池水與初夏綠意，是 6 月最值得造訪的景點之一。','bluepond','白金青池'],['北海道初夏花田','SEASONAL FLOWERS','6 月中先看季節花卉，大片薰衣草通常要到 7 月。','flowers','四季彩之丘']];$('#highlightGrid').innerHTML=x.map(a=>`<article class="highlight-card"><img loading="lazy" src="${PHOTOS[a[3]]}" alt="${a[0]}"><div><div class="k">${a[1]}</div><h3>${a[0]}</h3><p>${a[2]}</p><a href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(a[4])}" target="_blank" rel="noopener noreferrer">查看目的地 ↗</a></div></article>`).join('')}
function renderRoomSizes(hotel){
 const sizes=hotel.roomSizes.map(({label,area})=>`<li>${label?`<span>${clean(label)}</span> `:''}<strong>${area} m²</strong> <span class="room-ping">（約 ${(area*0.3025).toFixed(1)} 坪）</span></li>`).join('');
 return `<div class="room-size">
   <div class="room-size-head"><b>客房面積</b><a href="${clean(hotel.roomSizeSource)}" target="_blank" rel="noopener noreferrer">官方規格 ↗</a></div>
   <ul>${sizes}</ul>
 </div>`;
}
function renderHotels(){
 $('[data-filter="all"]').textContent=`全部 ${hotels.length} 間`;
 hotelPhotoTimers.splice(0).forEach(clearInterval);if(typeof window!=='undefined'&&window.__hotelIos){window.__hotelIos.splice(0).forEach(o=>{try{o.disconnect()}catch(_){}});}let arr=hotels.filter(h=>state.filter==='all'||h.for.includes(state.filter));$('#hotelGrid').innerHTML=arr.map(h=>{const slides=[h.photo,h.photoAlt].filter((src,i,a)=>src&&a.indexOf(src)===i);return `<article class="hotel"><figure class="hotel-photo${slides.length>1?' is-rotating':''}" data-slides="${clean(JSON.stringify(slides))}"><img loading="lazy" src="${clean(slides[0])}" data-fallback="${clean(h.photoFallback||'')}" alt="${clean(h.name)}外觀與客房照片"><figcaption><a href="${clean(h.photoSource)}" target="_blank" rel="noopener noreferrer">外觀來源 ↗</a>${h.photoAltSource?`<a href="${clean(h.photoAltSource)}" target="_blank" rel="noopener noreferrer">客房照片來源 ↗</a>`:''}</figcaption></figure><div class="area">${clean(h.area)} · ${clean(h.rating)}</div><h3>${clean(h.name)}</h3><div class="en">${clean(h.en)}</div><div class="room-type"><b>3 人入住房型</b>　${clean(h.roomType||'請依訂房頁確認')}</div>${renderRoomSizes(h)}<div class="facilities"><b>設施</b>　${clean(h.facilities||'請依飯店公告確認')}</div><p>${clean(h.description)}</p><footer><span>適合 ${h.for.join('・')}</span><a href="${h.url}" target="_blank" rel="noopener noreferrer">飯店官網 ↗</a></footer></article>`}).join('');$$('.hotel-photo img').forEach(img=>img.addEventListener('error',()=>{const fallback=img.dataset.fallback;if(fallback&&img.src!==fallback){img.src=fallback;return}img.closest('.hotel-photo')?.classList.add('photo-missing')}));$$('.hotel-photo.is-rotating').forEach(figure=>{const img=figure.querySelector('img'),slides=JSON.parse(figure.dataset.slides||'[]');if(slides.length<2)return;const reduced=(typeof matchMedia==='function'&&matchMedia('(prefers-reduced-motion: reduce)').matches)||(typeof window!=='undefined'&&window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches);if(reduced)return;let index=0,visible=false;const tick=()=>{if(document.hidden||!visible)return;index=(index+1)%slides.length;img.classList.add('is-fading');window.setTimeout(()=>{img.src=slides[index];img.classList.remove('is-fading')},240)};const timer=setInterval(tick,8000);hotelPhotoTimers.push(timer);if('IntersectionObserver' in window){const io=new IntersectionObserver(entries=>{visible=entries[0].isIntersecting},{threshold:0.1});io.observe(figure);if(typeof window!=='undefined'){if(!window.__hotelIos)window.__hotelIos=[];window.__hotelIos.push(io);}}else{visible=true;}});$$('[data-filter]').forEach(button=>{
  const selected=button.dataset.filter===state.filter;
  button.classList.toggle('active',selected);
  button.setAttribute('aria-pressed',String(selected));
 });
}
function value(id){return Math.max(0,Number($('#'+id).value)||0)}

function updateRoomFields(threePeople){
 for(const id of ['roomModeField','roomSecondField','roomTripleField','roomComparison']){
  $('#'+id).hidden=!threePeople;
 }
 $('#roomLabel').textContent=threePeople?'兩間房｜第 1 間每晚 NT$':'雙人房每晚 NT$';
}
function lodgingCost(people){
 const firstRoom=value('room');
 if(people!==3)return Math.ceil(people/2)*8*firstRoom;

 const secondRoom=$('#roomSecond').value===''?firstRoom:value('roomSecond');
 const twoRooms=8*(firstRoom+secondRoom);
 const triple=$('#roomTriple').value===''?null:8*value('roomTriple');
 $('#roomComparison').textContent='八晚住宿｜一間三人房 '+(triple===null?'待輸入房價':money(triple))+'｜兩間房 '+money(twoRooms);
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
 $('#budgetLabel').textContent='PLAN '+state.plan+(state.car===0?' / 100% PUBLIC TRANSIT':' / RENTAL '+state.car+' DAY'+(state.car===2?'S':''));
 if(!valid){
  $('#perCost').textContent='—';
  $('#allCost').textContent='請輸入 1～15 的整數後試算。';
  $('#budgetParts').replaceChildren();
  return;
 }
 const flight=value('flight'), food=value('food')*9, rail=value('rail');
 const rental=value('car')*state.car, activity=value('activity'), other=value('other');
 const lodging=lodgingCost(people);
 const total=people*(flight+food+rail+activity+other)+(lodging??0)+rental;
 const lodgingPerPerson=lodging===null?null:lodging/people;

 $('#perCost').textContent=lodging===null?'—':money(total/people);
 $('#allCost').textContent=lodging===null?'輸入三人房每晚房價後顯示全團預算':`${people} 人全團總預算　${money(total)}`;
 const parts=[['機票',flight],['八晚住宿分攤',lodgingPerPerson],['9 天餐飲',food],['大眾運輸',rail],['租車分攤',rental/people],['景點體驗',activity],['其他預備費',other]];
 $('#budgetParts').innerHTML=parts.map(([label,amount])=>`<div><span>${label}</span><b>${amount===null?'待輸入房價':money(amount)}</b></div>`).join('');
 saveBudget();
}
function copyDay(){let d=getDay(state.day),t=`2027/6/${11+state.day} ${d.title}\n交通：${d.transport}\n`+d.stops.map(a=>a.join('｜')).join('\n')+'\n注意：'+d.note;const cb=()=>{let btn=$('#copyDay');btn.textContent='已複製 ✓';setTimeout(()=>btn.textContent='複製當日行程　⧉',1500)};if(navigator.clipboard?.writeText){navigator.clipboard.writeText(t).then(cb).catch(()=>fallback(t,cb))}else fallback(t,cb)}function fallback(t,cb){let inp=document.createElement('textarea');document.body.appendChild(inp);inp.value=t;inp.select();document.execCommand('copy');inp.remove();cb()}
function exportJson(){const ds=dates.map((date,i)=>({day:i+1,date,...getDay(i)}));let content=JSON.stringify({destination:'札幌・北海道',dates:'2027/06/11 - 2027/06/19',plan:state.plan,carRentalDays:state.car,days:ds,hotels,notice:'規劃參考，非即時房價、班次或活動預約資訊'},null,2);let url=URL.createObjectURL(new Blob([content],{type:'application/json;charset=utf-8'}));let a=document.createElement('a');a.href=url;a.download='Sapporo-2027-9D8N-'+state.plan+'-'+state.car+'day.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),5000)}
function init(){
 readTripUrl();
 for(const [id,photo] of [['tourA','bluepond'],['tourB','otaru'],['tourC','flowers'],['storyImg','bluepond']]){
  $('#'+id).src=PHOTOS[photo];
 }
 for(const button of $$('[data-plan]')){
  button.onclick=()=>{
   state.plan=button.dataset.plan;
   fitCarToPlan();
   syncTripUrl();
   renderControls();
  };
 }
 for(const button of $$('[data-car]')){
  button.onclick=()=>{
   state.car=Number(button.dataset.car);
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
