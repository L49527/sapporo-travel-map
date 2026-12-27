'use strict';
const PHOTOS={"bluepond":"https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d4/Biei_Blue-pond.jpg/960px-Biei_Blue-pond.jpg","otaru":"https://thumb.wikimedia.org/wikipedia/commons/thumb/6/69/Otaru_Canal_Center.jpg/960px-Otaru_Canal_Center.jpg","flowers":"https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8a/Shikisai-no-oka.jpg/960px-Shikisai-no-oka.jpg","sapporoLilac":"https://thumb.wikimedia.org/wikipedia/commons/thumb/4/40/Odori_park_at_Sapporo_TV_tower.jpg/960px-Odori_park_at_Sapporo_TV_tower.jpg","farm":"https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cb/Farm_Tomita_2.jpg/960px-Farm_Tomita_2.jpg","shakotan":"https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5b/Cape_Kamui_HDR1.jpg/960px-Cape_Kamui_HDR1.jpg","noboribetsu":"https://thumb.wikimedia.org/wikipedia/commons/thumb/5/52/Jigokudani_%28Hell_Valley%29%2C_Noboribetsu_Onsen%2C_Hokkaido%2C_April_2023_05.jpg/960px-Jigokudani_%28Hell_Valley%29%2C_Noboribetsu_Onsen%2C_Hokkaido%2C_April_2023_05.jpg","hero":"https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5e/Sapporo_TV_Tower_at_Odori_Park_01.jpg/1280px-Sapporo_TV_Tower_at_Odori_Park_01.jpg",
 toya:"./assets/photos/toya-fireworks-cover.webp",
 festival:"https://thumb.wikimedia.org/wikipedia/commons/thumb/3/30/Yosakoi_Soran_Festival_2026%2C_Sapporo%3B_June_2026_%2813%29.jpg/960px-Yosakoi_Soran_Festival_2026%2C_Sapporo%3B_June_2026_%2813%29.jpg"
};
const dates=['6/11 五','6/12 六','6/13 日','6/14 一','6/15 二','6/16 三','6/17 四','6/18 五','6/19 六'];
const STAY_SCHEDULES={
 A:[
  {start:0,count:2,dates:'6/11–6/13',nights:'2 晚',city:'札幌',hotel:'THE GATE HOTEL 札幌 by HULIC',price:'¥111,504（約 NT$22,896）',cancel:'6/10 前免費取消',note:'含貴賓廳；早餐可於入住時加購。B1 直通地下步行空間，到札幌站 4 分鐘。',tip:'NT$22,896（¥111,504，已計入預算）・豪華三人房 34 m²・3 單人床・含貴賓廳（6/10 前免費取消）'},
  {start:2,count:2,dates:'6/13–6/15',nights:'2 晚',city:'富良野',hotel:'Winery Hotel and Condominium HITOHANA',price:'¥77,627（約 NT$15,940，未含稅）',cancel:'6/5 23:59 前免費取消；7 天內取消收 50%',note:'連住 2 晚不用搬行李；不含早餐，可前一晚先買或入住時加購。',tip:'NT$15,940（¥77,627，已計入預算・未含稅）・高級雙床房 36 m²・2 單人床＋沙發床・不含早餐（6/5 前免費取消）'},
  {start:4,count:1,dates:'6/15–6/16',nights:'1 晚',city:'洞爺湖',hotel:'洞爺湖萬世閣飯店 Lakeside Terrace',price:'¥83,981（約 NT$17,245）',cancel:'以訂單為準',note:'一泊二食；6 月湖上煙火約 20:45 施放，湖景房可直接看。訂單上請填抵達時間約 16:00。',backup:'洞爺湖乃之風渡假飯店',backupNote:'一泊二食・湖景房也能看煙火・參考價 ¥92,821・2027/6/8 前免費取消・目前尚未開放預訂',tip:'約 NT$17,245（¥83,981，已計入預算）・湖景高級客房（禁菸）35 m²・3 單人床・一泊二食；入住 15:00 起、退房 10:00 前'},
  {start:5,count:1,dates:'6/16–6/17',nights:'1 晚',city:'小樽',hotel:'OMO5 Otaru by Hoshino Resorts',price:'¥26,641（約 NT$5,470，未含稅）',cancel:'5/4 23:59 前免費取消；42 天內取消收 50%',note:'步行可到小樽運河與堺町通；不含早餐；停車請事先向飯店確認。',tip:'NT$5,470（¥26,641，已計入預算・未含稅）・三人房 30 m²・3 單人床・不含早餐（5/4 前免費取消）；停車請向飯店確認'},
  {start:6,count:2,dates:'6/17–6/19',nights:'2 晚',city:'札幌',hotel:'THE GATE HOTEL 札幌 by HULIC',price:'¥89,201（約 NT$18,316）',cancel:'以訂單為準',note:'和 6/11–13 同一間；6/17 還車後入住，6/18 購物戰利品直接提回房，6/19 走地下道搭 JR 去機場。',tip:'約 NT$18,316（¥89,201，已計入預算）・再住同一間；6/17 還車後入住，6/18 購物戰利品直接提回房，6/19 走地下道搭 JR 去機場'}
 ]
};

// Booked flights (STARLUX Airlines): 6/11 JX850 TPE 10:05 → CTS 15:10; 6/19 JX851 CTS 16:25 → TPE 19:35.
const BOOKED_FLIGHT_TIME='16:25';
function departureDay(){
 const stops=[
  ['上午視時間安排','整理退稅行李・札幌站周邊短暫購物','6/19 不排外圍景點；先核對免稅收據並將免稅品集中裝箱（利於海關抽檢），有餘裕再於札幌站周邊補買。'],
  ['11:00 前','退房、帶行李出發','THE GATE HOTEL 官方退房時間為 11:00 前；退房時直接帶走全部行李，不再寄放，接著從飯店 B1 走到札幌站（2026/11 新制退稅查驗的 30–60 分鐘緩衝已算在內）。'],
  ['11:10–11:25','離開札幌、前往新千歲機場','白天 JR 快速 Airport 約每 10 分鐘 1 班（從飯店 B1 走 Chi-Ka-Ho 進札幌站西改札）；以 60 分鐘估算車程與移動，抵新千歲國內線 B1 出改札先上 2F 買伴手禮／3F 吃午餐並裝入托運箱，再走 3F 連絡通路往國際線 3F。'],
  ['13:25 前','抵達國際線航廈','約 13:25 星宇開櫃前後轉往國際線 3F；托運前務必先依海關指示完成免稅確認（抽檢須出示商品），再交付托運行李。'],
  ['起飛前','安檢、出境及登機','過安檢出境後可至國際線免稅店補 ROYCE\' 生巧克力（附保冷袋）與酒類；確認報到與登機截止時間。']
 ];
 const note='採日本時間，以星宇 JX851 16:25 起飛前 3 小時抵機場倒推；因應 2026/11 退稅新制，建議再提早 30–60 分（約 11:10–11:25 搭 JR）。';
 return {
  title:'札幌購物・返台',
  flight:'late',
  flightTime:BOOKED_FLIGHT_TIME,
  desc:'星宇航空 JX851 直飛 16:25 新千歲（CTS）起飛 → 19:35 桃園（TPE）（4 小時 10 分，經濟艙 基本）。上午可視時間在札幌站周邊採買，請以抵達機場的時間為優先。',
  image:'city',transport:'JR',stay:'—（返台）',geo:'新千歳空港',stops,note
 };
}

const arrivalDay={
 title:'抵達札幌・YOSAKOI 索朗祭',
 desc:'搭星宇 JX850 10:05 桃園起飛、15:10 抵達新千歲，搭 JR 進市區入住 THE GATE HOTEL 札幌 by HULIC，晚上直接散步感受索朗祭熱鬧氛圍。',
 image:'festival',transport:'JR',stay:'札幌｜THE GATE HOTEL 札幌 by HULIC',geo:'THE GATE HOTEL 札幌 by HULIC',
 stops:[
  ['10:05','星宇航空 JX850 桃園 TPE 起飛','直飛 4 小時 5 分・經濟艙 超值；建議 07:35 前到桃園機場報到'],
  ['15:10–16:10','抵達新千歲機場','抵達 CTS（國際線）；入境、領取行李，走到 JR 站約 10 分鐘'],
  ['16:10–17:10','JR 快速 Airport 前往札幌站','白天約每 10 分鐘 1 班（車程 33–39 分）；抵札幌站走西改札口往南口下 Chi-Ka-Ho，直走約 4 分左側直結 HULIC SQUARE SAPPORO B1，搭電梯至 10F 大廳'],
  ['17:10–18:10','入住 THE GATE HOTEL 札幌 by HULIC','豪華三人房 34 m²・3 單人床，稍作休息並可體驗住客貴賓廳'],
  ['18:30–21:00','大通公園 YOSAKOI 索朗祭與薄野晚餐','步行至大通會場感受祭典，晚餐推薦薄野成吉思汗烤肉或湯咖哩']
 ],
 note:'6/11 週五適逢 YOSAKOI 索朗祭期間，大通與薄野晚餐尖峰人潮多，熱門餐廳建議提前訂位。'
};

const shoppingDay={
 title:'札幌完整購物日',
 desc:'目標是「全程不提重物逛街」：上午先掃飯店旁 5 分鐘內的札幌站 3 大主力並提回房間放，下午輕裝走地下街往南逛大通，藥妝留到晚餐後狸小路一次買齊。',
 image:'city',transport:'地下步行＋地鐵',stay:'札幌｜THE GATE HOTEL 札幌 by HULIC',geo:'大通・狸小路 札幌',
 stops:[
  ['09:30–10:00','飯店 B1 直入地下步行空間（或二條市場早午餐）','走 Chi-Ka-Ho 往北 4 分鐘即達札幌站南口，雨天免撐傘；早起派可先到大通站 34 號出口步行 5–7 分吃二條市場海鮮丼'],
  ['10:00–12:00','大丸札幌店（1F 美妝精品＋3F ANTEPRIMA/WIREBAG＋B1 甜點伴手禮）','趁剛開門人少先逛；3F ANTEPRIMA/WIREBAG 看鋼絲包；想吃根室花丸建議 11:00 前先到隔壁 Stellar Place 6F 抽號碼牌'],
  ['12:00–13:30','JR Tower Stellar Place（6F 午餐＋日系服飾／MUJI）','與大丸直通，吃完午餐順逛 Center／East 200+ 間日系選物與服飾'],
  ['13:30–15:00','札幌東急百貨 → 買完回飯店放重物休息','5–6F BicCamera 電器、7F UNIQLO／GU、8F HANDS 雜貨；買完走 5 分鐘先提回飯店卸貨'],
  ['15:15–18:15','輕裝南下大通（PARCO・moyuk LOFT・三越）','兩手空空走地下街 8–10 分鐘到大通：只挑想逛的動漫潮牌（PARCO）、文具雜貨（LOFT）或精品禮盒；大丸沒買到的 ANTEPRIMA 款式可到札幌三越再比一次'],
  ['18:30–21:30','薄野晚餐 → 狸小路夜間藥妝／COCONO 超市','吃完烤肉或湯咖哩，百貨 20:00 關門後正好接狸小路藥妝（Satudora／松本清／唐吉訶德）與超市水果；薄野站 5 號出口直結 COCONO、3 號出口／Pole Town 接狸小路']
 ],
 note:'2027 年適用先付含稅、機場離境確認退稅新制，要退稅的食品與藥妝先別吃用，收據集中收妥。路線細節見「札幌市區百貨購物選擇」。'
};

const PLAN_DAYS={
 A:[
  arrivalDay,
  {title:'北海道神宮・円山午餐・索朗祭',desc:'上午參拜北海道神宮與六花亭神宮茶屋，中午順吃円山教授。咖哩，下午回大通感受 YOSAKOI 索朗祭週六高潮。',image:'sapporoLilac',transport:'地鐵／計程車＋步行',stay:'札幌｜THE GATE HOTEL 札幌 by HULIC',geo:'北海道神宮 札幌',
   stops:[
    ['08:30–10:30','北海道神宮參拜・六花亭神宮茶屋','走地下街至大通站搭東西線到円山公園站（3 站約 5 分，3 號出口步行約 10–15 分；需手扶梯改走 1 號出口；3 人搭計程車約 12 分直達）；09:00 授與所與六花亭開門，買御守＋限定梅酒「神宮の梅」（500 ml，須托運）＋吃現烤判官餅'],
    ['10:35–12:30','円山午餐｜円山教授。（本店）','該店不可預約且座位少；建議 10:35 從神宮搭計程車直達店門（約 5 分、約 ¥800／車），趕 11:00 開門第一輪吃蝦高湯濃厚咖哩'],
    ['12:45–14:00','返回大通・飯店貴賓廳小憩','從円山教授。步行約 7 分至東西線西18丁目站 1 號出口搭 2 站回大通；大型購物與退稅集中到 6/18，免帶戰利品跑 5 天自駕'],
    ['14:00–18:00','大通公園 YOSAKOI 索朗祭週六主場','欣賞全日最熱鬧的街舞演出，中間可隨時回飯店貴賓廳小憩'],
    ['18:30–21:00','薄野晚餐・狸小路夜逛','週六晚間人潮多，建議先預約座位並早點休息準備隔天啟程']
   ],note:'北海道神宮 6 月 06:00–17:00 開放，授與所與六花亭 09:00 營業。隔天一早退房在札幌站北口／東側取車展開 5 天環狀自駕；今晚先把過夜行李與台灣駕照＋日文譯本備妥。'},
  {title:'札幌取車・富田農場・HITOHANA',desc:'從札幌取車展開 5 天自駕（6/17 同店還車免異地費），中午到中富良野的富田農場看初夏花田，傍晚入住富良野 HITOHANA。',image:'farm',transport:'自駕第 1 天',stay:'富良野｜Winery Hotel and Condominium HITOHANA',drive:'133 km · 約 2 小時 15 分',geo:'ファーム富田 北海道',
   stops:[
    ['08:30–09:30','札幌退房・札幌站北口／東側取車','6/17 同店還車免異地還車費；6/13 週日適逢索朗祭最終日，選車站北側或東側門市取車直接上札幌北 IC，可避開大通交管。可先向 THE GATE HOTEL 確認寄放 1–2 件大行李箱（含玻璃瓶梅酒）'],
    ['09:30–11:45','自駕前往中富良野・富田農場','約 123 km、純行車約 2 小時；中途在休息站停 15 分鐘'],
    ['12:00–15:00','富田農場・午餐與哈密瓜甜點','6 月中旬以初夏花卉與花田散步為主，薰衣草通常要到 7 月盛開'],
    ['15:15–17:30','Furano Marche 採買隔日早餐 → 入住 HITOHANA','富田農場→HITOHANA 約 10 km、15 分鐘；入住 15:00–22:00，連住 2 晚。Furano Marche 6/20 前 18:00 打烊，先買好明天早餐'],
    ['17:30–19:30','富良野市區晚餐','因「唯我獨尊」「福壽司」週一公休，想吃這兩間建議排在今晚（週日）；另備燒肉まんぐう、涮涮鍋千成等']
   ],note:'出發前請確認 ETC 卡、HEP 高速公路周遊券與全員台灣駕照正本＋指定日文譯本。'},
  {title:'美瑛・四季彩之丘・青池・白鬚瀑布',desc:'從富良野往北到美瑛，看四季彩之丘花田、白金青池與白鬚瀑布，傍晚回富良野續住 HITOHANA。',image:'bluepond',transport:'自駕第 2 天',stay:'富良野｜Winery Hotel and Condominium HITOHANA',drive:'84 km · 約 1 小時 50 分',geo:'白金青い池 美瑛',
   stops:[
    ['08:30–09:00','HITOHANA 出發 → 美瑛','富良野→四季彩之丘約 26 km、30 分鐘'],
    ['09:00–11:30','四季彩之丘・美瑛拼布之路','6 月中旬花田剛開始，可搭園內拖拉機巴士；沿丘陵景觀道路拍照'],
    ['11:45–13:00','美瑛午餐','四季彩之丘園內 Phlox Hall（只收現金）或同區 Lunch＆Cafe風最順路；想吃法式就去美瑛站旁 ASPERGES（週一營業，先訂位）'],
    ['13:30–15:00','白金青池・白鬚瀑布','四季彩之丘→青池約 16 km、20 分鐘，青池→白鬚瀑布約 3 km；注意步道熊出沒告示'],
    ['15:00–16:00','回富良野（續住 HITOHANA）','白鬚瀑布→富良野約 38 km、40 分鐘'],
    ['16:15–17:30','順路備選｜富良野起司工房・葡萄酒工廠','回程順路；試吃起司與冰淇淋，駕駛勿試飲酒類'],
    ['17:30–19:30','順路備選｜森林精靈露台黃昏與晚餐','木屋小店傍晚點燈最有氣氛；今日週一，唯我獨尊與福壽司公休，請選其他營業店家']
   ],note:'白鬚瀑布周邊自然步道請走主要觀景區，勿深入林道。起司工房與精靈露台是順路備選，累了可直接回飯店。明天長途南下，晚上先加滿油。'},
  {title:'富良野南下・洞爺湖萬世閣',desc:'從富良野直接南下洞爺湖溫泉，中午抵達溫泉街用餐散步，下午入住萬世閣一泊二食並看湖上煙火。',image:'toya',transport:'自駕第 3 天',stay:'洞爺湖｜洞爺湖萬世閣飯店 Lakeside Terrace',drive:'215 km · 約 3 小時 30 分（順路單停登別多約 15 km）',geo:'洞爺湖温泉 北海道',
   stops:[
    ['08:30–09:00','HITOHANA 退房出發','全程最長車程日；油在前一晚先加滿，09:00 準時上路'],
    ['09:00–13:00','南下洞爺湖（道東道→道央道）','約 215 km、純行車約 3 小時 30 分；中途在占冠 PA 或休息站停 15–30 分鐘，約 12:45–13:00 抵洞爺湖；兩位駕駛可輪流開'],
    ['12:15–14:30','順路備選｜登別地獄谷','到洞爺湖之前的順路站，僅多約 15 km：約 12:15 到登別，在溫泉街吃完午餐後 13:30 離開，約 14:30 到洞爺湖；選這站就跳過下一段的洞爺湖午餐'],
    ['13:00–15:00','洞爺湖溫泉街午餐・湖畔足湯散步','可吃「望羊蹄」老字號洋食（午餐 L.O. 14:30）或「仙堂庵」湖景和食；順逛わかさいも本舗'],
    ['15:00–16:00','抵達洞爺湖溫泉・萬世閣入住','入住 15:00 起，一泊二食；入房後可先泡湯欣賞湖景'],
    ['17:30–19:15','飯店一泊二食晚餐','入住時優先選早場用餐，從容吃完休息後準備看煙火'],
    ['20:30–21:15','洞爺湖夜間湖上煙火與泡湯','6 月適逢洞爺湖長期煙火大會（天候許可每晚約 20:45 施放），建議到戶外湖畔觀看']
   ],note:'今日為週二（6/15），洞爺湖望羊蹄、仙堂庵皆正常營業；若順路去登別，部分店家（如北登のおうどん）週二公休，下方餐廳卡片會自動標示。'},
  {title:'洞爺湖・二世谷高橋牧場・小樽',desc:'早上從洞爺湖經筒倉展望台到二世谷高橋牧場午餐，下午趁 18:00 打烊前先逛小樽堺町通，傍晚看運河日落點燈夜景。',image:'otaru',transport:'自駕第 4 天',stay:'小樽｜OMO5 Otaru by Hoshino Resorts',drive:'123 km · 約 2 小時 20 分（有珠山往返另加約 15 km）',geo:'小樽運河 北海道',
   stops:[
    ['06:30–08:00','晨間露天溫泉・飯店早餐','萬世閣一泊二食含早餐；早起可再泡一次溫泉看湖面晨景'],
    ['08:00–08:30','順路備選｜溫泉街碼頭・馬達天鵝船','步行可到，約 30 分鐘 ¥3,000；首班時間與天候停駛請前一晚向櫃檯確認'],
    ['09:00–09:45','退房（10:00 前）→ 筒倉展望台短停','洞爺湖→二世谷必經筒倉展望台（サイロ展望台），零繞路停 15 分鐘拍洞爺湖全景'],
    ['09:15–10:30','順路備選｜有珠山纜車・昭和新山','退房後往南開約 15 分鐘；纜車約 6 分鐘登山頂，看火口原與洞爺湖全景'],
    ['11:15–13:30','二世谷高橋牧場・午餐與霜淇淋','可選 PRATIVO 蔬菜自助餐廳或 MANDRIANO 窯烤披薩，再吃泡芙與霜淇淋賞羊蹄山'],
    ['13:30–15:30','自駕前往小樽・OMO5 入住','約 69 km、約 1 小時；入住 15:00 起，停車場請事先向飯店確認'],
    ['15:30–18:00','先逛小樽堺町通商店街（18:00 前）','LeTAO、北菓樓、六花亭、音樂盒堂與北一硝子多在 17:30–18:00 打烊；想喝「銀の鐘 1号館」帶走 Hello Kitty 紀念杯建議 17:00 前入座 2F 喫茶！'],
    ['18:00–20:30','小樽壽司／炸雞晚餐・19:15 運河日落點燈夜景','6 月小樽日落約 19:18，飯後或傍晚散步看藍調時段的小樽運河點燈']
   ],note:'天鵝船、有珠山纜車是順路備選：去有珠山的話約 10:30 才離開洞爺湖。小樽市區單行道多、運河周邊停車位緊湊，請事先向 OMO5 確認停車方式。今日週三（6/16），政壽司本店與伊勢鮨駅中店公休，請留意下方營業標記。'},
  {title:'積丹半島・神威岬・返回札幌還車',desc:'趁早探訪夢幻「積丹藍」神威岬與搶吃週四有營業的海膽名店，傍晚回札幌先至飯店卸行李再還車，完成約 730 km 環狀壯遊。',image:'shakotan',transport:'自駕第 5 天',stay:'札幌｜THE GATE HOTEL 札幌 by HULIC',drive:'174 km · 約 3 小時 27 分',geo:'神威岬 北海道',
   stops:[
    ['08:00–10:30','小樽出發經余市海岸 → 神威岬','今日早餐建議輕食留胃給海膽丼；08:00 出發可避開積丹海膽售完潮，視風勢走訪神威岬女人禁制之門步道（來回約 60–75 分）'],
    ['11:00–13:00','積丹海膽丼午餐（6 月正值海膽季）','今日週四僅「みさき」「食堂 鱗晃」等少數名店營業，11:00 前入店最穩妥'],
    ['13:15–14:45','島武意海岸展望或余市短暫停留','積丹藍海岸線；若風雨大可提早改逛余市蒸餾所賣店（注意柿崎商店週四亦公休）或小樽室內景點'],
    ['14:45–18:00','返回札幌：先至 THE GATE HOTEL 卸行李 → 加油還車','今日約 174 km（純行車 3 小時 27 分），車程僅次於 6/15；建議先開到飯店門口讓旅伴與行李下車，再單人去加油還車最輕鬆'],
    ['18:30–21:00','入住札幌後段飯店與薄野晚餐','還車後完全卸下駕駛負擔，享受市區美食']
   ],note:'重要：今日為週四（6/17），積丹多數海膽名店（中村屋、ふじ鮨、すぎ乃）與余市柿崎商店週四公休，建議鎖定「お食事処 みさき」或「食堂 鱗晃」並提早抵達！神威岬遇強風可能關閉步道。'},
  shoppingDay,
  null
 ]
};

const variations={
 A:{
  label:'山湖海環狀路線',
  shortLabel:'自駕 5 天 · 約 730 km',
  carDays:5,
  intro:'一次欣賞丘陵、森林、湖泊、火山與海岸五種自然景觀，富良野連住 2 晚，含積丹半島與小樽住宿 1 晚。',
  short:'丘陵 · 森林 · 湖泊 · 火山 · 海岸',
  notice:'自駕 5 天共約 730 km（札幌同店借還，純行車約 13 小時半，不含順路備選、用餐與休息）。6/15 富良野→洞爺湖約 215 km 為最長車程日。6/17 週四積丹多家海膽名店公休，請先確認營業。',
  modeExplainer:'6/11–12 札幌搭 JR／地鐵；6/13 在札幌取車連開 5 天走環狀線（富田農場→富良野連住 2 晚→美瑛→洞爺湖→二世谷→小樽→積丹），6/17 札幌同店還車；6/18–19 搭地鐵與 JR。',
  routes:[
   ['6/13（133 km · 約 2h15m）','札幌取車 → 富田農場 → 住富良野 HITOHANA'],
   ['6/14（84 km · 約 1h50m）','富良野 → 美瑛・四季彩之丘 → 青池 → 白鬚瀑布 → 富良野（續住 HITOHANA）'],
   ['6/15（215 km · 約 3h30m）','HITOHANA → 洞爺湖萬世閣（順路備選：登別地獄谷）'],
   ['6/16（123 km · 約 2h20m）','洞爺湖 → 二世谷高橋牧場 → OMO5 小樽（順路備選：天鵝船、有珠山纜車）'],
   ['6/17（174 km · 3h27m）','小樽 → 積丹半島・神威岬 → 札幌還車（住札幌）']
  ],
  mapQuery:'神威岬 北海道'
 }
};

const hotels=[
 {name:"THE GATE HOTEL 札幌 by HULIC",photos:[{src:"./assets/photos/gate-hotel-sapporo-exterior.webp",label:"外觀"},{src:"./assets/photos/gate-hotel-sapporo-room.webp",label:"豪華三人房"},{src:"./assets/photos/gate-hotel-sapporo-bath.webp",label:"大浴場"}],checkIn:"14:00 起",checkOut:"11:00 前",meals:"不含早餐（可於入住時加購）",en:"THE GATE HOTEL SAPPORO by HULIC",area:"札幌站南口・北3條西3丁目",rating:"4 星級 · Booking 9.3",selected:true,description:"6/11–6/13 札幌前段 2 晚（¥111,504，約 NT$22,896，6/10 前免費取消）與 6/17–6/19 札幌後段 2 晚（¥89,201，約 NT$18,316）都已訂這間，前後同一間不用重新熟悉環境（可詢問飯店 6/13→6/17 寄放大行李箱）。位於北3條西3丁目 1-44，緊鄰札幌站南口與地下步行空間，散步去大通看 YOSAKOI 與 6/18 購物都超方便。",url:"https://www.gate-hotel.jp/sapporo/",bookingUrl:"https://www.booking.com/hotel/jp/the-gate-zha-huang-by-hulic.zh-tw.html",photo:"./assets/photos/gate-hotel-sapporo-exterior.webp",photoAlt:"./assets/photos/gate-hotel-sapporo-room.webp",photoSource:"https://www.booking.com/hotel/jp/the-gate-zha-huang-by-hulic.zh-tw.html",photoAltSource:"https://www.booking.com/hotel/jp/the-gate-zha-huang-by-hulic.zh-tw.html",roomType:"豪華三人房（可使用貴賓廳・禁菸）｜3 張單人床",roomSizes:[{"area":34}],roomSizeSource:"https://www.booking.com/hotel/jp/the-gate-zha-huang-by-hulic.zh-tw.html",facilities:"住客專用大浴場、貴賓廳（Premium Lounge）、健身中心、免費 Wi‑Fi、咖啡機、電熱水壺、冰箱；早餐可於入住時加購；洗衣：館內無投幣洗衣公告，請於入住前確認送洗服務"},
 {name:"Winery Hotel and Condominium HITOHANA",photos:[{src:"./assets/photos/hotels/hitohana-exterior.webp",label:"外觀"},{src:"./assets/photos/hotels/hitohana-room.webp",label:"高級雙床房"},{src:"./assets/photos/hotels/hitohana-living.webp",label:"客房起居區"}],checkIn:"15:00–22:00",checkOut:"11:00 前",meals:"不含早餐（可於入住時加購，TWD 657）",en:"Winery Hotel and Condominium HITOHANA",area:"富良野・北之峰町 23-10",rating:"4 星級",selected:true,description:"6/13–6/15 富良野中段住宿（Booking 2 晚 ¥77,627，約 TWD 15,940，房價未含稅與其他費用，已計入 15% Genius 折扣）。位於北之峰町，靠近富良野滑雪場與森林精靈露台，連住 2 晚不必每天搬行李。6/5 23:59（當地時間）前可免費取消；入住日前 7 天內取消收 50%，未入住收全額。電話 +81 167-23-8800。",url:"https://www.google.com/maps/search/?api=1&query=Winery+Hotel+and+Condominium+HITOHANA+Furano",photo:"./assets/photos/hotels/hitohana-exterior.webp",photoSource:"https://www.booking.com/hotel/jp/hitohana.zh-tw.html",photoAlt:"./assets/photos/hotels/hitohana-room.webp",photoAltSource:"https://www.booking.com/hotel/jp/hitohana.zh-tw.html",roomType:"高級雙床房｜2 張單人床＋1 張沙發床（3 位成人）",roomSizes:[{"area":36}],roomSizeSource:"https://www.booking.com/",facilities:"免費 Wi‑Fi、空調、景觀、平面電視、加長床（>2 m）；早餐不含，可於入住時加購（TWD 657）；入住 15:00–22:00、退房 11:00 前；洗衣：訂單未列，請於入住前向飯店確認"},
 {name:"OMO5 Otaru by Hoshino Resorts",photos:[{src:"./assets/photos/hotels/omo5-otaru-exterior.webp",label:"外觀"},{src:"./assets/photos/hotels/omo5-otaru-room.webp",label:"三人房"},{src:"./assets/photos/hotels/omo5-otaru-cafe.webp",label:"早餐餐廳"}],checkIn:"15:00–00:00",checkOut:"11:00 前",meals:"不含早餐（可於入住時加購，TWD 472）",en:"OMO5 Otaru by Hoshino Resorts",area:"小樽・色內 1-6-31（小樽運河旁）",rating:"4 星級",selected:true,description:"6/16–6/17 小樽住宿（Booking 1 晚 ¥26,641，約 TWD 5,470，房價未含稅與其他費用，已計入 10% Genius 折扣）。位於小樽色內，步行可到小樽運河與堺町通。5/4 23:59（當地時間）前可免費取消；入住日前 42 天內取消收 50%，未入住收全額。電話 +81 50-3134-8096。",url:"https://www.google.com/maps/search/?api=1&query=OMO5+Otaru+by+Hoshino+Resorts",photo:"./assets/photos/hotels/omo5-otaru-exterior.webp",photoSource:"https://www.booking.com/hotel/jp/omo5-otaru-by-hoshino-resorts.zh-tw.html",photoAlt:"./assets/photos/hotels/omo5-otaru-room.webp",photoAltSource:"https://www.booking.com/hotel/jp/omo5-otaru-by-hoshino-resorts.zh-tw.html",roomType:"三人房｜3 張單人床（3 位成人）",roomSizes:[{"area":30}],roomSizeSource:"https://www.booking.com/",facilities:"免費 Wi‑Fi、房內衛浴、空調、平面電視；早餐不含，可於入住時加購（TWD 472）；入住 15:00–00:00、退房 11:00 前；停車與洗衣：訂單未列，請於入住前向飯店確認"},
 {name:"洞爺湖萬世閣飯店 Lakeside Terrace",photos:[{src:"./assets/photos/hotels/toya-manseikaku-exterior.webp",label:"外觀"},{src:"./assets/photos/hotels/toya-manseikaku-room.webp",label:"湖景客房"},{src:"./assets/photos/hotels/toya-manseikaku-bath.webp",label:"湖景大浴場"}],checkIn:"15:00 起",checkOut:"10:00 前",meals:"一泊二食（晚餐＋早餐）",en:"Toyako Manseikaku Hotel Lakeside Terrace",area:"洞爺湖溫泉 21（溫泉街湖畔）",rating:"4 星級・一泊二食",selected:true,description:"6/15–6/16 洞爺湖住宿，湖景高級客房（禁菸）一泊二食。位於洞爺湖溫泉街湖畔，步行可到遊船碼頭；6 月湖上煙火約 20:45 施放，湖景房可直接看，到戶外看更震撼。入住 15:00 起、退房 10:00 前。總房價 ¥83,981（約 NT$17,245）；取消期限請以訂單為準。",url:"https://www.google.com/maps/search/?api=1&query=%E6%B4%9E%E7%88%BA%E6%B9%96%E4%B8%87%E4%B8%96%E9%96%A3%E3%83%9B%E3%83%86%E3%83%AB%E3%83%AC%E3%82%A4%E3%82%AF%E3%82%B5%E3%82%A4%E3%83%89%E3%83%86%E3%83%A9%E3%82%B9",photo:"./assets/photos/hotels/toya-manseikaku-exterior.webp",photoAlt:"./assets/photos/hotels/toya-manseikaku-room.webp",photoSource:"https://www.booking.com/hotel/jp/toyako-manseikaku-lakeside-terrace.zh-tw.html",photoAltSource:"https://www.booking.com/hotel/jp/toyako-manseikaku-lakeside-terrace.zh-tw.html",roomType:"湖景高級客房（禁菸）｜3 張單人床（3 位成人）",roomSizes:[{area:35}],roomSizeSource:"https://www.google.com/maps/search/?api=1&query=%E6%B4%9E%E7%88%BA%E6%B9%96%E4%B8%87%E4%B8%96%E9%96%A3%E3%83%9B%E3%83%86%E3%83%AB%E3%83%AC%E3%82%A4%E3%82%AF%E3%82%B5%E3%82%A4%E3%83%89%E3%83%86%E3%83%A9%E3%82%B9",facilities:"私人衛浴（淋浴）、衣櫃、保險箱、吹風機、電熱水壺、浴衣、暖氣、平面電視、湖景；含早餐與晚餐（Ryokan meal）；停車與洗衣請於入住前向飯店確認"},
 {name:"洞爺湖乃之風渡假飯店",bookingUrl:"https://www.booking.com/hotel/jp/the-lake-view-toya.zh-tw.html",photos:[{src:"./assets/photos/hotels/toya-nonokaze-exterior.webp",label:"外觀"},{src:"./assets/photos/hotels/toya-nonokaze-room.webp",label:"湖景客房"},{src:"./assets/photos/hotels/toya-nonokaze-bath.webp",label:"湖景露天浴池"}],checkIn:"以飯店公告為準",checkOut:"以飯店公告為準",meals:"一泊二食（晚餐吃到飽＋早餐）",en:"Toyako Nonokaze Resort",area:"洞爺湖溫泉街・湖畔",rating:"溫泉旅館・一泊二食",selected:false,description:"6/15–6/16 洞爺湖原首選（已改訂萬世閣 Lakeside Terrace）；若之後開放預訂可再比較。位於洞爺湖溫泉街湖畔，湖景房可直接看 6 月湖上煙火。目標方案「彈性＋一泊二食」1 晚參考價 ¥92,821（原價 ¥103,134），2027/6/8 前免費取消、6/6 前無需付款。目前尚無法預訂，開放後再訂並計入預算。",url:"https://www.google.com/maps/search/?api=1&query=%E6%B4%9E%E7%88%BA%E6%B9%96+%E4%B9%83%E3%81%AE%E9%A2%A8%E3%83%AA%E3%82%BE%E3%83%BC%E3%83%88",photo:"./assets/photos/hotels/toya-nonokaze-exterior.webp",photoAlt:"./assets/photos/hotels/toya-nonokaze-room.webp",photoAltSource:"https://www.booking.com/hotel/jp/the-lake-view-toya.zh-tw.html",photoSource:"https://www.booking.com/hotel/jp/the-lake-view-toya.zh-tw.html",roomType:"禁煙湖景客房（設榻榻米區）｜2 張單人床＋3 張日式床鋪（3 位成人）",roomSizes:[{"area":39}],roomSizeSource:"https://www.google.com/maps/search/?api=1&query=%E6%B4%9E%E7%88%BA%E6%B9%96+%E4%B9%83%E3%81%AE%E9%A2%A8%E3%83%AA%E3%82%BE%E3%83%BC%E3%83%88",facilities:"私人衛浴、電話、湖景、平面電視；含早餐與晚餐；溫泉大浴場、停車與洗衣請於預訂前向飯店確認",tips:["晚餐吃到飽：入住時向櫃檯預約 17:00 第一場窗邊座位；這場不限用餐時間", "9 樓露天溫泉：飯後去泡，煙火前可看夕陽，不需預約", "湖上煙火 20:45：飯店前 Nonokaze Café 一帶與湖畔同時施放，建議到戶外看", "飯店正前方就是遊船與天鵝船碼頭：推薦馬達天鵝船，30 分鐘 ¥3,000，不用自己划", "計程車可請櫃檯預約，到洞爺站約 ¥2,700（我們自駕，僅備用）"]},
];

const railEstimate={A:1200};
function updateTransitLinks(){
 const sources=[
  ['JR 北海道：新千歲機場交通','https://www.jrhokkaido.co.jp/global/english/travel/airport.html'],
  ['JR 北海道：時刻表查詢','https://www.jrhokkaido.co.jp/network/station/station.html'],
  ['JR 北海道：即時運行狀態','https://www3.jrhokkaido.co.jp/webunkou/index_en.html'],
  ['札幌市營地鐵：官方時刻表','https://www.city.sapporo.jp/st/s110/113189.html'],
  ['北海道高速公路周遊券（HEP）','https://en.driveplaza.com/drawari/hokkaido_expass/']
 ];
 sources.push(['日本自駕駕照譯本規定（JAF）','https://english.jaf.or.jp/driving-in-japan/drive-in-japan/switch-to-japanese-license']);
 $('#transitNote').textContent='出發前確認 HEP 高速公路周遊券與 ETC 卡。';
 $('#transitResources').innerHTML=sources.map(([label,url])=>
  `<a href="${url}" target="_blank" rel="noopener noreferrer">${label} ↗</a>`).join('');
}
function adjustRailEstimate(){let el=document.getElementById('rail'); if(!el || el.dataset.manuallyEdited==='yes')return;el.value=railEstimate[state.plan];}

const state={plan:'A',car:5,day:0,flight:'late',flightTime:BOOKED_FLIGHT_TIME};
// ui-polish.js reads the current day through window.state (a top-level const is not a window property).
if(typeof window!=='undefined')window.state=state;

function readTripUrl(){
 const params=new URLSearchParams(location.search);
 const day=params.get('day');
 // Plan B was archived on 2026-12-12; old ?plan=B or ?plan=C links open plan A.
 state.plan='A';
 state.car=variations[state.plan].carDays;
 state.day=/^[1-9]$/.test(day)?Number(day)-1:0;
 state.flight='late';
 state.flightTime=BOOKED_FLIGHT_TIME;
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

function setTripParams(url){
 url.searchParams.set('plan',state.plan);
 url.searchParams.set('car',String(state.car));
 url.searchParams.set('day',String(state.day+1));
 url.searchParams.delete('flight');
 url.searchParams.delete('flightTime');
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
 if(!field||!status)return;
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

const BUDGET_STORE='sapporo2027_budget_v7';
// v6 stored every field on each visit, so old default prices stayed after index.html changed.
const BUDGET_STORE_V6='sapporo2027_budget_v6';
const V6_OLD_DEFAULTS={flight:['25905','24801']};
const BUDGET_FIELDS=['flight','roomBooked','roomBooked2','roomBooked3','roomBooked4','roomBooked5','rail','car'];
// Retain previous personal estimates in storage only, outside the trip total.
const archivedEstimates={};
const excludedFields=['food','activity','other'];
// Save only the fields the visitor changed; the others follow the defaults in index.html.
function saveBudget(){
 try{
  const data={...archivedEstimates};
  for(const id of BUDGET_FIELDS){
   const field=$('#'+id);
   if(!field||field.value===''||field.value===field.defaultValue)continue;
   if(id==='rail'&&field.dataset.manuallyEdited!=='yes')continue;
   data[id]=field.value;
  }
  localStorage.setItem(BUDGET_STORE,JSON.stringify(data));
  localStorage.removeItem(BUDGET_STORE_V6);
 }catch(_){}
}
function readBudgetStore(key){
 try{
  const data=JSON.parse(localStorage.getItem(key));
  return data&&typeof data==='object'?data:null;
 }catch(_){return null;}
}
// Keep the amounts typed in v6, but drop the ones that are only old defaults.
function budgetFromV6(){
 const old=readBudgetStore(BUDGET_STORE_V6);
 if(!old)return null;
 const data={};
 for(const id of [...BUDGET_FIELDS,...excludedFields]){
  const saved=String(old[id]??'');
  if(!saved||(V6_OLD_DEFAULTS[id]||[]).includes(saved))continue;
  if(id==='rail'&&!old.railEdited)continue;
  data[id]=saved;
 }
 return data;
}
function restoreBudget(){
 const data=readBudgetStore(BUDGET_STORE)||budgetFromV6();
 if(!data)return;
 for(const id of excludedFields)if(data[id]!=null)archivedEstimates[id]=data[id];
 for(const id of BUDGET_FIELDS){
  const field=$('#'+id);
  if(!field||data[id]==null||data[id]==='')continue;
  field.value=String(data[id]).slice(0,12);
  if(id==='rail')field.dataset.manuallyEdited='yes';
 }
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
 noboribetsu:'登別地獄谷',
 toya:'洞爺湖湖上煙火',
 shakotan:'積丹神威岬',
};
function getDay(i){
 if(i===8)return departureDay();
 return PLAN_DAYS[state.plan][i];
}
function stayForDay(day){
 const stay=STAY_SCHEDULES[state.plan].find(s=>day>=s.start&&day<s.start+s.count);
 if(!stay)return null;
 return {stay,hotel:hotels.find(h=>h.name===stay.hotel)||null,night:day-stay.start+1};
}
const BED_ICON='<svg class="stay-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M3 18V7M3 14h18v4M21 14v-2a3 3 0 0 0-3-3h-7v5M7 11.5a1.5 1.5 0 1 0 0-.01" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';
function stayFacts(h,s){
 const size=(h.roomSizes||[]).map(r=>`${r.label?r.label+' ':''}${r.area} m²（約 ${(r.area*0.3025).toFixed(1)} 坪）`).join('、');
 const rows=[['房型',h.roomType],['面積',size],['餐食',h.meals],['入住／退房',h.checkIn&&h.checkOut?`入住 ${h.checkIn}・退房 ${h.checkOut}`:''],['房價',s?.price],['取消',s?.cancel]].filter(r=>r[1]);
 return `<dl class="stay-card-facts">${rows.map(([k,v])=>`<div><dt>${k}</dt><dd>${clean(v)}</dd></div>`).join('')}</dl>`;
}
function stayLinks(h){
 const map='https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(h.en||h.name);
 const links=[[map,'Google Maps']];
 if(h.url&&!/google\.com\/maps/.test(h.url))links.push([h.url,'飯店官網']);
 if(h.bookingUrl)links.push([h.bookingUrl,'Booking']);
 return `<div class="stay-card-actions">${links.map(([u,t])=>`<a href="${clean(u)}" target="_blank" rel="noopener noreferrer">${t} <span aria-hidden="true">↗</span><span class="sr-only">（另開新分頁）</span></a>`).join('')}</div>`;
}
function stayPhoto(h){
 const shots=(Array.isArray(h.photos)&&h.photos.length?h.photos:[{src:h.photo,label:'外觀'},{src:h.photoAlt,label:'客房'}]).filter((p,i,a)=>p.src&&a.findIndex(x=>x.src===p.src)===i);
 const slides=shots.map(p=>p.src),labels=shots.map(p=>p.label||'');
 const tabs=shots.length>1?`<div class="stay-photo-tabs" role="group" aria-label="切換飯店照片">${shots.map((p,i)=>`<button type="button" data-photo-index="${i}" aria-pressed="${i===0}">${clean(p.label)}</button>`).join('')}</div>`:'';
 return `<figure class="stay-card-photo hotel-photo${slides.length>1?' is-rotating':''}" data-slides="${clean(JSON.stringify(slides))}" data-labels="${clean(JSON.stringify(labels))}"><img loading="lazy" decoding="async" width="1200" height="800" src="${clean(slides[0])}" data-fallback="${clean(h.photoFallback||'')}" alt="${clean(h.name)}：${clean(labels[0]||'外觀')}"><figcaption>${tabs}${h.photoNote?`<span>${clean(h.photoNote)}</span>`:''}<a href="${clean(h.photoSource)}" target="_blank" rel="noopener noreferrer">照片來源 ↗<span class="sr-only">（另開新分頁）</span></a></figcaption></figure>`;
}
function renderStayCard(day){
 const host=$('#dayStayCard');
 if(!host)return;
 hotelPhotoTimers.splice(0).forEach(clearInterval);
 if(typeof window!=='undefined'&&window.__hotelIos){window.__hotelIos.splice(0).forEach(o=>{try{o.disconnect()}catch(_){}});}
 const found=stayForDay(day);
 if(!found||!found.hotel){
  host.className='stay-card is-none';
  host.innerHTML=`<div class="stay-card-copy"><p class="stay-card-kicker">${BED_ICON}<span>TONIGHT'S STAY</span></p><h4 id="stayCardTitle">返台，無住宿</h4><p class="stay-card-note">今日退房前往新千歲機場返台。</p></div>`;
  return;
 }
 const {stay,hotel:h,night}=found;
 const continued=night>1;
 const backup=stay.backup?hotels.find(x=>x.name===stay.backup):null;
 const kicker=`<p class="stay-card-kicker">${BED_ICON}<span>TONIGHT'S STAY</span><span class="stay-card-night">第 ${night} 晚／共 ${stay.count} 晚</span></p>`;
 const head=`<h4 id="stayCardTitle">${clean(h.name)}</h4><p class="stay-card-en">${h.en&&h.en!==h.name?clean(h.en)+' · ':''}${clean(h.area)}</p>`;
 const more=`<details class="stay-card-more"><summary>飯店介紹與設施</summary><p>${clean(h.description)}</p><p><b>設施</b>　${clean(h.facilities||'請依飯店公告確認')}</p>${h.roomSizeSource?`<p><a href="${clean(h.roomSizeSource)}" target="_blank" rel="noopener noreferrer">房型規格來源 ↗</a></p>`:''}</details>`;
 const backupShot=backup&&Array.isArray(backup.photos)&&backup.photos[0]?backup.photos[0].src:(backup&&backup.photo)||'';
 const backupBlock=backup?`<aside class="stay-backup" aria-labelledby="stayBackupTitle">${backupShot?`<img class="stay-backup-photo" loading="lazy" decoding="async" width="1200" height="800" src="${clean(backupShot)}" alt="${clean(backup.name)}：外觀">`:''}<div class="stay-backup-body"><p class="stay-backup-kicker">BACKUP · 備選住宿</p><h5 id="stayBackupTitle">${clean(backup.name)}</h5>${stay.backupNote?`<p class="stay-backup-note">${clean(stay.backupNote)}</p>`:''}${stayLinks(backup)}<details class="stay-backup-more"><summary>房型與比較細節</summary><p>${clean(backup.description)}</p>${stayFacts(backup,null)}${Array.isArray(backup.tips)&&backup.tips.length?`<ul>${backup.tips.map(t=>`<li>${clean(t)}</li>`).join('')}</ul>`:''}</details></div></aside>`:'';
 if(continued){
  host.className='stay-card is-continued';
  host.innerHTML=`<div class="stay-card-copy">${kicker}${head}<p class="stay-card-note">續住同一間，不用搬行李。</p><details class="stay-card-more"><summary>房型、房價與入住資訊</summary>${stayFacts(h,stay)}<p>${clean(stay.note)}</p>${stayLinks(h)}</details></div>`;
  return;
 }
 host.className='stay-card';
 host.innerHTML=`<div class="stay-card-copy">${kicker}${head}<p class="stay-card-note">入住 ${clean(h.checkIn)}　退房 ${clean(h.checkOut)}</p>${stayLinks(h)}<details class="stay-card-more"><summary>房型、早餐與房價</summary>${stayFacts(h,stay)}<p class="stay-card-note">${clean(stay.note)}</p>${backupBlock}</details>${more}</div>${stayPhoto(h)}`;
 startStayPhotos(host);
}
function startStayPhotos(root){
 root.querySelectorAll('.hotel-photo img').forEach(img=>img.addEventListener('error',()=>{const fallback=img.dataset.fallback;if(fallback&&img.src!==fallback){img.src=fallback;return}img.closest('.hotel-photo')?.classList.add('photo-missing')}));
 root.querySelectorAll('.hotel-photo.is-rotating').forEach(figure=>{
  const img=figure.querySelector('img');
  let slides=[],labels=[];
  try{slides=JSON.parse(figure.dataset.slides||'[]');labels=JSON.parse(figure.dataset.labels||'[]');}catch(_){return;}
  const buttons=[...figure.querySelectorAll('[data-photo-index]')];
  if(!img||slides.length<2)return;
  const name=(img.alt||'').split('：')[0];
  let index=0,visible=false,timer=null;
  const show=next=>{index=(next+slides.length)%slides.length;buttons.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===index)));img.classList.add('is-fading');window.setTimeout(()=>{img.src=slides[index];img.alt=name+'：'+(labels[index]||'');img.classList.remove('is-fading')},240)};
  const reduced=typeof matchMedia==='function'&&matchMedia('(prefers-reduced-motion: reduce)').matches;
  const start=()=>{if(reduced)return;if(timer){clearInterval(timer);const k=hotelPhotoTimers.indexOf(timer);if(k>=0)hotelPhotoTimers.splice(k,1)}figure.classList.remove('is-rotating');void figure.offsetWidth;figure.classList.add('is-rotating');timer=setInterval(()=>{if(document.hidden||!visible)return;show(index+1)},8000);hotelPhotoTimers.push(timer)};
  buttons.forEach(b=>b.addEventListener('click',()=>{show(Number(b.dataset.photoIndex));start()}));
  if(reduced)figure.classList.remove('is-rotating');
  start();
  if('IntersectionObserver' in window){const io=new IntersectionObserver(entries=>{visible=entries[0].isIntersecting},{threshold:0.1});io.observe(figure);if(!window.__hotelIos)window.__hotelIos=[];window.__hotelIos.push(io);}else{visible=true;}
 });
}
function renderControls(){
 for(const el of $$('[data-plan]')){
  const selected=el.dataset.plan===state.plan;
  el.classList.toggle('active',selected);
  el.setAttribute('aria-pressed',String(selected));
 }
 const plan=variations[state.plan];
 const noticeEl=$('#planNotice');
 if(noticeEl)noticeEl.textContent=plan.notice;
 const explainerEl=$('#modeExplainer');
 if(explainerEl)explainerEl.textContent=plan.modeExplainer;
 updateTransitLinks();
 adjustRailEstimate();
 renderMap();
 renderDays();
 renderBudget();
}
function renderMap(){
 const v=variations[state.plan];
 $('#mapTitle').textContent=v.label;
 $('#mapDesc').textContent=v.intro;
 $('#mapLines').innerHTML=v.routes.map(([head,desc])=>`<div class="map-route"><strong>${clean(head)}</strong><p>${clean(desc)}</p></div>`).join('');
 $('#mapLink').href='https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(v.mapQuery);
 const map={
  sapporo:[324,274,'札幌'],
  biei:[536,162,'美瑛・青池'],
  furano:[516,214,'富良野'],
  noboribetsu:[284,386,'登別'],
  toyako:[220,378,'洞爺湖'],
  niseko:[196,314,'二世谷高橋牧場'],
  otaru:[256,252,'小樽'],
  shakotan:[144,218,'神威岬']
 };
 const names=['sapporo','biei','furano','noboribetsu','toyako','niseko','otaru','shakotan'];
 $('#mapPoints').innerHTML=names.map(n=>{
  const [x,y,t]=map[n];
  const isMain=n==='sapporo';
  const lx=n==='shakotan'||n==='toyako'||n==='niseko'?x-14:x+13;
  const anchor=n==='shakotan'||n==='toyako'||n==='niseko'?'end':'start';
  return `<g><circle cx="${x}" cy="${y}" r="${isMain?11:7.5}" fill="${isMain?'#d97249':'#176b88'}" stroke="#fff" stroke-width="3"/><text x="${lx}" y="${y-8}" text-anchor="${anchor}" font-family="sans-serif" font-size="13" font-weight="700" fill="#213b4a" paint-order="stroke" stroke="#e7efee" stroke-width="4">${t}</text></g>`;
 }).join('');
 const path=[map.sapporo,map.furano,map.biei,map.furano,map.toyako,map.niseko,map.otaru,map.shakotan,map.sapporo];
 $('#mapRoutes').setAttribute('stroke-dasharray','none');
 $('#mapRoutes').setAttribute('d','M'+path.map(([x,y])=>x+' '+y).join(' L'));
 window.dispatchEvent(new CustomEvent('hokkaido:routechange',{detail:{plan:state.plan,car:state.car}}));
}
function selectDay(day){
 state.day=day;
 syncTripUrl();
 renderDays();
}
// Timeline stops that are a meal get a link to that meal's tab in 當日美食.
// "採買隔日早餐" is shopping for tomorrow, not a meal stop.
const MEAL_LINK_LABEL={breakfast:'早餐',lunch:'午餐',dinner:'晚餐',latenight:'宵夜'};
function timelineMeal(title){
 const t=String(title||'');
 if(/隔日早餐/.test(t))return '';
 if(/早(午)?餐/.test(t))return 'breakfast';
 if(/午餐/.test(t))return 'lunch';
 if(/晚餐/.test(t))return 'dinner';
 if(/宵夜/.test(t))return 'latenight';
 return '';
}
const TIMELINE_EXITS=[
 [0,'抵達新千歲機場',{line:'jr',code:'AP15',station:'新千歲機場站',exit:'國內線 B1',note:'國際線入境走連絡通路約 10 分直達 JR 改札',query:'New Chitose Airport JR Station'}],
 [0,'JR 快速 Airport 前往札幌站',{line:'jr',code:'01',station:'札幌站',exit:'西改札口',note:'Chi-Ka-Ho 直走 4 分 → B1 搭電梯上 10F 大廳',query:'THE GATE HOTEL SAPPORO by HULIC'}],
 [1,'北海道神宮參拜',{line:'tozai',code:'T06',station:'円山公園站',exit:'出口 3',note:'樓梯 · 穿公園步行 10–15 分（手扶梯改走出口 1）',query:'Maruyama-Koen Station Exit 3 Sapporo'}],
 [1,'返回大通',{line:'tozai',code:'T07',station:'西18丁目站',exit:'出口 1',note:'從円山教授。步行約 7 分（比円山公園站出口 5 近）',query:'Nishi-18-chome Station Exit 1 Sapporo'}],
 [7,'飯店 B1 直入地下步行空間',{line:'namboku',code:'N07',station:'大通站（往二條市場）',exit:'出口 34',note:'二條市場走出口 34 步行 5–7 分；札幌站走 B1 Chi-Ka-Ho 4 分',query:'Odori Station Exit 34 Sapporo'}],
 [7,'薄野晚餐',{line:'namboku',code:'N08',station:'薄野站',exit:'出口 5 / 3',note:'出口 5 直結 COCONO B1 · 出口 3／Pole Town 接狸小路',query:'Susukino Station Exit 5 Sapporo'}],
 [8,'離開札幌、前往新千歲機場',{line:'jr',code:'AP15',station:'札幌西改札 → 新千歲站',exit:'國內線 B1',note:'B1 走 Chi-Ka-Ho 進西改札；抵站先上 2F 伴手禮／3F 通路往國際線',query:'New Chitose Airport JR Station'}]
];
function timelineExit(dayIdx,title){
 const t=String(title||'');
 const hit=TIMELINE_EXITS.find(([d,prefix])=>d===dayIdx&&t.includes(prefix));
 return hit?hit[2]:null;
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
 $('#dayTitle').textContent=day.title;
 $('#dayDesc').textContent=day.desc;
 renderDayPhoto(day.image);
 $('#dayTimeline').innerHTML=day.stops.map(([time,title,detail])=>{
  const meal=timelineMeal(title);
  const ex=timelineExit(state.day,title);
  const exitRow=ex?`<div class="time-exit-row"><div class="time-exit-main"><span class="station-badge is-${ex.line}">${clean(ex.code)}</span><b class="time-exit-station">${clean(ex.station)}</b><span class="transit-exit-plate">${clean(ex.exit)}</span><span class="time-exit-note">${clean(ex.note)}</span></div><a class="time-exit-nav" href="https://www.google.com/maps/search/?api=1&amp;query=${encodeURIComponent(ex.query)}" target="_blank" rel="noopener noreferrer">出口導航 ↗</a></div>`:'';
  const link=meal?`<a class="time-meal-link" href="#day-discover" data-goto-meal="${meal}">看${MEAL_LINK_LABEL[meal]}選擇<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M5 12h13M13 6.5 18.5 12 13 17.5"/></svg></a>`:'';
  return `<div class="time-step"><time>${clean(time)}</time><div><strong>${clean(title)}</strong><p>${clean(detail)}</p>${exitRow}${link}</div></div>`;
 }).join('');
 $('#dayNotice').textContent='注意事項｜'+day.note;
 $('#prevDay').disabled=state.day===0;
 $('#nextDay').disabled=state.day===dates.length-1;
 renderFlightSwitch();
 renderStayCard(state.day);
 window.dispatchEvent(new CustomEvent('hokkaido:daychange',{detail:{day:state.day,plan:state.plan,car:state.car}}));
}
function renderDayPhoto(key){
 const image=$('#dayImage');
 const caption=$('#dayImageCaption');
 if(!image||!caption)return;
 const src=key==='city'?'./assets/photos/sapporo-odori-cover.webp':PHOTOS[key];
 if(image.getAttribute('src')===src)return;
 caption.hidden=true;
 image.hidden=false;
 image.alt=(DAY_PHOTO_LABELS[key]||'當日景點')+'實景';
 image.src=src;
}
function renderFlightSwitch(){
 const sw=$('#flightSwitch');
 if(sw)sw.hidden=state.day!==8;
}
function goToday(){
 const i=tripDayIndex();
 if(i<0)return;
 selectDay(i);
 $('#days').scrollIntoView({behavior:'smooth',block:'start'});
}
function value(id){const el=$('#'+id);return el?Math.max(0,Number(el.value)||0):0}

function lodgingCost(){
 return value('roomBooked')+value('roomBooked2')+value('roomBooked3')+value('roomBooked4')+value('roomBooked5');
}

function renderBudget(){
 const people=3;
 const planInfo=variations[state.plan];
 $('#budgetLabel').textContent=planInfo.label+' · '+planInfo.shortLabel;
 const flight=value('flight'), rail=value('rail');
 const rental=value('car')*state.car;
 const lodging=lodgingCost();
 const bookedGate=value('roomBooked');
 const bookedFurano=value('roomBooked2');
 const bookedOtaru=value('roomBooked3');
 const bookedGate2=value('roomBooked4');
 const bookedToya=value('roomBooked5');
 const total=people*(flight+rail)+lodging+rental;
 const lodgingPerPerson=lodging/people;

 $('#perCost').textContent=money(total/people);
 $('#allCost').textContent=`${people} 人全團總預算　${money(total)}`;
 const parts=[
  ['機票',flight],
  ['已訂飯店（Gate Hotel 2 晚分攤）',bookedGate/people],
  ['已訂飯店（富良野 HITOHANA 2 晚分攤）',bookedFurano/people],
  ['已訂飯店（小樽 OMO5 1 晚分攤）',bookedOtaru/people],
  ['已訂飯店（Gate Hotel 6/17–19 2 晚分攤）',bookedGate2/people],
  ['已訂飯店（洞爺湖萬世閣 1 晚分攤）',bookedToya/people],
  ['八晚住宿分攤小計',lodgingPerPerson],
  ['JR／巴士／地鐵',rail],
  [`租車分攤（${state.car} 天）`,rental/people]
 ];
 $('#budgetParts').innerHTML=parts.map(([label,amount])=>`<div><span>${label}</span><b>${money(amount)}</b></div>`).join('');
 saveBudget();
}
function copyDay(){let d=getDay(state.day),t=`2027/6/${11+state.day} ${d.title}\n交通：${d.transport}${d.drive?'（'+d.drive+'）':''}\n住宿：${d.stay||'—'}\n`+d.stops.map(a=>a.join('｜')).join('\n')+'\n注意：'+d.note;const cb=()=>{let btn=$('#copyDay');if(!btn)return;btn.textContent='已複製 ✓';setTimeout(()=>{if(btn)btn.textContent='複製當日行程　⧉';},1500)};if(navigator.clipboard?.writeText){navigator.clipboard.writeText(t).then(cb).catch(()=>fallback(t,cb))}else fallback(t,cb)}function fallback(t,cb){let inp=document.createElement('textarea');document.body.appendChild(inp);inp.value=t;inp.select();document.execCommand('copy');inp.remove();cb()}
function exportJson(){const ds=dates.map((date,i)=>({day:i+1,date,...getDay(i)}));let content=JSON.stringify({destination:'札幌・北海道',dates:'2027/06/11 - 2027/06/19',plan:state.plan,planName:variations[state.plan].label,carRentalDays:state.car,stays:STAY_SCHEDULES[state.plan],days:ds,hotels,notice:'規劃參考，非即時資訊'},null,2);let url=URL.createObjectURL(new Blob([content],{type:'application/json;charset=utf-8'}));let a=document.createElement('a');a.href=url;a.download='Sapporo-2027-9D8N-'+state.plan+'-'+state.car+'day.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),5000)}
function init(){
 readTripUrl();
 for(const button of $$('[data-plan]')){
  button.onclick=()=>{
   state.plan=button.dataset.plan;
   fitCarToPlan();
   syncTripUrl();
   renderControls();
  };
 }

 restoreBudget();
 for(const input of $$('#budget input')){
  input.addEventListener('input',()=>{
   if(input.id==='rail')input.dataset.manuallyEdited='yes';
   renderBudget();
  });
 }
 // After stepping to another day, bring the new day's title and timeline into view.
 const scrollToDays=()=>$('#days').scrollIntoView({behavior:typeof matchMedia==='function'&&matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth',block:'start'});
 for(const jump of $$('[data-jump-day]')){
  jump.addEventListener('click',()=>{
   const idx=Number(jump.dataset.jumpDay);
   if(idx>=0&&idx<dates.length){selectDay(idx);scrollToDays();}
  });
 }
 const mobTabs=$$('[data-mobility-tab]');
 const mobPanels=$$('[data-mobility-panel]');
 const activateMobTab=tab=>{
  const key=tab.dataset.mobilityTab;
  for(const t of mobTabs)t.setAttribute('aria-selected',String(t===tab));
  for(const p of mobPanels)p.hidden=p.dataset.mobilityPanel!==key;
 };
 mobTabs.forEach((tab,idx)=>{
  tab.addEventListener('click',()=>activateMobTab(tab));
  tab.addEventListener('keydown',ev=>{
   if(ev.key!=='ArrowRight'&&ev.key!=='ArrowLeft')return;
   ev.preventDefault();
   const next=mobTabs[(idx+(ev.key==='ArrowRight'?1:mobTabs.length-1))%mobTabs.length];
   if(next){activateMobTab(next);if(typeof next.focus==='function')next.focus();}
  });
 });
 const ugNodes=$$('[data-ug-focus]');
 const exitCards=$$('.transit-exit-item[data-exit-card]');
 const highlightExit=key=>{
  for(const c of exitCards)c.classList.toggle('is-highlighted',c.dataset.exitCard===key);
 };
 for(const node of ugNodes){
  node.addEventListener('click',()=>highlightExit(node.dataset.ugFocus));
  node.addEventListener('keydown',ev=>{
   if(ev.key==='Enter'||ev.key===' '){ev.preventDefault();highlightExit(node.dataset.ugFocus);}
  });
 }
 $('#prevDay').onclick=()=>{if(state.day>0){selectDay(state.day-1);scrollToDays()}};
 $('#nextDay').onclick=()=>{if(state.day<dates.length-1){selectDay(state.day+1);scrollToDays()}};
 $('#copyDay').onclick=copyDay;
 $('#shareDay').onclick=shareDay;
 $('#downloadJson').onclick=exportJson;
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
 const todayBtn=$('#todayBtn');
 if(todayBtn&&tripDayIndex()>=0){
  todayBtn.hidden=false;
  todayBtn.textContent='今天 Day '+(tripDayIndex()+1);
  todayBtn.onclick=goToday;
 }
 renderControls();
}
document.addEventListener('DOMContentLoaded',()=>{
 const image=$('#dayImage');
 const caption=$('#dayImageCaption');
 if(image&&caption){
  image.addEventListener('error',()=>{
   caption.hidden=false;
   if(image.getAttribute('src')===DAY_FALLBACK_PHOTO){
    image.hidden=true;
    caption.textContent='照片載入失敗。';
    return;
   }
   caption.textContent='照片載入失敗，顯示札幌大通公園備援圖。';
   image.alt='札幌大通公園與電視塔實景';
   image.src=DAY_FALLBACK_PHOTO;
  });
 }
 init();
});
