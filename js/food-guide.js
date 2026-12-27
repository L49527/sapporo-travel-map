
(function(){
'use strict';
const MEALS=[{"id":"b1","meal":"breakfast","name":"Sandria 本店","en":"SANDRIA / SANDWICHES","dish":"北海道雞蛋三明治","area":"札幌","place":"薄野・中島公園","address":"北海道札幌市中央区南8条西9丁目758-14","hours":"24 小時營業（12/31–1/2 休）","day":"6/12・6/18","note":"外帶專門店，適合出發前買好，到中島公園散步野餐。","source":"https://www.s-sandwich.com/","tag":"早起外帶"},{"id":"b2","meal":"breakfast","name":"どんぶり茶屋 二條市場店","en":"DONBURI CHAYA / SEAFOOD","dish":"北海道海鮮丼","area":"札幌","place":"二條市場","address":"北海道札幌市中央区南3条東1丁目7 二条市場","hours":"07:30–16:30（L.O. 16:00）；元旦休，另有臨時休","day":"6/12・6/18","note":"鮭魚卵、海膽與螃蟹等海味，早上先逛市場再吃。","source":"https://donburi.jp/shop/nijo/","tag":"市場早餐"},{"id":"b3","meal":"breakfast","name":"CAFE YOSHIMI 赤れんがテラス","en":"CAFE YOSHIMI / MORNING","dish":"晨間吐司、咖啡與輕食","area":"札幌","place":"札幌車站・赤磚廣場","address":"北海道札幌市中央区北2条西4丁目1 赤れんがテラス B1F","hours":"08:00–22:30（L.O. 21:30）","day":"6/12・6/18","note":"位於札幌站至大通的地下連通動線，適合需要簡單早餐的早晨。","source":"https://mitsui-shopping-park.com/urban/akatera/store/600372.html","tag":"咖啡館"},{"id":"b4","meal":"breakfast","name":"Northern Terrace Diner","en":"SAPPORO GRAND HOTEL / BREAKFAST","dish":"北海道食材自助早餐","area":"札幌","place":"大通・札幌格蘭飯店","address":"北海道札幌市中央区北1条西4丁目 札幌グランドホテル 東館 1F","hours":"早餐 06:30–10:00；午餐 11:30–14:30；晚餐 17:00–21:00（L.O. 20:30）","day":"6/12・6/18","note":"長途郊遊日可先吃飽再出發；早餐為洋食・和食自助餐，非住客能否用餐與費用出發前再確認。","source":"https://grand1934.com/restaurant/northern-terrace-diner/","tag":"飯店早餐"},{"id":"l1","meal":"lunch","name":"Soup Curry GARAKU 札幌本店","en":"GARAKU / SOUP CURRY","dish":"香料湯咖哩與北海道蔬菜","area":"札幌","place":"大通・創成川東","address":"北海道札幌市中央区南3条東2丁目6-1 プレサント南3東2 B1F","hours":"11:30–15:30（L.O. 15:00）；17:00–21:00（L.O. 20:30）；不定休","day":"6/12・6/18","note":"高人氣湯咖哩名店，熱門時段需預留候位時間。","source":"https://visit.sapporo.travel/tw/discover/cuisine/soup-curry/","tag":"札幌代表味"},{"id":"l2","meal":"lunch","name":"根室花まる JR TOWER 店","en":"NEMURO HANAMARU / SUSHI","dish":"北海道迴轉壽司與季節鮮魚","area":"札幌","place":"札幌站・Stellar Place","address":"北海道札幌市中央区北5条西4丁目 JRタワー ステラプレイス 6F","hours":"11:00–22:00（L.O. 21:30）；依 Stellar Place 休館日","day":"6/12・6/18","note":"車站直通、動線方便；容易排隊，適合行程彈性的一天。","source":"https://visit.sapporo.travel/discover/cuisine/","tag":"車站直達"},{"id":"l3","meal":"lunch","name":"らーめん 信玄 南6条店","en":"RAMEN SHINGEN / MISO","dish":"濃郁札幌系味噌拉麵","area":"札幌","place":"薄野","address":"北海道札幌市中央区南6条西8丁目8-2","hours":"11:00–翌日 01:00","day":"6/12・6/18","note":"份量足、候位人氣高；趕祭典場次時請準備替代店。","source":"https://visit.sapporo.travel/discover/cuisine/","tag":"人氣拉麵"},{"id":"l4","meal":"lunch","name":"おたる政寿司 本店","en":"OTARU MASAZUSHI / SUSHI","dish":"小樽職人握壽司與海鮮","area":"小樽","place":"小樽・壽司屋通","address":"北海道小樽市花園1丁目1-1","hours":"11:00–15:00（L.O. 14:30）；17:00–21:00（L.O. 20:30）；週三休","day":"6/16","note":"較適合安排一頓正式海鮮午餐；需確認預約和預算。","source":"https://visit.sapporo.travel/discover/cuisine/","tag":"小樽午餐"},{"id":"l5","meal":"lunch","name":"若鶏時代 なると 本店","en":"NARUTO / HALF FRIED CHICKEN","dish":"若雞半身炸雞","area":"小樽","place":"小樽・稻穗","address":"北海道小樽市稲穂3丁目16-13","hours":"11:00–21:00（L.O. 20:30）；元旦休","day":"6/16","note":"不想再吃海鮮時的經典選擇，可與同行者分食。","source":"https://food-collect.jp/naruto/shops/honten/","tag":"小樽名物"},{"id":"l6","meal":"lunch","name":"くまげら","en":"KUMAGERA / FURANO","dish":"富良野和牛與鄉土料理","area":"富良野","place":"富良野車站周邊","address":"北海道富良野市日の出町3-22","hours":"11:30–21:30；週三休","day":"6/13・6/14","note":"長途美瑛自駕日僅列備選；如果為了用餐繞路，優先保留青池景點。","source":"https://www.furano.ne.jp/kumagera/","tag":"郊遊備選"},{"id":"l7","meal":"lunch","name":"松尾ジンギスカン 大通南1条店","en":"MATSUO / JINGISUKAN","dish":"醬漬成吉思汗烤羊肉","area":"札幌","place":"大通・西4丁目","address":"北海道札幌市中央区南1条西4丁目16-1 南舘ビル 1F","hours":"11:00–15:00（L.O. 14:30）；16:30–22:30（L.O. 22:00）；12/31–1/2 休","day":"6/12・6/18","note":"中午也能品嚐北海道烤羊肉，地點靠近大通行程。","source":"https://visit.sapporo.travel/discover/cuisine/","tag":"當地肉料理"},{"id":"d1","meal":"dinner","name":"成吉思汗 だるま 本店","en":"DARUMA / JINGISUKAN","dish":"傳統炭火烤羊肉","area":"札幌","place":"薄野","address":"北海道札幌市中央区南5条西4丁目","hours":"17:00–翌日 05:00","day":"6/11・6/12・6/17・6/18","note":"經典吧檯式烤羊肉，熱門時段排隊；座位型式不適合所有旅伴。","source":"https://visit.sapporo.travel/discover/cuisine/","tag":"經典名店"},{"id":"d2","meal":"dinner","name":"海味はちきょう 本店","en":"HACHIKYO / SEAFOOD IZAKAYA","dish":"鮭魚卵『つっこ飯』與海鮮","area":"札幌","place":"薄野","address":"北海道札幌市中央区南3条西3丁目 都ビル1F","hours":"週一–六 18:00–24:00（L.O. 23:00）；週日・假日 17:00–23:00（L.O. 22:00）；年末年始休","day":"6/11・6/12・6/17・6/18","note":"以鮭魚卵飯聞名，適合當作一晚的主題餐；建議事先詢問預約。","source":"https://hachikyo.com/shop/honten","tag":"值得預訂"},{"id":"d3","meal":"dinner","name":"サッポロビール園","en":"SAPPORO BEER GARDEN","dish":"北海道烤羊肉與歷史建築餐廳","area":"札幌","place":"札幌站東北側","address":"北海道札幌市東区北7条東9丁目2-10","hours":"11:30–21:00（L.O. 20:40）；12/31 休","day":"6/17・6/18","note":"適合安排團體晚餐；餐廳館別、座位與用餐時段請先確認。","source":"https://visit.sapporo.travel/discover/cuisine/","tag":"特色體驗"},{"id":"d4","meal":"dinner","name":"けやき すすきの本店","en":"KEYAKI / MISO RAMEN","dish":"札幌味噌拉麵","area":"札幌","place":"薄野","address":"北海道札幌市中央区南6条西3丁目 陸ビル1F","hours":"週一–六 10:30–翌日 03:00；週日・假日 10:30–翌日 02:00","day":"6/11・6/12・6/17・6/18","note":"晚歸時可彈性吃一碗熱拉麵，適合不想花太久吃正餐的夜晚。","source":"https://www.sapporo.travel/en/gourmet/","tag":"夜間友善"},{"id":"d5","meal":"dinner","name":"札幌かに本家 札幌駅前本店","en":"KANI HONKE / CRAB COURSE","dish":"螃蟹會席與鍋物","area":"札幌","place":"札幌站","address":"北海道札幌市中央区北3条西2丁目1-18","hours":"11:30–22:00（L.O. 21:30）；12/31 僅外帶、1/1 11:30–21:00","day":"6/17・6/18","note":"想正式吃一次北海道螃蟹料理可列入，預算通常高於一般拉麵。","source":"https://visit.sapporo.travel/discover/cuisine/","tag":"正式晚餐"},{"id":"d6","meal":"dinner","name":"Soup Curry GARAKU 札幌本店","en":"GARAKU / EVENING CURRY","dish":"香料雞腿與蔬菜湯咖哩","area":"札幌","place":"大通・創成川東","address":"北海道札幌市中央区南3条東2丁目6-1 プレサント南3東2 B1F","hours":"11:30–15:30（L.O. 15:00）；17:00–21:00（L.O. 20:30）；不定休","day":"6/11・6/12・6/17・6/18","note":"午餐排不到時，可改列夜間候補；並非第二間分店。","source":"https://visit.sapporo.travel/tw/discover/cuisine/soup-curry/","tag":"午晚皆可"},{"id":"d7","meal":"dinner","name":"松尾ジンギスカン 大通南1条店","en":"MATSUO / GRILLED LAMB","dish":"醬漬羊肉燒烤套餐","area":"札幌","place":"大通・西4丁目","address":"北海道札幌市中央区南1条西4丁目16-1 南舘ビル 1F","hours":"11:00–15:00（L.O. 14:30）；16:30–22:30（L.O. 22:00）；12/31–1/2 休","day":"6/11・6/12・6/17・6/18","note":"與達摩不同的醬漬烤法，適合想有較完整餐桌用餐體驗的晚餐。","source":"https://visit.sapporo.travel/discover/cuisine/","tag":"烤羊肉候補"}];
const BREAKFAST_EXTRA=[{"id":"b5","meal":"breakfast","name":"海鮮食堂 北のグルメ亭","en":"KITANOGURUME / SEAFOOD MARKET","dish":"海鮮丼、烤魚定食與北海道海味","area":"札幌","place":"札幌場外市場","address":"北海道札幌市中央区北11条西22丁目4-1","hours":"07:00–15:00（L.O. 14:30）；年中無休","note":"場外市場的海鮮食堂，離札幌站約車程 10 分鐘；早班出發日可先吃飽再走。","source":"https://www.kitanogurume.co.jp/","tag":"市場早餐"},{"id":"b6","meal":"breakfast","name":"札幌二条市場 大磯","en":"OHISO / NIJO MARKET","dish":"海鮮丼、刺身與烤魚定食","area":"札幌","place":"二條市場","address":"北海道札幌市中央区南3条東2丁目（二条市場内）","hours":"07:30–15:30（L.O. 15:00）；17:00–21:00（L.O. 20:30）；週三休（假日營業）","note":"二條市場角地的海鮮丼老店；週三休，出發前先確認當日營業。","source":"https://ohiso.jp/shop/","tag":"市場早餐"},{"id":"b7","meal":"breakfast","name":"鮨の魚政","en":"UOMASA / MARKET SUSHI","dish":"市場壽司、握壽司與海鮮","area":"札幌","place":"札幌中央卸売市場","address":"北海道札幌市中央区北12条西20丁目1-20 丸果ビル 1F","hours":"06:00–13:00（L.O. 12:30）；週日・假日休；週三不定休（依市場）","note":"中央卸売市場內的早起壽司店，食材售完可能提早結束；週日與假日不營業。","source":"https://tabelog.com/hokkaido/A0101/A010105/1005395/","tag":"市場壽司"},{"id":"b8","meal":"breakfast","name":"JUNE COFFEE 札幌店","en":"JUNE COFFEE / BAKERY","dish":"現烤麵包、咖啡與晨間輕食","area":"札幌","place":"薄野・東本願寺前","address":"北海道札幌市中央区南6条西7丁目1-1 FavLux 札幌すすきの 1F","hours":"07:00–22:00（L.O. 21:30）；早餐 07:00–10:30；年中無休","note":"長崎發源的麵包咖啡店，07:00 開始供應早餐；適合想避開海鮮的早晨。","source":"https://tabelog.com/hokkaido/A0101/A010103/1081326/","tag":"麵包咖啡"},{"id":"b9","meal":"breakfast","name":"スターバックス 札幌ステラプレイス センター1階店","en":"STARBUCKS / STELLAR PLACE","dish":"咖啡、麵包與輕食","area":"札幌","place":"札幌站・Stellar Place","address":"北海道札幌市中央区北5条西2丁目5 JRタワー ステラプレイス センター1階","hours":"07:00–23:00；不定休","note":"札幌站直結，07:00 開門；適合需要快速咖啡與輕食的早晨。","source":"https://store.starbucks.co.jp/detail-451/","tag":"站前咖啡"},{"id":"bf10","meal":"breakfast","name":"キッチン EVELSA（Concierge Furano 早餐）","en":"KITCHEN EVELSA / FURANO","dish":"富良野在地食材早餐套餐與咖啡輕食","area":"富良野","place":"富良野市區・本町","address":"北海道富良野市本町2-27 コンシェルジュフラノ 1F","hours":"早餐 07:30–09:30（全館 07:00–22:00）","note":"富良野市區複合設施內，07:30 即供應早餐，開車往美瑛順路。","source":"https://www.furanotourism.com/jp/","tag":"市區早餐"},{"id":"bf8","meal":"breakfast","name":"美瑛選果・美瑛町店（晨間麵包輕食）","en":"BIEI SENKA / MORNING","dish":"美瑛小麥現烤麵包、玉米點心與在地鮮乳","area":"美瑛","place":"美瑛站周邊","address":"北海道上川郡美瑛町大町2丁目","hours":"選果市場 6–8月 09:00–18:00；其他月份 10:00–17:00；12/30–1/5 休","note":"6/14 上午開車往四季彩之丘・青池途中順路停靠，09:00 開門可買現烤麵包與鮮乳。","source":"https://bieisenka.jp/about/","tag":"順路輕食"},{"id":"bf9","meal":"breakfast","name":"RONIN Coffee（富良野北之峰）","en":"RONIN COFFEE / KITANOMINE FURANO","dish":"手沖精品咖啡、抹茶拿鐵與現做三明治輕食","area":"富良野","place":"富良野・北之峰町","address":"北海道富良野市北の峰町（Fenix West 旁）","hours":"07:00–14:00（依官方公告）","note":"就在北之峰町住宿區旁，07:00 即營業，適合出發往美瑛前喝杯好咖啡配三明治。","source":"https://www.google.com/maps/search/?api=1&query=RONIN+Coffee+Furano","tag":"早起咖啡"},{"id":"bt1","meal":"breakfast","name":"洞爺湖萬世閣 飯店早餐（一泊二食已含）","en":"TOYAKO MANSEIKAKU / BREAKFAST","dish":"湖景自助早餐（住宿方案已含）","area":"洞爺湖","place":"洞爺湖萬世閣 Lakeside Terrace 館內","address":"北海道虻田郡洞爺湖町洞爺湖温泉21","hours":"07:00–09:00（依入住時櫃檯公告）","note":"6/16 一泊二食已含早餐，早起先泡露天溫泉再吃湖景早餐，10:00 前退房。","source":"https://www.toyamanseikaku.jp/","tag":"已含早餐"},{"id":"bt3","meal":"breakfast","name":"レークヒル・ファーム（Lake Hill Farm）","en":"LAKE HILL FARM / TOYA","dish":"牧場鮮乳義式冰淇淋、咖啡與輕食","area":"洞爺湖","place":"洞爺湖町花和（北上往二世谷順路）","address":"北海道虻田郡洞爺湖町花和127","hours":"09:00–17:00（依季節調整）","note":"離開洞爺湖沿國道 230 號北上二世谷順路停靠，視野極佳。","source":"https://www.lake-hill.com/","tag":"牧場輕食"},{"id":"bo1","meal":"breakfast","name":"OMO5 Otaru 館內早餐（入住加購）","en":"OMO5 OTARU / BREAKFAST","dish":"小樽南棟館內自助早餐（入住可加購 TWD 472）","area":"小樽","place":"小樽・色內（住宿館內）","address":"北海道小樽市色内1-6-31","hours":"07:00–09:30（依飯店公告）","note":"6/17 早上 08:00 出發積丹半島，館內直接用完早餐最從容。","source":"https://hoshinoresorts.com/ja/hotels/omo5otaru/","tag":"飯店早餐"},{"id":"bo2","meal":"breakfast","name":"北のどんぶり屋 滝波食堂（小樽三角市場）","en":"TAKINAMI SHOKUDO / OTARU","dish":"三角市場自選鮮魚海鮮丼（わがまま丼）","area":"小樽","place":"小樽站旁・三角市場","address":"北海道小樽市稲穂3-10-16 三角市場内","hours":"07:00–17:00；元旦休（繁忙時發整理券）","note":"07:00 開門！想早起吃小樽海鮮丼可安排 07:15 前抵達，避開排隊尖峰。","source":"https://otaru-takinami.com/","tag":"市場早餐"},{"id":"bo3","meal":"breakfast","name":"味処たけだ（小樽三角市場）","en":"AJIDOKORO TAKEDA / OTARU","dish":"魚店直營海鮮丼、烤花魚定食","area":"小樽","place":"小樽站旁・三角市場","address":"北海道小樽市稲穂3-10-16 三角市場内","hours":"07:00–16:00；元旦休","note":"同在三角市場內，07:00 開門，滝波食堂排隊過長時的優質替代。","source":"https://www.google.com/maps/search/?api=1&query=%E5%91%B3%E5%87%A6%E3%81%9F%E3%81%91%E3%81%A0+%E5%B0%8F%E6%A8%BD+%E4%B8%89%E8%A7%92%E5%B8%82%E5%A0%B4","tag":"市場早餐"},{"id":"bf11","meal":"breakfast","name":"新富良野プリンスホテル 朝食ブッフェ","en":"NEW FURANO PRINCE HOTEL / BREAKFAST BUFFET","dish":"北海道食材自助早餐，現烤可頌受好評","area":"富良野","place":"富良野・中御料（新富良野王子飯店 B1 宴會廳）","address":"北海道富良野市中御料","hours":"06:30–10:00（L.O. 09:30）","note":"離 HITOHANA 車程約 5–10 分；6/15 早餐吃完直接南下。官網有公開價格（大人約 ¥3,800），但非住客能否入場未寫明，出發前請電話確認（0167-22-1111）。","source":"https://www.princehotels.co.jp/shinfurano/restaurant/buffet_breakfast/","tag":"飯店自助早餐"},{"id":"bf12","meal":"breakfast","name":"炭焼処 きたぐに（新富良野王子飯店 和朝食）","en":"KITAGUNI / JAPANESE BREAKFAST","dish":"炭火烤魚和朝食定食","area":"富良野","place":"富良野・中御料（新富良野王子飯店 B 棟 1F）","address":"北海道富良野市中御料","hours":"07:00–10:00（L.O. 09:30）","note":"想吃日式早餐選這間，可線上或電話訂位（約 ¥3,800／人）。非住客是否可用請訂位時確認。","source":"https://www.princehotels.co.jp/shinfurano/restaurant/kitaguni/","tag":"和朝食"},{"id":"bf14","meal":"breakfast","name":"Fenix Restaurant and Bar（Moku Furano 早餐）","en":"FENIX / MOKU FURANO BREAKFAST","dish":"北海道時令食材半自助早餐・主餐盤＋在地蔬果沙拉","area":"富良野","place":"富良野・北之峰町（Fenix Furano 1F・HITOHANA 步行 8 分）","address":"北海道富良野市北の峰町19-10 Fenix Furano 1F","hours":"早餐 07:00–11:00（夏季 6/1–9/30 營業）","note":"同在北之峰町、離 HITOHANA 步行 8 分鐘；不接受早餐個人預約，現場依序入座（客滿取號），出發前可上 TableCheck 再核對夏季營業時段。","source":"https://www.tablecheck.com/en/moku-furano","tag":"北之峰早餐"},{"id":"bo4","meal":"breakfast","name":"小樽 鱗友朝市（朝市食堂）","en":"OTARU RINYU MORNING MARKET","dish":"在地早市帝王蟹、海鮮丼與每日烤魚定食","area":"小樽","place":"小樽運河北側・色內","address":"北海道小樽市色内3丁目10-15","hours":"04:00–14:00（朝市食堂 L.O. 13:30；多數魚攤 07:00 起備齊）；週日休","note":"小樽 50 年在地早市，觀光客較三角市場少、價位實在；6/17 週四有營業，想早起選購帝王蟹或吃早市海鮮可於 08:00 出發積丹前前往。","source":"https://www.visit-hokkaido.jp/spot/detail_10103.html","tag":"在地早市"},{"id":"b10","meal":"breakfast","name":"マルサン三上商店（札幌市場めし まるさん亭）","en":"MARUSAN MIKAMI / MARUSANTEI","dish":"活帝王蟹・毛蟹、生魚片海鮮丼與蟹肉味噌湯","area":"札幌","place":"札幌場外市場","address":"北海道札幌市中央区北12条西20丁目1-2","hours":"07:00–15:00（食堂 L.O. 14:30；活蟹料理建議 14:00 前；週日及休市日 08:00 起）；12/31–1/4 休","note":"注意位於「札幌場外市場」（非小樽）。蟹商直營附設活蟹水槽與 2F 食堂，適合 6/18 購物日上午先去吃海鮮早午餐。","source":"https://marusan-mikami.co.jp/","tag":"市場早餐"},{"id":"bt4","meal":"breakfast","name":"サイロ展望台 売店（晨間輕食與北海道鮮乳）","en":"SILO OBSERVATORY / MORNING","dish":"北海道鮮乳飲品、布丁與洞爺湖景輕食","area":"洞爺湖","place":"洞爺湖町成香（北上往二世谷國道 230 號沿線）","address":"北海道虻田郡洞爺湖町成香3-5","hours":"08:30–17:00（依季節調整）","note":"6/16 退房後往二世谷必經筒倉展望台，零繞路拍洞爺湖全景並順買晨間輕食。","source":"https://www.laketoya.com/","tag":"展望台輕食"}];
const BREAKFAST_VENUES=[...MEALS.filter(p=>p.meal==='breakfast'),...BREAKFAST_EXTRA];
const BREAKFAST_ROSTER={
 '0':['b1','b2','b3'],
 '1':['b1','b2','b3'],
 '2':['b9','b5','b8'],
 '3':['bf10','bf9','bf8'],
 '4':['bf11','bf12','bf14'],
 '5':['bt1','bt3','bt4'],
 '6':['bo1','bo2','bo3','bo4'],
 '6A':['bo1','bo2','bo3','bo4'],
 '7':['b6','b8','b9','b10'],
 '8':['b1','b2','b3']
};
const GIFTS=[{"id":"s1","name":"白色戀人","en":"SHIROI KOIBITO / ISHIYA","pick":"薄脆貓舌餅夾白巧克力，是北海道最具代表性的盒裝甜點之一。","area":"札幌","buyAt":"ISHIYA 札幌大通本店","address":"北海道札幌市中央区大通西4丁目6-1 札幌大通西4ビル 1F","carry":"常溫攜帶；適合分送","tip":"6/11–12 大通公園看索朗祭或 6/18 購物日順買。","source":"https://shop.ishiya.co.jp/collections/shiroi-koibito"},{"id":"s2","name":"MARUSEI 奶油葡萄夾心餅","en":"MARUSEI BUTTER SAND / ROKKATEI","pick":"餅乾夾入白巧克力、奶油與葡萄乾調製的內餡，是六花亭的經典商品。","area":"札幌","buyAt":"六花亭 札幌本店","address":"北海道札幌市中央区北4条西6丁目3-3","carry":"留意保存溫度與期限","tip":"6/11–12 或 6/18 札幌站周邊散步順買。","source":"https://www.rokkatei.co.jp/"},{"id":"s3","name":"北海道開拓米菓","en":"HOKKAIDO KAITAKU OKAKI / KITAKARO","pick":"使用北海道糯米與道產海味製作的米菓，鹹味系伴手禮可和甜點錯開。","area":"札幌","buyAt":"北菓樓 札幌本館","address":"北海道札幌市中央区北1条西5丁目1-2","carry":"常溫禮盒，方便攜帶","tip":"6/12 或 6/18 市區散步時順買。","source":"https://www.kitakaro.com/"},{"id":"s4","name":"ROYCE' 生巧克力","en":"NAMA CHOCOLATE / ROYCE'","pick":"口感柔滑的生巧克力有多種風味；也可選較好攜帶的洋芋片巧克力。","area":"札幌","buyAt":"ROYCE' 大丸札幌店","address":"北海道札幌市中央区北5条西4丁目7 大丸札幌店 B1F","carry":"生巧克力須保冷","tip":"建議 6/18 大丸札幌店或 6/19 返台前機場購買（可加購保冷袋），較易控制保冷時間。","source":"https://www.royce.com/goods/list/?in_category=C010"},{"id":"s5","name":"KINOTOYA 現烤起司塔","en":"BAKE CHEESE TART / KINOTOYA","pick":"酥脆塔皮搭配濃郁起司內餡，適合作為札幌散步途中現吃甜點。","area":"札幌","buyAt":"KINOTOYA BAKE 地下街店","address":"北海道札幌市中央区南2条西3丁目 さっぽろ地下街ポールタウン","carry":"現吃最佳，不適合長途攜帶","tip":"逛狸小路、大通時品嚐。","source":"https://www.kinotoya.com/"},{"id":"s6","name":"Double Fromage 雙層起司蛋糕","en":"DOUBLE FROMAGE / LeTAO","pick":"上層為柔滑生乳酪、下層為濃郁烤乳酪，是小樽代表性甜點。","area":"小樽","buyAt":"LeTAO 本店","address":"北海道小樽市堺町7-16","carry":"需留意冷藏／冷凍","tip":"6/16 走訪小樽堺町通 18:00 前品嚐或購買。","source":"https://www.letao.jp/"},{"id":"s7","name":"かま栄 蒲鉾魚板","en":"KAMABOKO / KAMAEI","pick":"小樽老字號魚漿製品；可現吃炸魚板，也有適合送禮的盒裝蒲鉾。","area":"小樽","buyAt":"かま栄 工場直売店","address":"北海道小樽市堺町3-7","carry":"部分商品需冷藏；注意避開含豬肉口味","tip":"6/16 堺町散步途中品嚐。","source":"https://kamaei.co.jp/"},{"id":"s8","name":"美瑛玉米麵包","en":"CORN BREAD / BIEI SENKA","pick":"以北海道美瑛玉米為主角的高人氣麵包，玉米香甜、數量有限。","area":"機場","buyAt":"美瑛選果 新千歲機場店","address":"北海道千歳市美々 新千歳空港国内線ターミナル 2F","carry":"適合購買當日食用","tip":"分批出爐且可能售完，不為購買而壓縮登機時間。","source":"https://bieisenka.jp/about/"},{"id":"s9","name":"薯條三兄弟","en":"JAGA POKKURU / CALBEE","pick":"酥脆薯條造型點心，鹹香易分裝，是機場常見的北海道定番伴手禮。","area":"機場","buyAt":"北海道本舗等機場土產店","address":"北海道千歳市美々 新千歳空港 国内線ターミナル 2F","carry":"常溫盒裝，方便分送","tip":"6/19 返回機場時集中採購。","source":"https://www.hokkaido-airports.com/en/new-chitose/"},{"id":"s10","name":"小樽手工音樂盒","en":"OTARU MUSIC BOX","pick":"從木製、玻璃到蒸氣鐘造型皆有，是小樽具代表性的非食品紀念品。","area":"小樽","buyAt":"小樽オルゴール堂 本館","address":"北海道小樽市住吉町4-1","carry":"易碎品需妥善包裝","tip":"不想只買食品，可挑一件小樽紀念品。","source":"https://www.otaru-orgel.co.jp/"},{"id":"s11","name":"富良野薰衣草香氛與花草製品","en":"FURANO LAVENDER GOODS","pick":"薰衣草精油、香氛袋與花草小物，最能帶回富良野花田的氣味記憶。","area":"富良野","buyAt":"フラノマルシェ 1 & 2","address":"北海道富良野市幸町13-1","carry":"非食品最方便攜帶","tip":"6/13–14 停留富良野市區時順路購買。","source":"https://marche.furano.jp/"},{"id":"s12","name":"富良野葡萄酒切達起司","en":"WINE CHEDDAR CHEESE / FURANO","pick":"加入富良野葡萄酒製成的特色切達起司，色澤與風味都很有辨識度。","area":"富良野","buyAt":"富良野チーズ工房","address":"北海道富良野市中五区","carry":"起司需冷藏","tip":"6/13–14 自駕順路選購；參觀與試吃約需 30 分鐘。","source":"https://www.furano-cheese.jp/"},{"id":"s13","name":"北海道哈密瓜果凍","en":"HOKKAIDO MELON JELLY","pick":"以北海道哈密瓜風味製成的常溫甜點，包裝穩定、比鮮果更適合帶回台灣。","area":"札幌","buyAt":"北海道どさんこプラザ 札幌店","address":"北海道札幌市北区北6条西4丁目 JR札幌駅西通北口 1F","carry":"常溫攜帶；避免選購生鮮水果","tip":"6/17–18 在札幌站北口順買即可。","source":"https://dousanhin.jp/store-information/sapporo"},{"id":"s14","name":"北海道神宮梅酒「神宮の梅」","en":"JINGU NO UME / HOKKAIDO SHRINE","pick":"北海道神宮限定御神酒風格梅酒（500 ml，參考初穗料 ¥1,000），以境內梅林梅子與手稲山系伏流水釀製，瓶身印有社紋極具紀念價值。","area":"札幌","buyAt":"北海道神宮 授與所","address":"北海道札幌市中央区宮ヶ丘474","carry":"500 ml 玻璃瓶須托運防撞；入台每人免稅酒類上限 1.5 L","tip":"6/12 上午參拜時在神門右手邊授與所購買（09:00 起）。","source":"https://www.hokkaidojingu.or.jp/"},{"id":"s15","name":"雨は、やさしく No.2 帆立雞白湯拉麵禮盒（2食入）","en":"AME WA YASASHIKU NO.2 RAMEN KIT","pick":"札幌百大拉麵名店「雨は、やさしく No,2」推出的常溫生麵料理包（2 食入），不用排隊也能把招牌帆立貝雞白湯帶回家。","area":"機場","buyAt":"スカイショップ小笠原等新千歲機場國內線 2F 土產店","address":"北海道千歳市美々 新千歳空港 国内線ターミナル 2F","carry":"紙盒裝常溫生麵，建議放託運行李（含高湯包）","tip":"6/19 返台前於國內線 2F 伴手禮店拉麵區選購（庫存依現場為準）。","source":"https://www.hokkaido-airports.com/ja/new-chitose/spend/shop/"},{"id":"s16","name":"札幌農學校 現烤酪農起司蛋糕","en":"SAPPORO NOUGAKKOU / CHEESE CAKE","pick":"新千歲機場工廠店限定「現烤酪農起司蛋糕」（¥1,480，每人限購 1 個），口感濕潤綿密，是 Threads 網友力推的機場必買。","area":"機場","buyAt":"札幌農学校 新千歲機場ファクトリー店（國內線 2F）","address":"北海道千歳市美々 新千歳空港 国内線ターミナル 2F","carry":"當日可常溫攜帶，冷藏保存 3 日（需預留約 40 分排隊）","tip":"6/19 返台前於國內線 2F 安檢前排隊購買，建議早點到以免售完。","source":"https://www.sapporo-nougakkou.com/"},{"id":"s17","name":"札幌千秋庵 生ノースマン（Nama Northman）","en":"SENSHUAN NAMA NORTHMAN","pick":"北海道產紅豆餡搭配大量鮮奶油的千層派甜點；札幌本店重新開幕後新增內用區與限定商品。","area":"札幌","buyAt":"札幌千秋庵 本店（或大丸札幌店 B1F）","address":"北海道札幌市中央区南3条西3丁目16-2","carry":"須冷藏保存，建議準備保冷袋","tip":"6/11–12 逛狸小路或 6/18 購物日購買（新千歲機場亦有販售）。","source":"https://senshuan.co.jp/northman/"},{"id":"s18","name":"SNOW CHEESE（スノーチーズ）起司點心","en":"SNOW CHEESE / DAIMARU SAPPORO","pick":"北海道起司菓子排隊名店，酥脆起司夾心餅乾送禮給長輩與親友接受度極高。","area":"札幌","buyAt":"大丸札幌店 B1F Hoppe Town","address":"北海道札幌市中央区北5条西4丁目7 大丸札幌店 B1F","carry":"常溫盒裝，方便攜帶","tip":"每日上午常提早售完，建議 6/18 購物日 10:00 一開門先去排隊。","source":"https://snowcheese.jp/"},{"id":"s19","name":"札幌農學校 北海道牛奶餅乾禮盒","en":"SAPPORO NOUGAKKOU / MILK COOKIE","pick":"使用北海道小麥與奶油烘烤的經典牛奶餅乾，常溫盒裝好分送（JR 札幌站店另售現烤紅豆奶油夾心餅乾，詳見「點心」分頁；無售機場限定現烤酪農起司蛋糕）。","area":"札幌","buyAt":"札幌農学校 JR札幌駅店（JR 站西通北口）","address":"北海道札幌市北区北6条西3丁目 JR札幌駅西コンコース北口","carry":"常溫盒裝，方便帶回台灣分送","tip":"6/11–12 或 6/18 在札幌站搭車／逛街時順買。","source":"https://www.sapporo-nougakkou.com/"},{"id":"s20","name":"札幌農學校 酪農ベイクドチーズケーキ（3入／6入）","en":"SAPPORO NOUGAKKOU / BAKED CHEESE CAKE","pick":"大丸札幌店販售的常溫盒裝烘烤起司蛋糕（3入／6入），作為機場現烤酪農起司蛋糕的市區替代伴手禮（口感較紮實，非機場現烤蓬鬆版）。","area":"札幌","buyAt":"大丸札幌店 B1F Hoppe Town（札幌農学校專櫃）","address":"北海道札幌市中央区北5条西4丁目7 大丸札幌店 B1F","carry":"常溫盒裝，方便帶回台灣送禮","tip":"6/18 逛大丸札幌店時可直接購買，不用到機場排 40 分鐘。","source":"https://www.sapporo-nougakkou.com/"}];
const EXTRA_MEALS=[{"id":"x-yoi","meal":"lunch","name":"柿崎商店 海鮮工房","en":"KAKIZAKI / YOICHI","dish":"余市海鮮丼、現撈海產定食","area":"余市","place":"余市站前","address":"北海道余市郡余市町黒川町7丁目25","hours":"09:00–18:00（週日 –17:00）；週四休","day":"6/17","note":"余市站前名店；6/17 為週四公休，請改往積丹其他營業店家。","source":"https://yoichi-kankoukyoukai.com/spot_food/%E6%B5%B7%E9%AE%AE%E3%83%BB%E5%AF%BF%E5%8F%B8/","tag":"余市必吃","zone":"yoichi","index":6},{"id":"x-biei","meal":"lunch","name":"RESTAURANT ASPERGES","en":"ASPERGES / BIEI","dish":"美瑛當季蔬菜法式料理","area":"美瑛","place":"美瑛選果","address":"北海道上川郡美瑛町大町2丁目","hours":"11:00–20:00（週一）；11:00–19:00（其他營業日）；週三休；7–8 月至 20:00","day":"6/14","note":"需預留較長用餐時間；6/14 美瑛自駕可自由安排（週一營業）。","source":"https://biei-asperges.com/","tag":"美瑛特色","zone":"biei","index":3,"carOnly":true},{"id":"x-tomita","meal":"lunch","name":"とみたメロンハウス","en":"FURANO MELON HOUSE","dish":"富良野哈密瓜與哈密瓜霜淇淋","area":"富良野","place":"中富良野・富田農場附近","address":"北海道空知郡中富良野町宮町3-32","hours":"09:00–17:00；5–10 月中旬無休（天候影響可能變更）","day":"6/13","note":"適合在富田農場附近短暫休息、吃哈密瓜與霜淇淋。","source":"https://www.tomita-m.co.jp/","tag":"季節甜點","zone":"tomita","index":2},{"id":"x-nobo","meal":"lunch","name":"登別温泉市場","en":"ONSEN ICHIBA / NOBORIBETSU","dish":"海鮮丼、烤貝類、溫泉蛋","area":"登別","place":"登別溫泉街","address":"北海道登別市登別温泉町50","hours":"11:30–19:30（冬季至 21:00）；全年無休","day":"6/15","note":"登別溫泉街海鮮餐廳兼特產店；餐飲與名產共用同一張店面實拍。6/15 順路停靠登別地獄谷時可參考，營業時間可能調整。","source":"https://noboribetsu-spa.jp/spot/spot0169/","tag":"溫泉街","zone":"noboribetsu","index":4},{"id":"x-shako","meal":"lunch","name":"お食事処 みさき","en":"MISAKI / SHAKOTAN UNI","dish":"積丹天然海膽丼（6–8 月為產季）","area":"積丹","place":"積丹・日司町","address":"北海道積丹郡積丹町日司町236","hours":"09:00–15:00；週三休","day":"6/17","note":"積丹天然海膽丼，週四有營業；熱門時段可能售完，建議 11:00 前抵達。每年休息日與漁況請查官方公告。","source":"https://osyokujidokoromisaki.com/about","tag":"積丹名店","zone":"shakotan","index":6}];
const EXTRA_GIFTS=[{"id":"gx-yoi","name":"余市海產加工品","en":"YOICHI SEAFOOD PRODUCTS","pick":"以余市漁獲製作的燻製、昆布卷與罐裝海味，比生鮮更適合旅行攜帶。","area":"余市","buyAt":"柿崎商店","address":"北海道余市郡余市町黒川町7丁目25","carry":"優先選常溫密封包裝，並核對入台規定","tip":"6/17 週四往返積丹經余市順買（注意柿崎商店週四公休）。","source":"https://yoichi-kankoukyoukai.com/kaisanbutsu_special/","zone":"yoichi","index":6,"days":[1,5,6]},{"id":"gx-furano","name":"富良野薰衣草精油與香氛袋","en":"FURANO LAVENDER GOODS","pick":"把富良野花田香氣帶回家的非食品特產，體積小且容易放入行李。","area":"富良野","buyAt":"富田農場園內商店","address":"北海道空知郡中富良野町基線北15号","carry":"非食品，方便攜帶","tip":"6/13 造訪富田農場時順買（6/14 美瑛日亦在富良野周邊）。","source":"https://www.farm-tomita.co.jp/","zone":"tomita","index":3,"days":[2,3]},{"id":"gx-furano-rokkatei","name":"カンパーナ六花亭 富良野限定點心","en":"CAMPANA ROKKATEI / FURANO","pick":"富良野清水山葡萄園門市限定甜點與常溫餅乾禮盒，可眺望大雪山連峰。","area":"富良野","buyAt":"カンパーナ六花亭","address":"北海道富良野市清水山","carry":"常溫盒裝方便攜帶；現吃冰淇淋須現場享用","tip":"6/13–14 富良野市區周邊順路停留。","source":"https://www.rokkatei.co.jp/shop/asahikawa-and-furano/","zone":"furano","index":2,"days":[2,3]},{"id":"gx-biei","name":"美瑛小麥餅乾與農產點心","en":"BIEI WHEAT SWEETS","pick":"以美瑛小麥及當地農產品製作的餅乾、烘焙點心，適合常溫帶回。","area":"美瑛","buyAt":"美瑛選果・美瑛町店","address":"北海道上川郡美瑛町大町2丁目","carry":"常溫加工點心較好攜帶","tip":"6/14 自駕行經美瑛市區順買。","source":"https://www.biei-hokkaido.jp/ja/facility/biei-vegetable-market","zone":"biei","index":2,"days":[2,3]},{"id":"gx-toya-wakasaimo","name":"わかさいも（若狹芋）洞爺湖名菓","en":"WAKASAIMO / TOYA","pick":"洞爺湖創業老舖代表和菓子，以大福豆泥與昆布細絲烘烤出烤地瓜口感，常溫好帶。","area":"洞爺湖","buyAt":"わかさいも本舗 洞爺湖本店","address":"北海道虻田郡洞爺湖町洞爺湖温泉144","carry":"常溫盒裝，保存期依包裝標示","tip":"6/15 洞爺湖溫泉街散步或於 2F 仙堂庵午餐後 1F 選購。","source":"https://www.wakasaimo.com/","zone":"toyako","index":4,"days":[4]},{"id":"gx-toya-lakehill","name":"Lake Hill Farm 牧場烘焙點心","en":"LAKE HILL FARM / TOYA","pick":"洞爺湖畔牧場直營的鮮乳餅乾、起司派與現吃義式冰淇淋。","area":"洞爺湖","buyAt":"レークヒル・ファーム","address":"北海道虻田郡洞爺湖町花和127","carry":"烘焙點心可常溫攜帶；乳製品甜點宜當日享用","tip":"6/15–16 洞爺湖往返羊蹄山／二世谷國道 230 號沿線順路。","source":"https://www.lake-hill.com/","zone":"toyako","index":4,"days":[4,5]},{"id":"gx-toya-silo","name":"サイロ展望台（洞爺湖牛奶糖・牧場伴手禮）","en":"SILO OBSERVATORY / TOYA SOUVENIRS","pick":"洞爺湖往二世谷國道 230 號沿線展望台売店，販售牛奶罐裝北海道牛乳飴（牛奶糖）、牧場布丁與洞爺湖限定伴手禮。","area":"洞爺湖","buyAt":"サイロ展望台 売店","address":"北海道虻田郡洞爺湖町成香3-5","carry":"牛奶糖罐裝常溫好帶；乳製品甜點建議當日享用","tip":"6/16 退房後往二世谷順路第一站，拍洞爺湖全景並順買伴手禮。","source":"https://www.laketoya.com/","zone":"toyako","index":5,"days":[4,5]},{"id":"gx-niseko-milk","name":"高橋牧場 牛奶工房年輪蛋糕・起司塔","en":"NISEKO MILK KOBO","pick":"二世谷高橋牧場以新鮮生乳製作的年輪蛋糕與伴手禮點心，另有現烤起司塔與泡芙。","area":"二世谷","buyAt":"ニセコミルク工房（高橋牧場）","address":"北海道虻田郡ニセコ町曽我888-1","carry":"盒裝年輪蛋糕常溫好帶；泡芙建議當場享用","tip":"6/16 中午於高橋牧場午餐後順買。","source":"https://www.niseko-takahashi.jp/milkkobo/","zone":"niseko","index":5,"days":[5]},{"id":"gx-nobo","name":"登別溫泉饅頭與地獄谷限定點心","en":"NOBORIBETSU ONSEN SWEETS","pick":"以溫泉街與地獄谷為主題的甜點與包裝零食，比一般綜合土產更有地方辨識度。","area":"登別","buyAt":"登別温泉市場周邊","address":"北海道登別市登別温泉町50","carry":"優先選常溫包裝；蛋類食品先核對檢疫","tip":"6/15 若有順路停靠登別地獄谷再選購。","source":"https://noboribetsu-spa.jp/spot/spot0169/","zone":"noboribetsu","index":4,"days":[4,5]},{"id":"gx-shako","name":"積丹昆布與海產加工品","en":"SHAKOTAN KELP & SEAFOOD","pick":"積丹沿岸昆布、海味罐頭與常溫加工品，能帶回半島的海洋風味。","area":"積丹","buyAt":"神威岬周邊地方物產販售處","address":"北海道積丹郡積丹町神威岬周邊","carry":"確認個別商品保存條件及入台規定","tip":"6/17 走訪神威岬順買。","source":"https://www.kanko-shakotan.jp/food/","zone":"shakotan","index":6,"days":[6]},{"id":"gx-otaru-kitty","name":"銀の鐘 1号館 Hello Kitty 紀念咖啡杯","en":"GIN NO KANE / HELLO KITTY CUP","pick":"點購飲品＋起司蛋糕套餐即可選用 Hello Kitty 聯名杯，喝完於店內專用洗手台洗淨裝盒帶回家紀念（2F 喫茶附續杯）。","area":"小樽","buyAt":"銀の鐘 1号館（メルヘン交差点）","address":"北海道小樽市入船1丁目1-2","carry":"附專用小紙盒，建議包覆衣物放託運防摔","tip":"6/16 逛小樽堺町通時 17:00 前上 2F 喫茶（17:30 打烊）。","source":"https://www.ginnokane.jp/","zone":"sakaimachi","index":5,"days":[5]},{"id":"gx-otaru-chiikawa","name":"ちいかわもぐもぐ本舗 小樽店","en":"CHIIKAWA MOGUMOGU / OTARU","pick":"懷舊風格吉伊卡哇專門店，併設可愛雞蛋糕（ちいかわベビーカステラ）；全店採預約制。","area":"小樽","buyAt":"ちいかわもぐもぐ本舗 小樽店","address":"北海道小樽市堺町6-1","carry":"周邊常溫好帶；雞蛋糕限現場享用","tip":"全店預約制，出發前務必確認入店預約；雞蛋糕營業時間 10:00–17:00。","source":"https://www.chiikawamogumogu.jp/","zone":"sakaimachi","index":5,"days":[5]},{"id":"gx-otaru-snoopy","name":"SNOOPY茶屋 小樽店","en":"SNOOPY VILLAGE / OTARU","pick":"大正浪漫風商店，有豐富小樽店限定周邊、奶油餅乾與人氣史努比燒。","area":"小樽","buyAt":"SNOOPY茶屋 小樽店（SNOOPY Village 小樽）","address":"北海道小樽市堺町6-4 1F","carry":"周邊與餅乾常溫好帶；史努比燒建議現吃","tip":"6/16 逛堺町通 17:30 打烊前順逛；外帶甜點 10:00–17:00。","source":"https://www.snoopychaya.jp/","zone":"sakaimachi","index":5,"days":[5]},{"id":"gx-otaru-miffy","name":"小樽 MIFFY PORT TOWN","en":"MIFFY PORT TOWN / OTARU","pick":"小樽海港風格複合商店，結合麵包店與多款小樽店限定商品。","area":"小樽","buyAt":"小樽 MIFFY PORT TOWN（みっふぃーおやつ堂 小樽店）","address":"北海道小樽市堺町7-1","carry":"雜貨周邊常溫好帶；麵包建議當日享用","tip":"鄰近 LeTAO 與音樂盒堂，6/16 堺町通 17:30 前順路造訪。","source":"https://miffykitchenbakery.jp/","zone":"sakaimachi","index":5,"days":[5]}];

const ZONES={
susukino:{name:'薄野',lat:43.0538,lng:141.3535},maruyama:{name:'円山・西 18 丁目',lat:43.0535,lng:141.3261},odori:{name:'大通公園',lat:43.0604,lng:141.3542},station:{name:'札幌站',lat:43.0687,lng:141.3508},nijo:{name:'二條市場',lat:43.0582,lng:141.3602},
otaru:{name:'小樽站周邊',lat:43.1973,lng:141.0011},sakaimachi:{name:'小樽堺町通',lat:43.1908,lng:141.0082},yoichi:{name:'余市站周邊',lat:43.1953,lng:140.7942},
furano:{name:'富良野站周邊',lat:43.3479,lng:142.392},tomita:{name:'中富良野・富田農場',lat:43.4170,lng:142.4257},biei:{name:'美瑛站周邊',lat:43.5910,lng:142.4620},shikisai:{name:'美瑛・四季彩之丘',lat:43.5281,lng:142.4660},chiyoda:{name:'美瑛・千代田牧場',lat:43.5427,lng:142.4918},
noboribetsu:{name:'登別溫泉街',lat:42.4914,lng:141.1444},toyako:{name:'洞爺湖溫泉',lat:42.5653,lng:140.8220},niseko:{name:'二世谷高橋牧場',lat:42.8376,lng:140.6761},shakotan:{name:'積丹・日司町',lat:43.3270,lng:140.4810},airport:{name:'新千歲機場',lat:42.7746,lng:141.6926},jogai:{name:'札幌場外市場',lat:43.0714,lng:141.3235}
};
const MEAL_ZONE={b1:'susukino',b2:'nijo',b3:'station',b4:'station',b5:'jogai',b6:'nijo',b7:'jogai',b8:'susukino',b9:'station',b10:'jogai',bf10:'furano',bf8:'biei',bf9:'furano',bf11:'furano',bf12:'furano',bf14:'furano',bt1:'toyako',bt3:'toyako',bt4:'toyako',bo1:'otaru',bo2:'otaru',bo3:'otaru',bo4:'otaru',l1:'nijo',l2:'station',l3:'susukino',l4:'otaru',l5:'otaru',l6:'furano',l7:'odori',d1:'susukino',d2:'susukino',d3:'station',d4:'susukino',d5:'station',d6:'nijo',d7:'odori'};
const GIFT_ZONE={s1:'odori',s2:'station',s3:'odori',s4:'station',s5:'susukino',s6:'sakaimachi',s7:'sakaimachi',s8:'airport',s9:'airport',s10:'sakaimachi',s11:'furano',s12:'furano',s13:'station',s14:'maruyama',s15:'airport',s16:'airport',s17:'susukino',s18:'station',s19:'station',s20:'station'};
const GIFT_DAYS={
 '0':['s1','s2','s4','s13','s19'],
 '1A':['s14','s1','s2','s3','s18','s19','s20'],
 '2':['s11','s12'],
 '3':['s11','s12'],
 '4A':[],
 '5A':['s6','s7','s10'],
 '6A':['s6','s7','s13','s4','s2'],
 '7':['s1','s2','s4','s3','s13','s5','s17','s18','s19','s20'],
 '8':['s8','s9','s15','s16','s17','s5','s4','s2','s1']
};
const LABELS=['抵達札幌・索朗祭','北海道神宮・索朗祭','札幌取車・富田農場','美瑛・青池・白鬚瀑布','富良野南下・洞爺湖萬世閣','二世谷高橋牧場／小樽','積丹神威岬／回札幌','札幌完整購物日','新千歲機場返台'];

const dayRoot=document.getElementById('day-discover');
if(!dayRoot)return;
const MEAL_KEYS=['breakfast','lunch','dinner','sweets','latenight'];
const mealGrids=Object.fromEntries(MEAL_KEYS.map(key=>[key,document.getElementById('dd-meals-'+key)]));
const mealMore=Object.fromEntries(MEAL_KEYS.map(key=>[key,document.getElementById('dd-more-'+key)]));
const mealCounts=Object.fromEntries(MEAL_KEYS.map(key=>[key,document.getElementById('dd-count-'+key)]));
const giftGrid=document.getElementById('dd-gifts');
const giftCount=document.getElementById('dd-count-gifts');
const dayContextLabel=document.getElementById('dd-day-context');
const counts=document.getElementById('dd-count');
const mapPanel=document.getElementById('dd-map-panel');
const mapStatus=document.getElementById('dd-map-status');
const giftMore=document.getElementById('dd-more-gifts');
const FEATURED={breakfast:3,lunch:3,dinner:3,sweets:3,latenight:3,gifts:3};
let expanded={breakfast:false,lunch:false,dinner:false,sweets:false,latenight:false,gifts:false};
let localMap=null,markerLayer=null,markers={},currentPlaces=[],pendingFocus=null;
const scenicStops={
 '0':[['大通公園・YOSAKOI',43.0604,141.3542],['薄野',43.0538,141.3535]],
 '1A':[['北海道神宮',43.0542,141.3078],['大通公園・YOSAKOI',43.0604,141.3542],['薄野・狸小路',43.0538,141.3535]],
 '2A':[['札幌取車',43.0687,141.3508],['富田農場',43.4173,142.4255],['富良野',43.3479,142.392]],
 '3A':[['四季彩之丘',43.5281,142.4660],['白金青池',43.4935,142.6141],['白鬚瀑布',43.4746,142.6392],['森林精靈露台（備選）',43.3189,142.3578]],
 '4A':[['富良野',43.3479,142.392],['登別地獄谷（備選）',42.4975,141.1455],['洞爺湖溫泉',42.5653,140.8220]],
 '5A':[['洞爺湖',42.5653,140.8220],['有珠山纜車（備選）',42.5403,140.8588],['二世谷高橋牧場',42.8376,140.6761],['小樽運河',43.1992,141.0033]],
 '6A':[['小樽出發',43.1992,141.0033],['神威岬',43.3281,140.3440],['札幌站還車',43.0687,141.3508]],
 '7':[['二條市場',43.0582,141.3602],['札幌站百貨',43.0687,141.3508],['大通・狸小路',43.0572,141.3535]],
 '8':[['札幌站',43.0687,141.3508],['新千歲機場',42.7746,141.6926]]
};
// Tonight's hotel per trip day (index 0–7); day 8 flies home.
const GATE=['THE GATE HOTEL 札幌',43.0653,141.3510];
const STAY_PINS=[GATE,GATE,['Winery Hotel HITOHANA',43.3304,142.3647],['Winery Hotel HITOHANA',43.3304,142.3647],['洞爺湖萬世閣 Lakeside Terrace',42.5655,140.8195],['OMO5 小樽',43.1985,140.9977],GATE,GATE,null];
function dayLandmarks(ctx){
 const p=(typeof state!=='undefined'&&state.plan==='B')?'B':'A';
 return scenicStops[ctx.day+p]||scenicStops[String(ctx.day)]||[];
}
function safe(v){return String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
function indexToday(){return (typeof state!=='undefined'&&Number.isInteger(state.day))?state.day:0;}
function dayContext(){
 const day=indexToday();
 const plan=(typeof state!=='undefined'&&state.plan==='B')?'B':'A';
 const key=day+plan;
 const zoneMap={
  '0':['station','susukino','odori'],
  '1A':['station','maruyama','odori','nijo','susukino'],
  '2A':['tomita','furano'],
  '3A':['shikisai','biei','chiyoda','furano','tomita'],
  '4A':['toyako','noboribetsu'],
  '5A':['toyako','niseko','otaru','sakaimachi','yoichi'],
  '6A':['otaru','sakaimachi','yoichi','shakotan','station','susukino'],
  '7':['station','odori','nijo','susukino'],
  '8':['station','airport']
 };
 const zones=zoneMap[key]||zoneMap[String(day)]||['station'];
 const itinerary=typeof getDay==='function'?getDay(day):null;
 const label=itinerary?.title||LABELS[day];
 let detail='點選店家可在當日地圖定位。';
 if(day===2&&plan==='A')detail='札幌站取車後前往富田農場；下方提供中富良野、富良野午餐與晚餐候選。';
 else if(day===3&&plan==='A')detail='續住富良野 HITOHANA（不含早餐），下方提供美瑛午餐、富良野晚餐與伴手禮候選。';
 else if(day===4&&plan==='A')detail='6/15 為週二；若順路去登別，部分餐廳週二公休已自動標示。洞爺湖晚餐可優先安排溫泉飯店一泊二食。';
 else if(day===5&&plan==='A')detail='6/16 為週三，小樽政壽司本店與伊勢鮨駅中店公休已標示，建議挑其他營業店家。';
 else if(day===6&&plan==='A')detail='6/17 為週四，積丹多家海膽名店公休已自動標示！建議鎖定週四營業的みさき或鱗晃並提早抵達。';
 else if(day===8){
  detail='星宇 JX851 16:25 起飛；有足夠時間辦完報到與退稅手續，再考慮安檢前的午餐與採買。';
 }
 return {day,plan,zones:[...new Set(zones)],label,detail};
}
function allFor(ctx){
 // Helpers live inside allFor so the function stays self-contained.
 function markClosed(candidate,day){
  const api=window.HokkaidoClosedDay;
  if(!api)return candidate;
  const st=api.closedStatus(candidate.hours,api.tripWeekday(day));
  if(st)candidate.closed=st;
  return candidate;
 }
 const dining=window.HOKKAIDO_DINING;
 const plan=ctx.plan||(typeof state!=='undefined'&&state.plan==='B'?'B':'A');
 const planKey=String(ctx.day)+plan;
 const key=(dining?.roster?.[planKey])?planKey:String(ctx.day);
 const breakfasts=(BREAKFAST_ROSTER[planKey]||BREAKFAST_ROSTER[ctx.day]||[])
   .map(id=>BREAKFAST_VENUES.find(p=>p.id===id))
   .filter(Boolean)
   .map(p=>{
    const candidate=Object.assign({},p,{zone:MEAL_ZONE[p.id]});
    if(!candidate.zone||!ZONES[candidate.zone])return null;
    if(ctx.day===0)candidate.note='隔日早晨候選（或於 THE GATE HOTEL 加購早餐）；'+candidate.note;
    else if(!ctx.zones.includes(candidate.zone)&&!(ctx.day===4&&candidate.zone==='furano'))candidate.note='行程外宿當日建議以飯店早餐為主；此為札幌市區參考。'+candidate.note;
    return markClosed(candidate,ctx.day===0?1:ctx.day);
   })
   .filter(Boolean);
 const choices=[];
 const schedule=dining?.roster?.[key]||null;
 function pick(id,meal){
  const base=MEALS.find(p=>p.id===id)||EXTRA_MEALS.find(p=>p.id===id)||dining?.catalog?.[id];
  if(!base)return null;
  const candidate=Object.assign({},base,{meal,zone:base.zone||MEAL_ZONE[id]});
  if(!candidate.zone||!ZONES[candidate.zone])return null;
  if(ctx.day===8){
    candidate.note='返程前安檢區外餐飲候選；請先依航空公司與海關指示完成報到、免稅確認與托運。 '+candidate.note;
  }
  return markClosed(candidate,ctx.day);
 }
 for(const meal of ['lunch','dinner','sweets','latenight']){
  // Departure day (JX851 16:25): show lunch and sweets before check-in; no dinner or late-night food.
  if(ctx.day===8&&(meal==='latenight'||meal==='dinner'))continue;
  const keys=[...(schedule?.[meal]||[])];
  const names=new Set();
  for(const id of keys){
   const p=pick(id,meal);if(!p)continue;
   const unique=p.name.normalize('NFKC').toLowerCase().trim();
   if(names.has(unique))continue;
   names.add(unique);choices.push(p);
  }
 }
 const giftIds=GIFT_DAYS[planKey]||GIFT_DAYS[String(ctx.day)]||[];
 const gifts=[
  ...EXTRA_GIFTS.filter(p=>(p.index===ctx.day||(Array.isArray(p.days)&&p.days.includes(ctx.day)))),
  ...giftIds.map(id=>GIFTS.find(p=>p.id===id)).filter(Boolean).map(p=>{
   const baseZone=GIFT_ZONE[p.id];
   if(ctx.day===8&&!ctx.zones.includes(baseZone)&&ctx.zones.includes('airport')&&['s1','s2','s4','s5','s17'].includes(p.id)){
    return Object.assign({},p,{
     zone:'airport',
     buyAt:['s5','s17'].includes(p.id)?'新千歲機場 國內線 2F 伴手禮專櫃':'新千歲機場 國內線 2F／國際線出境免稅店',
     address:'北海道千歳市美々 新千歳空港 国内線 2F・国際線 3F',
     tip:'6/19 返台前於機場國內線 2F（或出境免稅店）補齊。',
     hoursOverride:'08:00–20:00（國際線免稅店依航班時段開放）',
     hoursSource:'https://www.hokkaido-airports.com/ja/new-chitose/spend/shop/'
    });
   }
   return Object.assign({},p,{zone:baseZone});
  })
 ].filter(p=>p.zone&&ctx.zones.includes(p.zone));
 const farm=gifts.find(p=>p.id==='gx-furano');
 const marche=gifts.find(p=>p.id==='s11');
 if(farm&&marche){
  const farmIndex=gifts.indexOf(farm);
  gifts[farmIndex]=Object.assign({},marche,{locations:[farm,marche]});
  gifts.splice(gifts.indexOf(marche),1);
 }
 return {meals:[...breakfasts,...choices],gifts};
}

/* Images have been sourced from individually linked Wikimedia Commons file pages.
 * A representative dish is not claimed to be a photograph from the listed store.
 * Photos of products or interiors are labeled separately. */
const PHOTO_LIBRARY={"egg":{"file":"Japanese egg sandwich in a sandwich case.jpg","author":"Quercus acuta","license":"CC BY-SA 4.0","label":"料理示意照"},"seafood":{"file":"Seafood bowl.jpg","author":"Douglas P. Perkins","license":"CC0 1.0","label":"料理示意照"},"sushi":{"file":"2009, sushi in Otaru -81219.jpeg","author":"Syced","license":"CC0 1.0","label":"小樽料理示意照"},"soup":{"file":"A soup curry dish in Sapporo - Flickr - odako1.jpg","author":"Koichi Oda","license":"CC BY-SA 2.0","label":"札幌料理示意照"},"ramen":{"file":"Sapporo miso ramen.jpg","author":"Schellack","license":"CC BY 3.0","label":"札幌料理示意照"},"lamb":{"file":"Genghis Khan dish.jpg","author":"Douglas P. Perkins","license":"CC0 1.0","label":"料理示意照"},"matsuo":{"file":"Matsuo Jingisukan.jpg","author":"Totti","license":"CC BY-SA 4.0","label":"品牌料理實拍（非指定分店）"},"uni":{"file":"UniIkuraDon.jpg","author":"Douglas P. Perkins","license":"CC BY 3.0","label":"料理示意照"},"white":{"file":"Shiroi koibito.jpg","author":"Fk","license":"CC BY-SA 3.0","label":"實際商品照片"},"rokkatei":{"file":"Marusei butter sand of Rokkatei (1).jpg","author":"毒島みるく","license":"CC0 1.0","label":"實際商品照片"},"royce":{"file":"Royce chocolate.jpg","author":"Antonio733","license":"CC BY-SA 4.0","label":"實際商品照片"},"kitakaro":{"file":"KITAKARO Sapporo Honkan interior 201904.jpg","author":"MIKI Yoshihito","license":"CC BY 2.0","label":"札幌本館實景"},"kinotoya":{"file":"KINOTOYA, Sapporo, Hokkaido, Japan, 札幌, 北海道, 日本, 焼きたてチーズタルト, きのとや, 新千歳空港店, さっぽろし, ほっかいどう, にっぽん, にほん (16720983681).jpg","author":"bryan...","license":"CC BY-SA 2.0","label":"品牌商品實景（非指定分店）"},"letao":{"file":"LeTAO-1.jpg","author":"Evelyn-rose","license":"CC0 1.0","label":"品牌門市示意（非小樽本店）"},"music":{"file":"Otaru Music Box Museum interior.jpg","author":"Liandrei","license":"CC BY-SA 4.0","label":"小樽店內實景"},"pie":{"file":"IMG small apple pie.jpg","author":"LostplanetKD73","license":"CC0 1.0","label":"蘋果派示意照"},"darumaReal":{"file":"Yakiniku on braziers at 成吉思汗 だるま in Sapporo, Japan (244).jpg","author":"Savannah Rivka","license":"CC BY-SA 4.0","label":"Daruma 本店實拍"},"roeEditorial":{"src":"https://images.unsplash.com/photo-1761095596580-c96bd32f84a2?auto=format&fit=crop&w=1100&q=82","creditUrl":"https://unsplash.com/photos/close-up-of-bright-orange-salmon-roe-in-a-tin-_eyJJf8Bwrc","author":"Madeline Liu","license":"Unsplash License","label":"鮭魚卵特寫／非店家實拍"},"ramenEditorial":{"src":"https://images.unsplash.com/photo-1526318896980-cf78c088247c?auto=format&fit=crop&w=1100&q=82","creditUrl":"https://unsplash.com/photos/ramen-dish-qom5MPOER-I","author":"Bon Vivant","license":"Unsplash License","label":"拉麵料理示意／非店家實拍"},"seafoodEditorial":{"src":"https://images.unsplash.com/photo-1752878821092-a0a77c6bd2f8?auto=format&fit=crop&w=1100&q=82","creditUrl":"https://unsplash.com/photos/sushi-bowl-with-various-fish-and-garnishes-GI_3suAJ-9Y","author":"Kris Tian","license":"Unsplash License","label":"海鮮丼示意／非店家實拍"},"lambCooked":{"file":"Sheep and cloud hill 2023-05-20(2) as.jpg","author":"Araisyohei","license":"CC BY 4.0","label":"北海道成吉思汗烤肉示意"}};
const PHOTO_BY_ID={"b1":"egg","b2":"seafoodEditorial","b3":"egg","b4":"egg","l1":"soup","l2":"sushi","l3":"ramenEditorial","l4":"sushi","l6":"uni","l7":"matsuo","d1":"darumaReal","d2":"roeEditorial","d3":"lambCooked","d4":"ramenEditorial","d5":"seafoodEditorial","d6":"soup","d7":"matsuo","x-yoi":"seafoodEditorial","x-biei":null,"x-tomita":null,"x-nobo":"seafoodEditorial","x-shik":"seafood","x-shako":"uni","s1":"white","s2":"rokkatei","s3":"kitakaro","s4":"royce","s5":"kinotoya","s6":"letao","s7":null,"s8":null,"s9":null,"s10":"music","s11":null,"s12":null,"s13":null,"gx-yoi":"seafood","gx-biei":null,"gx-furano":null,"gx-nobo":null,"gx-shako":"uni"};
const SHOP_HOURS={"s1":{"display":"10:00–20:00","source":"https://www.ishiya.co.jp/shop/001352.html"},"s2":{"display":"10:00–17:30；喫茶 10:30–16:30（喫茶週三休）","source":"https://www.rokkatei.co.jp/shop/sapporo/"},"s3":{"display":"10:00–18:00；2F 咖啡 11:00–17:00（L.O. 16:30）","source":"https://www.kitakaro.com/ext/tenpo/sapporohonkan.html"},"s4":{"display":"10:00–20:00（依百貨休館日）","source":"https://www.royce.com/brand/shop/detail/?no=101"},"s5":{"display":"10:00–20:00（依地下街休館日）","source":"https://www.sapporo-chikagai.jp/shop/single/176"},"s6":{"display":"09:00–18:00；2F 喫茶 L.O. 17:30；無休","source":"https://tabelog.com/hokkaido/A0106/A010601/1000304/"},"s7":{"display":"5–10月 平日（含假日）09:00–18:00、週末 09:00–19:00；11–4月 09:00–18:00；元旦休","source":"https://kamaei.co.jp/store_introduce/chokubai/"},"s8":{"display":"08:00–19:00","source":"https://bieisenka.jp/about/"},"s9":{"display":"07:30–20:30；無休","source":"https://www.hokkaido-airports.com/ja/new-chitose/spend/shop/42"},"s10":{"display":"09:00–18:00（2、3 樓 17:45 關閉）；無休","source":"https://www.otaru-orgel.co.jp/shop"},"gx-yoi":{"display":"09:00–18:00（週日 –17:00）；週四休","source":"https://tabelog.com/hokkaido/A0106/A010602/1000224/"},"gx-biei":{"display":"選果市場 6–8月 09:00–18:00；其他月份 10:00–17:00；12/30–1/5 休","source":"https://bieisenka.jp/about/"},"gx-furano":{"display":"4月下旬–10月 約 09:00–17:00（7月前後延長至 18:00）；冬季休園","source":"https://www.farm-tomita.co.jp/"},"gx-nobo":{"display":"購物 10:30 起；餐飲 11:30 起；L.O. 19:30、20:00 閉店","source":"http://www.onsenichiba.com/kisendo.html"},"gx-shako":{"display":"09:00–16:00；週二休","source":"https://www.kanko-shakotan.jp/food/"},"gx-furano-rokkatei":{"display":"10:00–16:30（喫茶 L.O. 16:00，依季節調整）","source":"https://www.rokkatei.co.jp/shop/asahikawa-and-furano/"},"gx-toya-wakasaimo":{"display":"09:00–18:00（依季節調整）","source":"https://www.wakasaimo.com/"},"gx-toya-lakehill":{"display":"09:00–17:00（季節調整）","source":"https://www.lake-hill.com/"},"gx-toya-silo":{"display":"08:30–18:00（5–10 月；冬季 08:30–17:00）","source":"https://www.laketoya.com/"},"gx-niseko-milk":{"display":"09:30–18:00；無休","source":"https://www.niseko-takahashi.jp/milkkobo/"},"s11":{"display":"10:00–18:00（6/20–8/31 至 19:00）；11 月中旬維護休館、12/31–1/1 休","source":"https://marche.furano.jp/"},"s12":{"display":"09:00–17:00（11–3 月至 16:00）；12/31–1/3 休","source":"https://www.furano-cheese.jp/"},"s13":{"display":"08:30–20:00；無休","source":"https://dousanhin.jp/store-information/sapporo"},"s14":{"display":"授與所 09:00–17:00（6 月開門 06:00–17:00）","source":"https://www.hokkaidojingu.or.jp/"},"s15":{"display":"07:00–20:30（依各機場土產店；全年無休）","source":"https://www.hokkaido-airports.com/ja/new-chitose/spend/shop/"},"s16":{"display":"09:00–20:00；年中無休","source":"https://www.sapporo-nougakkou.com/"},"s17":{"display":"10:00–20:00；不定休","source":"https://senshuan.co.jp/"},"s18":{"display":"10:00–20:00（依大丸札幌店；常於上午售完）","source":"https://snowcheese.jp/"},"s19":{"display":"09:00–21:00；無休","source":"https://www.sapporo-nougakkou.com/"},"s20":{"display":"10:00–20:00（依大丸札幌店營業時間）","source":"https://www.sapporo-nougakkou.com/"},"gx-otaru-kitty":{"display":"10:00–17:30（2F 喫茶 L.O. 17:00）；無休","source":"https://www.ginnokane.jp/"},"gx-otaru-chiikawa":{"display":"09:30–17:30（雞蛋糕 10:00–17:00；全店預約制）","source":"https://www.chiikawamogumogu.jp/"},"gx-otaru-snoopy":{"display":"09:30–17:30（外帶 10:00–17:00）","source":"https://www.snoopychaya.jp/"},"gx-otaru-miffy":{"display":"09:30–17:30；無休（臨時休除外）","source":"https://miffykitchenbakery.jp/"}};
function shopHours(p){
 const detail=SHOP_HOURS[p.id];
 return {display:p.hoursOverride||detail?.display||p.hours||'營業時間待確認',source:p.hoursSource||detail?.source||p.source};
}
function hoursHTML(p){
 const h=shopHours(p);
 return '<p class="dd-shop-hours"><span aria-hidden="true">◷</span> <span>營業時間（參考）</span> <strong>'+safe(h.display)+'</strong> '+
 '<a href="'+safe(h.source)+'" target="_blank" rel="noopener noreferrer" aria-label="查看'+safe(p.name)+'官方營業時間">核對 ↗</a></p>';
}
function giftHoursHTML(p){
 const h=shopHours(p);
 return '<p class="dd-shop-hours"><span aria-hidden="true">◷</span> <span>建議購買處營業</span> <strong>'+safe(h.display)+'</strong> '+
 '<a href="'+safe(h.source)+'" target="_blank" rel="noopener noreferrer" aria-label="查看'+safe(p.buyAt||p.name)+'營業時間">核對 ↗</a></p>';
}

const VERIFIED_RESTAURANT_PHOTOS={
 d1:{file:'Yakiniku on braziers at 成吉思汗 だるま in Sapporo, Japan (244).jpg',
  author:'Savannah Rivka',license:'CC BY-SA 4.0',
  label:'成吉思汗 だるま 店內實拍',type:'現場餐點'},
 l5:{file:'Wakadorijidainaruto-honten01.JPG',
  author:'Gpx-evo',license:'CC BY-SA 3.0',
  label:'若鶏時代なると小樽本店 店面實景',type:'店面外觀'},
 sweetKitakaroSapporo:{file:'KITAKARO Sapporo Honkan interior 201904.jpg',
  author:'MIKI Yoshihito',license:'CC BY 2.0',
  label:'北菓楼 札幌本館 館內實景',type:'店面實景'},
 sweetCtsKinotoya:{file:'KINOTOYA, Sapporo, Hokkaido, Japan, 札幌, 北海道, 日本, 焼きたてチーズタルト, きのとや, 新千歳空港店, さっぽろし, ほっかいどう, にっぽん, にほん (16720983681).jpg',
  author:'bryan...',license:'CC BY-SA 2.0',
  label:'きのとや 新千歲機場店 現烤起司塔',type:'店面實拍'}
};
/* Direct links are source-verified Tabelog store pages. For unverified shops,
   use Tabelog's own restaurant search rather than guessing an ID or branch. */
const TABELOG_DIRECT={"bieiDaimaru":"https://tabelog.com/hokkaido/A0104/A010403/1020065/","cityMaruyamaKyoju":"https://tabelog.com/hokkaido/A0101/A010105/1054392/","cityYoshidaya":"https://tabelog.com/hokkaido/A0101/A010102/1086115/","d1":"https://tabelog.com/hokkaido/A0101/A010103/1000007/","d2":"https://tabelog.com/hokkaido/A0101/A010103/1003784/","l1":"https://tabelog.com/hokkaido/A0101/A010102/1082918/","d6":"https://tabelog.com/hokkaido/A0101/A010102/1082918/","l2":"https://tabelog.com/hokkaido/A0101/A010101/1001102/","l3":"https://tabelog.com/hokkaido/A0101/A010103/1002793/","l4":"https://tabelog.com/hokkaido/A0106/A010601/1000209/","l5":"https://tabelog.com/hokkaido/A0106/A010601/1000906/","d4":"https://tabelog.com/hokkaido/A0101/A010103/1000150/","l7":"https://tabelog.com/hokkaido/A0101/A010102/1002898/","d7":"https://tabelog.com/hokkaido/A0101/A010102/1002898/","x-yoi":"https://tabelog.com/hokkaido/A0106/A010602/1000224/","x-shik":"https://tabelog.com/hokkaido/A0107/A010701/1031081/","citySuage":"https://tabelog.com/hokkaido/A0101/A010103/1006004/","cityIchigen":"https://tabelog.com/hokkaido/A0101/A010103/1025072/","d5":"https://tabelog.com/hokkaido/A0101/A010101/1000299/","d3":"https://tabelog.com/hokkaido/A0101/A010202/1000159/","airportIchigen":"https://tabelog.com/hokkaido/A0107/A010701/1034338/","airportShirakaba":"https://tabelog.com/hokkaido/A0107/A010701/1007892/","airportKantaro":"https://tabelog.com/hokkaido/A0107/A010701/1049433/","airportNewSanko":"https://tabelog.com/hokkaido/A0107/A010701/1069364/","airportHanabusa":"https://tabelog.com/hokkaido/A0107/A010701/1000819/","airportKeyaki":"https://tabelog.com/hokkaido/A0107/A010701/1042872/","b3":"https://tabelog.com/hokkaido/A0101/A010102/1046356/","x-shako":"https://tabelog.com/hokkaido/A0106/A010602/1003109/","otaruPoseidon":"https://tabelog.com/hokkaido/A0106/A010601/1042928/","otaruWaraku":"https://tabelog.com/hokkaido/A0106/A010601/1001257/","b1":"https://tabelog.com/hokkaido/A0101/A010104/1001503/","b2":"https://tabelog.com/hokkaido/A0101/A010103/1000272/","otaruIse":"https://tabelog.com/hokkaido/A0106/A010601/1045303/","otaruSankaku":"https://tabelog.com/hokkaido/A0106/A010601/1027887/","x-nobo":"https://tabelog.com/hokkaido/A0108/A010803/1002147/","noboDaio":"https://tabelog.com/hokkaido/A0108/A010803/1006770/","noboNobojin":"https://tabelog.com/hokkaido/A0108/A010803/1059982/","noboChiba":"https://tabelog.com/hokkaido/A0108/A010803/1023670/","noboKitaUdon":"https://tabelog.com/hokkaido/A0108/A010803/1081478/","noboEnmaken":"https://tabelog.com/hokkaido/A0108/A010803/1074628/","l6":"https://tabelog.com/hokkaido/A0104/A010403/1000298/","x-biei":"https://tabelog.com/hokkaido/A0104/A010403/1005336/","x-tomita":"https://tabelog.com/hokkaido/A0104/A010403/1024348/","furanoYuiga":"https://tabelog.com/hokkaido/A0104/A010403/1000063/","furanoKodamaya":"https://tabelog.com/hokkaido/A0104/A010403/1010159/","furanoNatural":"https://tabelog.com/hokkaido/A0104/A010403/1061688/","furanoFukuzushi":"https://tabelog.com/hokkaido/A0104/A010403/1007198/","b4":"https://tabelog.com/hokkaido/A0101/A010102/1042576/","shakotanNakamuraya":"https://tabelog.com/hokkaido/A0106/A010602/1005212/","shakotanFuji":"https://tabelog.com/hokkaido/A0106/A010602/1000239/","shakotanRinkou":"https://tabelog.com/hokkaido/A0106/A010602/1001759/","shakotanSugino":"https://tabelog.com/hokkaido/A0106/A010602/1024105/","cityOkushiba":"https://tabelog.com/hokkaido/A0101/A010101/1041930/","b5":"https://tabelog.com/hokkaido/A0101/A010204/1000153/","b6":"https://tabelog.com/hokkaido/A0101/A010103/1035973/","b7":"https://tabelog.com/hokkaido/A0101/A010105/1005395/","b8":"https://tabelog.com/hokkaido/A0101/A010103/1081326/","b9":"https://tabelog.com/hokkaido/A0101/A010101/1001677/","cityAmeNo2":"https://tabelog.com/hokkaido/A0101/A010102/1058229/","cityToritonMaruyama":"https://tabelog.com/hokkaido/A0101/A010105/1036005/","cityMaruyamaJin":"https://tabelog.com/hokkaido/A0101/A010105/1045644/","sweetLumiereEtOmbre":"https://tabelog.com/hokkaido/A0101/A010104/1055049/"};
function tabelogPhotoLink(p){
 const direct=TABELOG_DIRECT[p.id];
 return {
  url:direct||('https://tabelog.com/rstLst/?sk='+encodeURIComponent(p.name+' '+(p.area||'北海道'))),
  direct:Boolean(direct)
 };
}

function googleRestaurantURL(p){
 const query=[p.name,p.address||p.place||p.area,'北海道'].filter(Boolean).join(' ');
 return 'https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(query);
}
// Photos selected and supplied in this conversation, keyed by actual restaurant ID.
// Do not display another restaurant's photo. Asset files are provided separately in the
// image package and must be committed under assets/photos/restaurants/ before rendering.
// 損壞原檔已刪除（Git 提交 50ce819 可取回）；s12 使用使用者指定的既有照片。
const USER_SPECIALTY_PHOTOS={"s8":"bieiCornBread.webp","s11":"furanoLavenderCandle.webp","s12":"farmTomitaSouvenirs.webp","s13":"北海道哈密瓜果凍.webp","s9":"薯條三兄弟.webp","s14":"神宮の梅.webp","gx-furano":"furanoLavenderOil.jpg","gx-toya-wakasaimo":"wakasaimoToya.jpg","gx-niseko-milk":"nisekoMilkKobo.jpg"};
USER_SPECIALTY_PHOTOS.sweetNisekoMilk='nisekoMilkKobo.jpg';
USER_SPECIALTY_PHOTOS.sweetWakasaimo='wakasaimoToya.jpg';
USER_SPECIALTY_PHOTOS.s15='ameWaYasashikuNo2Kit.jpg';
USER_SPECIALTY_PHOTOS['gx-otaru-kitty']='ginNoKaneHelloKittyCup.jpg';
USER_SPECIALTY_PHOTOS.s16='sapporoNougakkouCheeseCake.jpg';
USER_SPECIALTY_PHOTOS.sweetCtsSapporoNougakkou='sapporoNougakkouCheeseCake.jpg';
USER_SPECIALTY_PHOTOS.s17='senshuanNamaNorthman.jpg';
USER_SPECIALTY_PHOTOS.s18='snowCheeseDaimaru.jpg';
USER_SPECIALTY_PHOTOS.s5='kinotoyaCheeseTart.jpg';
USER_SPECIALTY_PHOTOS.s19='sapporoNougakkouAnButter.jpg';
USER_SPECIALTY_PHOTOS.s20='sapporoNougakkouBakedCheeseCake.jpg';
USER_SPECIALTY_PHOTOS.sweetSapporoNougakkouJr='sapporoNougakkouAnButter.jpg';
USER_SPECIALTY_PHOTOS.sweetSenshuanNamaNorthman='senshuanNamaNorthman.jpg';
USER_SPECIALTY_PHOTOS.sweetCtsBieiCornBread='bieiCornBread.webp';
USER_SPECIALTY_PHOTOS['gx-otaru-chiikawa']='chiikawaOtaru.jpg';
USER_SPECIALTY_PHOTOS['gx-otaru-snoopy']='snoopyVillageOtaru.jpg';
USER_SPECIALTY_PHOTOS['gx-otaru-miffy']='miffyPortTownOtaru.jpg';
USER_SPECIALTY_PHOTOS.s1='shiroiKoibito.jpg';
USER_SPECIALTY_PHOTOS.s2='maruseiButterSand.jpg';
USER_SPECIALTY_PHOTOS.s3='kaitakuOkaki.jpg';
USER_SPECIALTY_PHOTOS.s4='royceNamaChocolate.jpg';
USER_SPECIALTY_PHOTOS.s6='letaoDoubleFromage.jpg';
USER_SPECIALTY_PHOTOS.s10='otaruOrgelMuseum.jpg';
USER_SPECIALTY_PHOTOS['gx-shako']='shakotanSeafoodSouvenirs.jpg';
const PHOTO_ROTATIONS={
 s7:['./assets/photos/restaurants/kamaeiKamaboko.webp','./assets/photos/restaurants/kamaeiFactoryStore.webp'],
 s16:['./assets/photos/specialties/sapporoNougakkouCheeseCake.jpg','./assets/photos/specialties/sapporoNougakkouCheeseCake2.jpg'],
 sweetCtsSapporoNougakkou:['./assets/photos/specialties/sapporoNougakkouCheeseCake.jpg','./assets/photos/specialties/sapporoNougakkouCheeseCake2.jpg']
};
function rotatingPhotoMarkup(p,basePath,altText,captionTitle,captionCredit,attrName){
 const list=PHOTO_ROTATIONS[p.id];
 const paths=Array.isArray(list)&&list.length>1?list:[basePath];
 const imgs=paths.map((src,i)=>'<img src="'+safe(src)+'" alt="'+safe(altText)+'" loading="lazy" decoding="async"'+(i>0?' hidden':'')+'>').join('');
 const badge=paths.length>1?' <span class="dd-photo-cycle" aria-hidden="true">1/'+paths.length+'</span>':'';
 return '<figure class="dd-photo dd-photo-verified dd-photo-user" '+attrName+'="'+safe(p.id)+'"'+(paths.length>1?' data-photo-rotate="true"':'')+'>'+
   imgs+
   '<figcaption><span>'+safe(captionTitle)+badge+'</span></figcaption></figure>';
}
function suppliedSpecialtyPhotoMarkup(p){
 const file=USER_SPECIALTY_PHOTOS[p.id];
 if(!file)return null;
 const folder=p.id==='s12'?'restaurants':'specialties';
 const path='./assets/photos/'+folder+'/'+file;
 return rotatingPhotoMarkup(p,path,p.name+'：使用者提供的特產商品照片',p.name+' · 商品照片','圖片由使用者提供','data-specialty-photo');
}
const USER_RESTAURANT_PHOTOS={"d4":"keyakiSusukinoHonten.webp","l7":"matsuiJingisukanOdoriMinami1.webp","d7":"matsuiJingisukanOdoriMinami1.webp","d2":"hachikyoHonten.webp","d5":"kaniHonkeSapporoEkimae.webp","d3":"sapporoBeerGarden.webp","l1":"garakuSapporoHonten.webp","d6":"garakuSapporoHonten.webp","l2":"nemuroHanamaruJrTower.webp","l3":"shingenMinami6.webp","d1":"darumaHonten.webp","airportIchigen":"ichigenNewChitose.webp","airportShirakaba":"shirakabaSansoNewChitose.webp","airportKantaro":"kantaroNewChitose.webp","airportNewSanko":"otaruNewSankoNewChitose.webp","airportHanabusa":"hanabusaNewChitose.webp","airportKeyaki":"keyakiNewChitose.webp","b3":"cafeYoshimiAkarenga.webp","b4":"northernTerraceDiner.webp","x-shako":"misakiShakotan.webp","citySuage":"suagePlus.webp","cityIchigen":"ichigenSohonten.webp","cityOkushiba":"okushibaSoseiji.webp","l4":"otaruMasazushiHonten.webp","otaruWaraku":"warakuOtaru.webp","b1":"sandriaHonten.webp","x-yoi":"kakizakiSeafoodKobo.webp","gx-yoi":"kakizakiSeafoodKobo.webp","otaruPoseidon":"otaruPoseidonSakaimachi.webp","x-nobo":"noboribetsuOnsenIchiba.webp","gx-nobo":"noboribetsuOnsenIchiba.webp","noboChiba":"chibaNoboribetsu.webp","noboDaio":"ajinoDaioNoboribetsu.webp","otaruIse":"isezushiOtaruEkinaka.webp","l5":"narutoHonten.webp","otaruSankaku":"takinamiShokudo.webp","l6":"kumagera.webp","x-tomita":"tomitaMelonHouse.webp","furanoKodamaya":"kodamaya.webp","furanoNatural":"naturalDiningFurano.webp","furanoFukuzushi":"fukuzushi.webp","noboNobojin":"hokkaidoBbqNobojin.webp","shakotanNakamuraya":"nakamurayaShakotan.webp","shakotanFuji":"fujizushiShakotan.webp","shakotanRinkou":"rinkouShokudo.webp","shakotanSugino":"suginoUnizenShakotan.webp","noboKitaUdon":"kitaNoboruUdon.webp","noboEnmaken":"enmakenNoboribetsu.webp","s7":"kamaeiKamaboko.webp","b2":"どんぶり茶屋 二條市場店.webp","x-biei":"RESTAURANT ASPERGES.webp","furanoYuiga":"唯我獨尊 Yuiga Doxon.webp"};
USER_RESTAURANT_PHOTOS.b8='juneCoffeeSapporo.webp';
USER_RESTAURANT_PHOTOS.b9='starbucksSapporoStellarPlace.webp';
USER_RESTAURANT_PHOTOS.b6='ohisoNijoMarket.webp';
USER_RESTAURANT_PHOTOS.b7='uomasaMarketSushi.webp';
USER_RESTAURANT_PHOTOS.b5='kitanogurumeSeafood.webp';
USER_RESTAURANT_PHOTOS.citySato='parfaitSatoHonten.webp';
USER_RESTAURANT_PHOTOS.cityLungo='lungoCarnivalTanukikoji.webp';
USER_RESTAURANT_PHOTOS.cityYoshidaya='yoshidayaTeppanHamburg.webp';
USER_RESTAURANT_PHOTOS.cityToritatsu='toritatsuTanukikoji.webp';
USER_RESTAURANT_PHOTOS.cityMaruyamaKyoju='maruyamaKyojuCurry.webp';
USER_RESTAURANT_PHOTOS.cityJacksonville='jacksonvilleMoyukSapporo.webp';
USER_RESTAURANT_PHOTOS.furanoTomikawa='tomikawaHinodeFurano.webp';
USER_RESTAURANT_PHOTOS.furanoTopical='topicalSushiFurano.webp';
USER_RESTAURANT_PHOTOS.furanoIchiba='ichibaShokudoFurano.webp';
USER_RESTAURANT_PHOTOS.furanoCampana='campanaRokkateiFurano.webp';
USER_RESTAURANT_PHOTOS.furanoPizza='furanoCheesePizza.webp';
USER_RESTAURANT_PHOTOS.furanoWinehouse='furanoWineHouse.webp';
USER_RESTAURANT_PHOTOS.furanoMasaya='masayaOkonomiyakiFurano.webp';
USER_RESTAURANT_PHOTOS.furanoSaigen='saigenRamenFurano.webp';
USER_RESTAURANT_PHOTOS.furanoMorinotokei='moriNoTokeiFurano.webp';
USER_RESTAURANT_PHOTOS.furanoMangoo='yakinikuMangooFurano.webp';
USER_RESTAURANT_PHOTOS.furanoRobata='robataFurano.webp';
USER_RESTAURANT_PHOTOS.furanoSennari='sennariFurano.webp';
USER_RESTAURANT_PHOTOS.furanoSuzukifukutaro='suzukifukutaroFurano.webp';
USER_RESTAURANT_PHOTOS.furanoMasajin='masajinFurano.webp';
USER_RESTAURANT_PHOTOS.toyaBoyotei='boyoteiToyako.webp';
USER_RESTAURANT_PHOTOS.toyaSendoan='sendoanToyako.webp';
USER_RESTAURANT_PHOTOS.bt3='lakeHillFarmToyako.webp';
USER_RESTAURANT_PHOTOS['gx-toya-lakehill']='lakeHillFarmToyako.webp';
USER_RESTAURANT_PHOTOS.nisekoPrativo='prativoNiseko.webp';
USER_RESTAURANT_PHOTOS.nisekoMandriano='mandrianoNiseko.webp';
USER_RESTAURANT_PHOTOS.bo2='takinamiShokudo.webp';
USER_RESTAURANT_PHOTOS.bo3='ajidokoroTakedaOtaru.webp';
USER_RESTAURANT_PHOTOS.bo1='omo5OtaruBreakfast.webp';
USER_RESTAURANT_PHOTOS['gx-toya-silo']='siloObservatoryToyako.webp';
USER_RESTAURANT_PHOTOS.bt1='toyaManseikakuBreakfast.webp';
USER_RESTAURANT_PHOTOS.bf11='newFuranoPrinceBreakfast.webp';
USER_RESTAURANT_PHOTOS.bf10='kitchenEvelsaFurano.jpg';
USER_RESTAURANT_PHOTOS.bf8='bieiSenkaBiei.jpg';
USER_RESTAURANT_PHOTOS['gx-biei']='bieiSenkaBiei.jpg';
USER_RESTAURANT_PHOTOS.bf9='roninCoffeeFurano.jpg';
USER_RESTAURANT_PHOTOS.toyaManseikakuDinner='toyaManseikakuDinner.jpg';
USER_RESTAURANT_PHOTOS['gx-furano-rokkatei']='campanaRokkateiFurano.webp';
USER_RESTAURANT_PHOTOS.bf12='kitaguniFuranoBreakfast.jpg';
USER_RESTAURANT_PHOTOS.furanoKoko='ezoDiningKokoFurano.jpg';
USER_RESTAURANT_PHOTOS.furanoFenixMoku='fenixMokuFurano.jpg';
USER_RESTAURANT_PHOTOS.furanoFsGate='kitchenFarmFsGateFurano.jpg';
USER_RESTAURANT_PHOTOS.furanoDonFurano='donFurano.jpg';
USER_RESTAURANT_PHOTOS.bf14='fenixMokuFurano.jpg';
USER_RESTAURANT_PHOTOS.lateOtaruYamanosaru='yamanosaruOtaruEkimae.jpg';
USER_RESTAURANT_PHOTOS.lateFuranoBar='furanoBar.jpg';
USER_RESTAURANT_PHOTOS.lateRamenYokocho='gansoSapporoRamenYokocho.jpg';
USER_RESTAURANT_PHOTOS.lateParfaitMil='parfaiteriaMil.jpg';
USER_RESTAURANT_PHOTOS.sweetKinotoyaOdori='kinotoyaOdoriPark.jpg';
USER_RESTAURANT_PHOTOS.sweetRokkateiSapporo='rokkateiSapporoHonten.jpg';
USER_RESTAURANT_PHOTOS.sweetLetaoHonten='letaoOtaruHonten.jpg';
USER_RESTAURANT_PHOTOS.sweetFuranoDelice='furanoDelice.jpg';
USER_RESTAURANT_PHOTOS.sweetTomitaSoft='farmTomitaLavenderSoft.jpg';
USER_RESTAURANT_PHOTOS.sweetCtsKitakaro='kitakaroNewChitose.jpg';
USER_RESTAURANT_PHOTOS.sweetCtsRoyce='royceChocolateWorld.jpg';
USER_RESTAURANT_PHOTOS.sweetCtsCalbee='calbeePlusNewChitose.jpg';
USER_RESTAURANT_PHOTOS.sweetCtsKinotoya='kinotoyaNewChitose.jpg';
USER_RESTAURANT_PHOTOS.lateParfaitPal='parfaiteriaPal.jpg';
USER_RESTAURANT_PHOTOS.lateTorikizokuSusukino='torikizokuSusukino.jpg';
USER_RESTAURANT_PHOTOS.sweetEspressoDWorksSusukino='espressoDWorksCoconoSusukino.jpg';
USER_RESTAURANT_PHOTOS.cityAmeNo2='ameWaYasashikuNo2.jpg';
USER_RESTAURANT_PHOTOS.citySamaOdori='samaSapporoOdori.jpg';
USER_RESTAURANT_PHOTOS.cityToritonMaruyama='toritonMaruyama.jpg';
USER_RESTAURANT_PHOTOS.b10='marusanMikamiShoten.jpg';
USER_RESTAURANT_PHOTOS.sapporoMikami='marusanMikamiShoten.jpg';
USER_RESTAURANT_PHOTOS.bo4='otaruRinyuAsaichi.jpg';
USER_RESTAURANT_PHOTOS.otaruRinyu='otaruRinyuAsaichi.jpg';
USER_RESTAURANT_PHOTOS.sweetOtaruGinnokane='ginNoKaneOtaru.jpg';
USER_RESTAURANT_PHOTOS.sweetRokkateiJingu='rokkateiJinguChaya.jpg';
USER_RESTAURANT_PHOTOS.cityMaruyamaJin='maruyamaJin.jpg';
USER_RESTAURANT_PHOTOS.cityGrazieSusukino='grazieSusukino.jpg';
USER_RESTAURANT_PHOTOS.sweetLumiereEtOmbre='lumiereEtOmbre.jpg';
USER_RESTAURANT_PHOTOS.citySushidon='sushidonTanukikoji.jpg';
USER_RESTAURANT_PHOTOS.cityYakinikuBarTamura='yakinikuBarTamuraAkarenga.jpg';
USER_RESTAURANT_PHOTOS.sweetOtaruYamanaka='yamanakaFarmOtaru.jpg';
USER_RESTAURANT_PHOTOS.lateOtaruWarehouseNo1='otaruWarehouseNo1.jpg';
const USER_RESTAURANT_PHOTO_CREDITS={l5:'圖片由使用者提供 · booji.com／小布少爺'};
function suppliedPhotoMarkup(p){
 const file=USER_RESTAURANT_PHOTOS[p.id];
 if(!file)return null;
 const path='./assets/photos/restaurants/'+file;
 const credit=USER_RESTAURANT_PHOTO_CREDITS[p.id]||'圖片由使用者提供';
 return rotatingPhotoMarkup(p,path,p.name+'：使用者提供的店家料理照片',p.name+' · 店家照片',credit,'data-restaurant-photo');
}

function verifiedRestaurantPhoto(p){
 const supplied=suppliedPhotoMarkup(p);
 if(supplied)return supplied;
 const photo=VERIFIED_RESTAURANT_PHOTOS[p.id];
 if(!photo){
  const specialty=suppliedSpecialtyPhotoMarkup(p);
  if(specialty)return specialty;
 }
 if(!photo){
  return '<div class="dd-photo dd-photo-authentic-pending" role="group" aria-label="查看'+safe(p.name)+'真實照片">'+
    '<div class="dd-authentic-symbol">HOKKAIDO / FOOD JOURNAL</div>'+
    '<div class="dd-authentic-name">'+safe(p.name)+'</div>'+
    '<a class="dd-authentic-link" href="'+safe(tabelogPhotoLink(p).url)+'" target="_blank" rel="noopener noreferrer" aria-label="前往食べログ查看'+safe(p.name)+'的照片或搜尋結果">在食べログ查看實拍　↗</a>'+
    '<small>連至食べログ'+(tabelogPhotoLink(p).direct?'店家頁':'搜尋')+'</small></div>';
 }
 const file=photo.file.replace(/ /g,'_');
 const src='https://commons.wikimedia.org/wiki/Special:FilePath/'+encodeURIComponent(file)+'?width=900';
 const credit='https://commons.wikimedia.org/wiki/File:'+encodeURIComponent(file);
 return '<figure class="dd-photo dd-photo-verified"><img src="'+safe(src)+'" alt="'+safe(photo.label)+'" loading="lazy" decoding="async" referrerpolicy="no-referrer">'+
   '<figcaption><span>'+safe(photo.label)+'</span></figcaption></figure>';
}
function restaurantPhotoSourceLinks(p){
 const t=tabelogPhotoLink(p);
 const label=t.direct?'食べログ實拍':'食べログ搜尋照片';
 const search='<a class="dd-actual-photo-link" href="'+safe(t.url)+'" target="_blank" rel="noopener noreferrer">'+label+' ↗</a>';
 return search;
}

function photoHTML(p){
 // Exact restaurant photos only: never use stock/other-shop dishes as a restaurant's photograph.
 if(p.meal)return verifiedRestaurantPhoto(p);
 const specialtyPhoto=suppliedSpecialtyPhotoMarkup(p);
 if(specialtyPhoto)return specialtyPhoto;
 const userPhoto=suppliedPhotoMarkup(p);
 if(userPhoto)return userPhoto;
 // Branded souvenir photographs retain the original credited sources.
 const key=Object.prototype.hasOwnProperty.call(PHOTO_BY_ID,p.id)?PHOTO_BY_ID[p.id]:p.photoKey;
 const photo=key?PHOTO_LIBRARY[key]:null;
 if(!photo)return '';
 const path=photo.file?photo.file.replace(/ /g,'_'):'';
 const url=photo.src||('https://commons.wikimedia.org/wiki/Special:FilePath/'+encodeURIComponent(path)+'?width=900');
 const credit=photo.creditUrl||('https://commons.wikimedia.org/wiki/File:'+encodeURIComponent(path));
 return '<figure class="dd-photo"><img src="'+safe(url)+'" alt="'+safe(p.name+'相關'+photo.label)+'" loading="lazy" decoding="async" referrerpolicy="no-referrer">'+
 '<figcaption><span>'+safe(photo.label)+'</span></figcaption></figure>';
}

function editorialMeals(items,day){
 const order=(day===0?['dinner','lunch','breakfast']:day===8?['breakfast','lunch','dinner']:day===4||day===6?['lunch','breakfast','dinner']:['lunch','dinner','breakfast']).concat(['sweets','latenight']);
 const rank=p=>p.closed==='closed'?2:(p.closed||p.detour)?1:0;
 return items.map((p,i)=>({p,i})).sort((a,b)=>order.indexOf(a.p.meal)-order.indexOf(b.p.meal)||rank(a.p)-rank(b.p)||a.i-b.i).map(x=>x.p);
}
function focusButton(p,kind){
 const label=kind==='gift'?'查看建議購買區域':'在地圖查看';
 return '<button type="button" class="dd-map-action" data-dd-place="'+safe(p.id)+'" data-dd-kind="'+kind+'" aria-label="在當日地圖查看'+safe(p.name)+'所在區域">⌖ '+label+'</button>';
}

function foodCard(p){
 const mealName={breakfast:'早餐',lunch:'午餐',dinner:'晚餐',sweets:'點心',latenight:'宵夜'}[p.meal]||'餐飲';
 const closedTag=p.closed==='closed'?'<span class="dd-closed-tag">當日公休</span>':p.closed==='maybe'?'<span class="dd-closed-tag is-maybe">當日可能公休</span>':'';
 return '<article class="dd-pick meal-card'+(p.closed==='closed'?' is-closed':'')+'" role="listitem" data-dd-card="'+safe(p.id)+'">'+photoHTML(p)+
 '<div class="dd-pick-kicker">'+mealName+' / '+safe(p.area)+closedTag+'</div>'+
 '<h5>'+safe(p.name)+'</h5><div class="dd-pick-en">'+safe(p.en)+'</div>'+
 '<p class="dd-pick-feature">'+safe(p.dish)+'</p>'+hoursHTML(p)+
 '<button type="button" class="meal-more" aria-expanded="false" aria-label="更多資訊：'+safe(p.name)+'">更多資訊</button>'+
 '<p class="dd-pick-detail">'+safe(p.note)+'</p>'+
 '<div class="dd-pick-foot">'+focusButton(p,'meal')+
 '<a class="meal-map-link" href="'+safe(googleRestaurantURL(p))+'" target="_blank" rel="noopener noreferrer">Google Maps 店址 ↗</a>'+
 restaurantPhotoSourceLinks(p)+'<a href="'+safe(p.source)+'" target="_blank" rel="noopener noreferrer">店家資料 ↗</a></div></article>';
}
function carryBadgeHTML(p){
 const text=String(p.carry||'');
 if(/非食品|玻璃瓶|易碎|防摔/.test(text))return '<span class="dd-carry-badge is-nonfood">非食品・托運</span>';
 if(/當日|3\s*日|現吃/.test(text))return '<span class="dd-carry-badge is-short">3日內・返台前買</span>';
 if(/冷藏|保冷|冷凍/.test(text))return '<span class="dd-carry-badge is-chill">須保冷・返台前買</span>';
 return '<span class="dd-carry-badge is-ambient">常溫好帶</span>';
}
function giftCard(p){
 const places=p.locations||[p];
 const placeDetails=places.map(place=>
  '<div class="dd-gift-place">'+
  '<p class="dd-pick-detail"><strong>建議購買：</strong>'+safe(place.buyAt||'當地物產販售處')+'</p>'+
  giftHoursHTML(place)+
  '<p class="dd-pick-detail">'+safe(place.tip)+'　'+safe(place.carry)+'</p>'+
  '<div class="dd-pick-foot">'+focusButton(place,'gift')+'<a href="'+safe(place.source)+'" target="_blank" rel="noopener noreferrer">特產資訊 ↗</a></div></div>'
 ).join('');
 const photoNote=p.locations?'<p class="dd-pick-detail">圖片為香氛商品示例，實際販售品項請以各店為準。</p>':'';
 return '<article class="dd-pick" role="listitem" data-dd-card="'+safe(p.id)+'">'+photoHTML(p)+
 '<div class="dd-pick-kicker">LOCAL SPECIALTY / '+safe(p.area)+carryBadgeHTML(p)+'</div>'+
 '<h5>'+safe(p.name)+'</h5><div class="dd-pick-en">'+safe(p.en)+'</div>'+
 '<p class="dd-pick-feature">'+safe(p.pick)+'</p>'+photoNote+placeDetails+'</article>';
}
function updateMore(btn,name,length,limit){
 if(!btn)return;
 const remainder=Math.max(0,length-limit),open=expanded[name];
 btn.hidden=!remainder;
 btn.textContent=open?'收起精選':'探索更多 · +'+remainder;
 btn.setAttribute('aria-expanded',String(open));
}
/* ---- Hokkaido Drinks Pocket List (cross-day, filterable by purchase channel) ---- */
const DRINK_CHANNELS=[
 {id:'all',label:'全部'},
 {id:'grocery',label:'超商・超市'},
 {id:'liquor',label:'百貨酒專'},
 {id:'jingu',label:'神宮限定'}
];
const DRINK_CHANNEL_LABEL={grocery:'超商・超市',liquor:'百貨酒專',jingu:'神宮限定'};
const DRINKS_FEATURED=4;
const DRINKS=[
 {id:'dr-kamikawa',name:'上川大雪',en:'KAMIKAWA TAISETSU',type:'日本酒（清酒）',brewery:'上川大雪酒造',channels:['liquor'],carry:'託運防撞',hot:'Threads 4 人推薦・1 人附和',todayDays:[],buyAt:'百貨酒專／大型超市（機場也可補貨）',note:'網友評價「唯一」「真的很好喝」「超好喝」；市區酒專／超市看到可先比價入手，機場也有特殊款可補貨。',photo:'./assets/photos/specialties/kamikawaTaisetsu.jpg',source:'https://kamikawa-taisetsu.co.jp/'},
 {id:'dr-sapporo-classic',name:'Sapporo Classic Beer',en:'SAPPORO CLASSIC',type:'北海道限定啤酒',brewery:'サッポロビール',channels:['grocery'],carry:'當地現喝・託運防撞',hot:'22 讚（原 PO 推「房間冰箱必備」）',todayDays:[],buyAt:'各大超商・超市（通常比機場划算）',note:'北海道限定麥芽啤酒，逛完回飯店冰箱必備；超市買整組通常最划算。',photo:'./assets/photos/specialties/sapporoClassicBeer.jpg',source:'https://www.sapporobeer.jp/classic/'},
 {id:'dr-jingu-ume',name:'神宮の梅（北海道神宮梅酒）',en:'JINGU NO UME / UMESHU',type:'梅酒',brewery:'札幌酒精工業（北海道神宮限定）',channels:['jingu'],carry:'託運防撞',hot:'Threads 2 人推薦（6 讚）',todayDays:['1A'],buyAt:'北海道神宮境內授與所（360ml 約 ¥1,000）',note:'6/12（六）上午參拜北海道神宮時順買；神門右側授與所限定瓶身設計極具紀念價值。',photo:'./assets/photos/specialties/神宮の梅.webp',source:'https://www.sapporo-shusei.jp/'},
 {id:'dr-kokushi',name:'國士無雙',en:'KOKUSHI MUSO',type:'日本酒（清酒）',brewery:'高砂酒造（旭川）',channels:['grocery','liquor'],carry:'託運防撞',hot:'Threads 2 人推薦',todayDays:[],buyAt:'大型超市・百貨酒專（機場亦可補貨）',note:'建議挑「北海道限定」款，超市／酒專常比機場划算。備註：網友提及更喜歡同酒造的「一夜雫」，但該款已停產。',photo:'./assets/photos/specialties/kokushiMusoHokkaido.jpg',source:'https://takasagoshuzo.com/'},
 {id:'dr-michizakura',name:'三千櫻',en:'MICHIZAKURA',type:'日本酒（清酒）',brewery:'三千櫻酒造（東川町）',channels:['liquor'],carry:'託運防撞',hot:'Threads 1 人推薦（9 讚同則）',todayDays:[],buyAt:'札幌百貨地下酒專／地酒專賣店',note:'由岐阜遷至北海道東川町的話題酒造，與上川大雪、男山並列推薦。',photo:'./assets/photos/specialties/michizakuraSake.jpg',source:'https://michizakura.jp/'},
 {id:'dr-otokoyama',name:'男山',en:'OTOKOYAMA',type:'日本酒（清酒）',brewery:'男山酒造（旭川）',channels:['grocery','liquor'],carry:'託運防撞',hot:'Threads 1 人推薦（9 讚同則）',todayDays:[],buyAt:'大型超市・百貨酒專',note:'旭川代表性名酒，淡麗辛口經典款，超市與酒專都容易入手。',photo:'./assets/photos/specialties/otokoyamaSake.jpg',source:'https://www.otokoyama.com/'},
 {id:'dr-goryo',name:'五稜',en:'GORYO',type:'日本酒（清酒）',brewery:'五稜乃藏（函館）',channels:['liquor'],carry:'託運防撞',hot:'Threads 1 人推薦',todayDays:[],buyAt:'百貨酒專／地酒專賣店',note:'上川大雪酒造於函館設立的姐妹藏「五稜乃藏」代表銘柄。',photo:'./assets/photos/specialties/goryoSake.jpg',source:'https://kamikawa-taisetsu.co.jp/'},
 {id:'dr-kunimare',name:'北海鬼殺し・國稀',en:'HOKKAI ONIGOROSHI / KUNIMARE',type:'日本酒（清酒・超辛口）',brewery:'國稀酒造（增毛町）',channels:['grocery','liquor'],carry:'託運防撞',hot:'Threads 1 人推薦（原文「北海鬼國稀」）',todayDays:[],buyAt:'Seicomart・大型超市・百貨酒專',note:'日本最北酒造「國稀酒造」經典超辛口酒款，口感俐落清爽。',photo:'./assets/photos/specialties/kunimareOnigoroshi.jpg',source:'https://www.kunimare.co.jp/'},
 {id:'dr-tokachi',name:'十勝',en:'TOKACHI / HEKIUN-GURA',type:'日本酒（清酒）',brewery:'上川大雪酒造 碧雲蔵（帶廣）',channels:['liquor'],carry:'託運防撞',hot:'Threads 1 人推薦（原文「十勝大雪」）',todayDays:[],buyAt:'百貨酒專／地酒專賣店',note:'上川大雪酒造於帶廣畜產大學內設立的碧雲蔵所釀，使用札內川水系與十勝產酒米。',photo:'./assets/photos/specialties/tokachiKamikawa.webp',source:'https://kamikawa-taisetsu.co.jp/'},
 {id:'dr-tokachimuhai',name:'十勝無敗',en:'TOKACHI MUHAI',type:'本格麥燒酎',brewery:'さほろ酒造（佐幌酒造・新得町）',channels:['grocery','liquor'],carry:'託運防撞',hot:'Threads 1 人推薦',todayDays:[],buyAt:'大型超市・百貨酒專・地酒專賣店',note:'大雪山系伏流水釀造的大麥燒酎，香氣清爽，「無敗」寓意吉祥適合送禮。',photo:'./assets/photos/specialties/tokachiMuhaiShochu.jpg',source:'https://www.sake-nishizawa.com/'}
];
const drinkGrid=document.getElementById('dd-drinks');
const drinkFilters=document.getElementById('dd-drink-filters');
const drinkCount=document.getElementById('dd-count-drinks');
const drinkMore=document.getElementById('dd-more-drinks');
let activeDrinkChannel='all';
let drinksExpanded=false;
let lastDrinkCtx=null;
function drinkMatchesDay(d,ctx){
 if(!ctx||!Array.isArray(d.todayDays))return false;
 const planKey=String(ctx.day)+(ctx.plan||'A');
 return d.todayDays.includes(planKey)||d.todayDays.includes(String(ctx.day));
}
function drinkCard(d,ctx){
 const isToday=drinkMatchesDay(d,ctx);
 const media=d.photo
  ?'<figure class="dd-photo dd-drink-media"><img src="'+safe(d.photo)+'" alt="'+safe(d.name)+'" loading="lazy" decoding="async"></figure>'
  :'<figure class="dd-photo dd-drink-media"><div class="dd-photo-placeholder dd-drink-placeholder"><span>'+safe(d.type)+'</span><small>'+safe(d.brewery)+'</small></div></figure>';
 const todayTag=isToday?'<span class="dd-drink-today">今天順買</span>':'';
 const channelText=d.channels.map(c=>DRINK_CHANNEL_LABEL[c]||c).join('・');
 const sourceLink=d.source?'<a href="'+safe(d.source)+'" target="_blank" rel="noopener noreferrer">官方資料 ↗</a>':'';
 const mapLink='<a href="https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(d.name+' '+d.brewery+' 北海道')+'" target="_blank" rel="noopener noreferrer">查購買點 ↗</a>';
 return '<article class="dd-pick dd-drink-card'+(isToday?' is-today':'')+'" role="listitem" data-dd-card="'+safe(d.id)+'">'+
  media+
  '<div class="dd-pick-kicker">'+safe(d.type)+' · '+safe(d.brewery)+todayTag+'</div>'+
  '<h5>'+safe(d.name)+'</h5>'+
  '<div class="dd-pick-en">'+safe(d.en)+'</div>'+
  '<p class="dd-pick-feature">'+safe(d.hot)+'</p>'+
  '<div class="dd-drink-buyrow"><span class="dd-drink-buy-label">購買</span><span class="dd-drink-buy-val">'+safe(d.buyAt)+'</span></div>'+
  '<p class="dd-drink-submeta">'+safe(channelText)+' · '+safe(d.carry)+'</p>'+
  '<p class="dd-pick-detail">'+safe(d.note)+'</p>'+
  '<div class="dd-pick-foot">'+mapLink+sourceLink+'</div></article>';
}
function drinkVisibleForAll(d,ctx){
 if(!ctx)return true;
 const planKey=String(ctx.day)+(ctx.plan||'A');
 // 神宮限定僅於前往北海道神宮當天（Day 1A）預設顯示
 if(d.channels.length===1&&d.channels[0]==='jingu'){
  return Array.isArray(d.todayDays)&&(d.todayDays.includes(planKey)||d.todayDays.includes(String(ctx.day)));
 }
 return true;
}
function renderDrinks(ctx){
 lastDrinkCtx=ctx||lastDrinkCtx;
 if(!drinkGrid||!drinkFilters)return;
 drinkFilters.innerHTML=DRINK_CHANNELS.map(c=>{
  const active=c.id===activeDrinkChannel;
  return '<button type="button" class="dd-shop-tag'+(active?' active':'')+'" data-drink-channel="'+safe(c.id)+'" aria-pressed="'+active+'">'+safe(c.label)+'</button>';
 }).join('');
 const filtered=DRINKS.filter(d=>activeDrinkChannel==='all'?drinkVisibleForAll(d,lastDrinkCtx):d.channels.includes(activeDrinkChannel));
 const sorted=[...filtered].sort((a,b)=>(drinkMatchesDay(b,lastDrinkCtx)?1:0)-(drinkMatchesDay(a,lastDrinkCtx)?1:0));
 const showAll=drinksExpanded||activeDrinkChannel!=='all';
 const visible=showAll?sorted:sorted.slice(0,DRINKS_FEATURED);
 drinkGrid.innerHTML=visible.map(d=>drinkCard(d,lastDrinkCtx)).join('')||'<p class="dd-empty">此管道暫無酒品。</p>';
 if(drinkCount)drinkCount.textContent=' · '+filtered.length+' 款';
 if(drinkMore){
  const hasMore=activeDrinkChannel==='all'&&filtered.length>DRINKS_FEATURED;
  drinkMore.hidden=!hasMore;
  drinkMore.setAttribute('aria-expanded',String(drinksExpanded));
  drinkMore.textContent=drinksExpanded?'收合酒品清單':'探索更多酒品（+'+(filtered.length-DRINKS_FEATURED)+'）';
 }
}
if(drinkFilters){
 drinkFilters.addEventListener('click',e=>{
  const btn=e.target.closest('[data-drink-channel]');
  if(!btn)return;
  activeDrinkChannel=btn.dataset.drinkChannel||'all';
  renderDrinks();
 });
}
if(drinkMore){
 drinkMore.addEventListener('click',()=>{
  drinksExpanded=!drinksExpanded;
  renderDrinks();
  if(!drinksExpanded){
   const anchor=document.getElementById('dd-drinks-collection');
   if(anchor)anchor.scrollIntoView({behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth',block:'start'});
  }
 });
}
const drinkShortcutBtn=document.getElementById('dd-drinks-shortcut-btn');
if(drinkShortcutBtn){
 drinkShortcutBtn.addEventListener('click',()=>{
  const drinksTab=document.getElementById('dd-tab-drinks');
  if(drinksTab)drinksTab.click();
  activeDrinkChannel='grocery';
  drinksExpanded=true;
  renderDrinks();
  setTimeout(()=>{
   const target=document.getElementById('dd-drinks-collection');
   if(target)target.scrollIntoView({behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth',block:'start'});
  },60);
 });
}

function draw(){
 const ctx=dayContext(),entries=allFor(ctx);
 const meals=editorialMeals(entries.meals,ctx.day), gifts=entries.gifts;
 currentPlaces=[
  ...meals.map(p=>Object.assign({},p,{kind:'meal'})),
  ...gifts.flatMap(p=>(p.locations||[p]).map(place=>Object.assign({},place,{
   kind:'gift',cardId:p.id,
   name:p.locations?p.name+'｜'+place.buyAt:place.name
  })))
 ];
 let contextExtra='';
 if(ctx.day===0)contextExtra='｜首日午後抵達，早餐為隔日早晨候選；午餐僅供航班較早時備選。';
 if(ctx.day===6)contextExtra='｜郊外午餐受自駕路線與公休日限制；晚餐建議回札幌後安排。';
 dayContextLabel.textContent='DAY '+String(ctx.day+1).padStart(2,'0')+' · '+ctx.label+'｜'+ctx.detail+contextExtra;
 const numbers={};
 const mealOrder=MEAL_KEYS;
 const activeTabEl=document.querySelector('#dd-meal-tabs .dd-meal-tab.is-active');
 let activeMeal=activeTabEl?.dataset.mealTab||'breakfast';
 const mealBuckets={};
 for(const meal of mealOrder)mealBuckets[meal]=meals.filter(p=>p.meal===meal);
 const keepsEmptyTab=m=>(m==='sweets'||m==='latenight')&&ctx.day!==8;
 if(!mealBuckets[activeMeal]?.length&&!keepsEmptyTab(activeMeal)){
  activeMeal=mealOrder.find(m=>mealBuckets[m].length)||'breakfast';
  for(const tab of document.querySelectorAll('#dd-meal-tabs .dd-meal-tab')){
   const on=tab.dataset.mealTab===activeMeal;
   tab.classList.toggle('is-active',on);
   tab.setAttribute('aria-selected',String(on));
   tab.tabIndex=on?0:-1;
  }
 }
 for(const meal of mealOrder){
  const options=mealBuckets[meal],limit=FEATURED[meal];
  const box=document.getElementById('dd-group-'+meal);
  // Sweets and late night keep their tab on quiet nights and explain why the list is empty.
  const keepEmpty=keepsEmptyTab(meal);
  box.hidden=(options.length===0&&!keepEmpty)||meal!==activeMeal;
  const tabEl=document.getElementById('dd-meal-tab-'+meal);
  if(tabEl)tabEl.hidden=options.length===0&&!keepEmpty;
  mealGrids[meal].innerHTML=(expanded[meal]?options:options.slice(0,limit)).map(foodCard).join('')||
   (keepEmpty?'<p class="dd-empty">'+(meal==='latenight'?'附近無深夜店家；宵夜可改逛「超市・便利商店」。':'當日無順路甜點店。')+'</p>':'');
  mealCounts[meal].textContent=' · '+options.length+' 選';
  updateMore(mealMore[meal],meal,options.length,limit);
  numbers[meal]=options.length;
 }
 giftGrid.innerHTML=(expanded.gifts?gifts:gifts.slice(0,FEATURED.gifts)).map(giftCard).join('')||
 '<p class="dd-empty">當日無順路特產，可於最後一天採買。</p>';
 if(giftCount)giftCount.textContent=' · '+gifts.length+' 項';
 updateMore(giftMore,'gifts',gifts.length,FEATURED.gifts);
 if(typeof renderDrinks==='function')renderDrinks(ctx);
 counts.textContent='午餐 '+numbers.lunch+' 間備選 · 晚餐 '+numbers.dinner+' 間備選 · 點心 '+numbers.sweets+' · 宵夜 '+numbers.latenight+' · 地方特產 '+gifts.length+' 項（皆為候選）';
 if(localMap)refreshMap(ctx);
}

function popupHTML(name,zone,detail){
 return '<strong>'+safe(name)+'</strong><p>'+safe(detail||zone.name)+'<br>區域示意，非精準地址。</p>';
}
let mapLayer='all';
function selectMapLayer(layer){
 mapLayer=layer;
 for(const btn of mapPanel.querySelectorAll('[data-layer]')){
  btn.setAttribute('aria-pressed',String(btn.dataset.layer===layer));
  if(btn.dataset.layer==='stay')btn.hidden=!STAY_PINS[indexToday()];
 }
}
mapPanel.querySelector('.map-filters').addEventListener('click',event=>{
 const button=event.target.closest('[data-layer]');
 if(!button)return;
 selectMapLayer(button.dataset.layer);
 if(customSpotMarker){customSpotMarker.remove();customSpotMarker=null;}
 pendingFocus=null;
 pendingCustomSpot=null;
 refreshMap(dayContext());
});
selectMapLayer('all');
function refreshMap(ctx){
 if(!localMap||!markerLayer)return;
 markerLayer.clearLayers();markers={};
 const bounds=[];
 const zoneIds=[...new Set(currentPlaces.map(x=>x.zone))].filter(z=>ZONES[z]);
 if(mapLayer==='all'||mapLayer==='places')for(const id of zoneIds){
  const z=ZONES[id],list=currentPlaces.filter(x=>x.zone===id);
  const marker=window.L.marker([z.lat,z.lng],{icon:window.L.divIcon({className:'dd-map-pin-wrap',html:'<span class="dd-map-pin">'+list.length+'</span>',iconSize:[32,32],iconAnchor:[16,16]})});
  marker.bindPopup('<strong>'+safe(z.name)+'一帶</strong><p>區域中心，非個別門牌。</p><ul>'+list.map(x=>'<li>'+safe(x.name)+'</li>').join('')+'</ul>');
  markerLayer.addLayer(marker);markers[id]=marker;bounds.push([z.lat,z.lng]);
 }
 if(mapLayer==='all'||mapLayer==='landmarks')for(const [name,lat,lng] of dayLandmarks(ctx)){
  const m=window.L.marker([lat,lng],{icon:window.L.divIcon({className:'dd-map-landmark-wrap',html:'<span class="dd-map-landmark">◆</span>',iconSize:[22,22],iconAnchor:[11,11]})});
  m.bindPopup('<strong>'+safe(name)+'</strong><p>景點方位示意（非導航）。</p>');
  markerLayer.addLayer(m);bounds.push([lat,lng]);
 }
 const stayPin=STAY_PINS[ctx.day];
 if(stayPin&&(mapLayer==='all'||mapLayer==='stay')){
  const [name,lat,lng]=stayPin;
  const h=window.L.marker([lat,lng],{title:'今晚住宿：'+name,icon:window.L.divIcon({className:'dd-map-hotel-wrap',html:'<span class="dd-map-hotel"><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M3 18V7M3 14h18v4M21 14v-2a3 3 0 0 0-3-3h-7v5M7 11.5a1.5 1.5 0 1 0 0-.01" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></span>',iconSize:[30,30],iconAnchor:[15,15]})});
  h.bindPopup('<strong>今晚住宿</strong><p>'+safe(name)+'</p>');
  markerLayer.addLayer(h);bounds.push([lat,lng]);
 }
 if(bounds.length>1)localMap.fitBounds(bounds,{padding:[24,24],maxZoom:12,animate:false});
 else if(bounds.length===1)localMap.setView(bounds[0],12,{animate:false});
 else localMap.setView([43.06,141.35],9,{animate:false});
 window.requestAnimationFrame(()=>localMap?.invalidateSize());
 if(pendingFocus){const match=currentPlaces.find(x=>x.id===pendingFocus.id&&x.kind===pendingFocus.kind);if(match)focusPlace(match,false);pendingFocus=null;}
}
function focusPlace(place,scroll){
 pendingCustomSpot=null;
 if(customSpotMarker){customSpotMarker.remove();customSpotMarker=null;}
 if(mapLayer!=='all'&&mapLayer!=='places'){selectMapLayer('all');refreshMap(dayContext());}
 const z=ZONES[place.zone];
 if(!z)return;
 dayRoot.querySelectorAll('[data-dd-card]').forEach(el=>el.classList.toggle('is-selected',el.dataset.ddCard===(place.cardId||place.id)));
 if(!localMap){
  pendingFocus={id:place.id,kind:place.kind};
  mapStatus.textContent='已選 '+place.name+'（'+z.name+'）'+(mapPanel.classList.contains('map-failed')?'，請連網後重試。':'，地圖載入中。');
 }else{
  localMap.invalidateSize();
  const latlng=[z.lat,z.lng];
  if(window.matchMedia('(prefers-reduced-motion: reduce)').matches)localMap.setView(latlng,13,{animate:false});
  else localMap.flyTo(latlng,13,{duration:.75});
  if(markers[place.zone]){
   markers[place.zone].setPopupContent(popupHTML(place.name,z,place.address||place.area));
   markers[place.zone].openPopup();
  }
  mapStatus.textContent='已定位 '+place.name+'（'+z.name+'），實際位置請核對店址。';
 }
 if(scroll)mapPanel.scrollIntoView({behavior:'smooth',block:'center'});
}
function loadLeaflet(){
 if(window.L)return Promise.resolve();
 if(!document.querySelector('link[data-fg-leaflet]')){
  const css=document.createElement('link');css.rel='stylesheet';css.dataset.fgLeaflet='yes';
  css.href='https://unpkg.com/leaflet@1.9.4/dist/leaflet.css';document.head.appendChild(css);
 }
 const candidates=['https://unpkg.com/leaflet@1.9.4/dist/leaflet.js','https://cdn.jsdelivr.net/npm/leaflet@1.9.4/dist/leaflet.js'];
 function attempt(i){
  if(i>=candidates.length)return Promise.reject(new Error('互動地圖程式載入失敗'));
  return new Promise((resolve,reject)=>{
   const s=document.createElement('script');s.src=candidates[i];s.async=true;
   s.onload=()=>window.L?resolve():(s.remove(),reject(new Error('Leaflet 尚未啟動')));
   s.onerror=()=>{s.remove();reject(new Error('Leaflet 下載失敗'));};
   document.head.appendChild(s);
  }).catch(()=>attempt(i+1));
 }
 return attempt(0);
}
async function initLocalMap(){
 try{
  await loadLeaflet();
  localMap=window.L.map('fg-local-map',{scrollWheelZoom:false,zoomControl:false,attributionControl:true}).setView([43.06,141.35],9);
  window.L.control.zoom({position:'bottomright'}).addTo(localMap);
  window.L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{attribution:'&copy; OpenStreetMap contributors',maxZoom:18}).addTo(localMap);
  markerLayer=window.L.layerGroup().addTo(localMap);
  window.L.control.scale({imperial:false}).addTo(localMap);
  mapStatus.textContent='點選地圖標記查看詳情，位置僅供參考。';
  refreshMap(dayContext());
  if(pendingCustomSpot){
   const spot=pendingCustomSpot;
   pendingCustomSpot=null;
   applyCustomSpot(spot,false);
  }
 }catch(error){
  console.warn('[SapporoDayDiscovery] 地圖載入失敗',error);
  mapPanel.classList.add('map-failed');
  mapStatus.textContent='底圖載入失敗，仍可查看當日行程與地址。';
  const retry=document.createElement('button');
  retry.type='button';retry.textContent='重新載入地圖';
  retry.onclick=()=>{mapPanel.classList.remove('map-failed');retry.remove();initLocalMap();};
  mapStatus.after(retry);
 }
}

// Broken third-party photos must not leave missing-image icons in the cards.
function photoErrorFallback(event){
 const image=event.target;
 if(!(image instanceof HTMLImageElement)||!image.closest('.dd-photo'))return;
 const figure=image.closest('.dd-photo');
 figure.classList.add('dd-photo-unavailable');
 // Do not claim a user image is displayed when the asset has not been uploaded.
 if(figure.classList.contains('dd-photo-user'))figure.querySelector('figcaption')?.remove();
 image.remove();
 let placeholder=figure.querySelector('.dd-photo-placeholder');
 if(!placeholder){
  placeholder=document.createElement('div');
  placeholder.className='dd-photo-placeholder';
  const label=document.createElement('span');
  label.textContent='HOKKAIDO / LOCAL TASTE';
  const message=document.createElement('small');
  message.textContent='照片載入失敗，請點來源查看';
  placeholder.append(label,message);
  figure.prepend(placeholder);
 }
}
dayRoot.addEventListener('error',photoErrorFallback,true);

dayRoot.addEventListener('click',event=>{
 const more=event.target.closest('[data-dd-expand]');
 if(more){
  const category=more.dataset.ddExpand;
  if(![...MEAL_KEYS,'gifts'].includes(category))return;
  expanded[category]=!expanded[category];draw();
  // Collapsing leaves the page far below the three featured cards; return to the meal tabs (or gifts heading).
  if(!expanded[category]){
   const anchor=document.getElementById(category==='gifts'?'dd-gifts-collection':'dd-meal-tabs');
   if(anchor)anchor.scrollIntoView({behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth',block:'start'});
  }
  return;
 }
 const button=event.target.closest('[data-dd-place]');
 if(!button)return;
 const place=currentPlaces.find(x=>x.id===button.dataset.ddPlace&&x.kind===button.dataset.ddKind);
 if(place)focusPlace(place,true);
});
let customSpotMarker=null,pendingCustomSpot=null,localMapStarting=false;
function applyCustomSpot(spot,scroll){
 pendingFocus=null;
 if(mapLayer!=='all'){selectMapLayer('all');refreshMap(dayContext());}
 if(!spot||!Number.isFinite(spot.lat)||!Number.isFinite(spot.lng))return;
 dayRoot.querySelectorAll('[data-dd-card]').forEach(el=>el.classList.remove('is-selected'));
 if(!localMap){
  pendingCustomSpot=spot;
  mapStatus.textContent='已選取 '+spot.name+(mapPanel.classList.contains('map-failed')?'｜請連網後重試。':'｜地圖載入中…');
  if(!localMapStarting){localMapStarting=true;initLocalMap();}
 }else{
  localMap.invalidateSize();
  if(customSpotMarker){customSpotMarker.remove();customSpotMarker=null;}
  const latlng=[spot.lat,spot.lng];
  customSpotMarker=window.L.marker(latlng,{icon:window.L.divIcon({className:'dd-map-shop-wrap',html:'<span class="dd-map-shop-pin">購</span>',iconSize:[30,30],iconAnchor:[15,15]})}).addTo(localMap);
  customSpotMarker.bindPopup('<strong>'+safe(spot.name)+'</strong><p>'+safe(spot.walk||'')+(spot.hours?' · '+safe(spot.hours):'')+'<br>'+safe(spot.desc||'')+'</p>');
  if(window.matchMedia('(prefers-reduced-motion: reduce)').matches)localMap.setView(latlng,15,{animate:false});
  else localMap.flyTo(latlng,15,{duration:.65});
  customSpotMarker.openPopup();
  mapStatus.textContent='已聚焦購物點：'+spot.name+(spot.walk?'（'+spot.walk+'）':'')+'。';
 }
 if(scroll&&mapPanel){
  mapPanel.scrollIntoView({behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth',block:'center'});
 }
}
window.hokkaidoFocusDayMap=function(spot){applyCustomSpot(spot,true);};
// The phone layout keeps the map folded; after it opens, resize and fit the day again.
window.hokkaidoRefreshDayMap=function(){
 if(!localMap)return;
 localMap.invalidateSize();
 refreshMap(dayContext());
};

// During the trip, open the meal tab that fits the time in Japan (e.g. 午餐 at 12:00),
// until the reader picks a meal tab themself. ?time=HH:MM overrides the clock for testing.
let mealPickedByReader=false;
document.getElementById('dd-meal-tabs')?.addEventListener('click',event=>{
 if(event.isTrusted&&event.target.closest('[role="tab"]'))mealPickedByReader=true;
});
function mealForNow(){
 const override=new URLSearchParams(location.search).get('time');
 let minutes;
 if(/^\d{1,2}:\d{2}$/.test(override||'')){
  const [h,m]=override.split(':').map(Number);
  minutes=h*60+m;
 }else{
  const tokyo=new Date(Date.now()+9*3600000);
  minutes=tokyo.getUTCHours()*60+tokyo.getUTCMinutes();
 }
 if(minutes<5*60)return 'latenight';
 if(minutes<10*60+30)return 'breakfast';
 if(minutes<14*60+30)return 'lunch';
 if(minutes<17*60)return 'sweets';
 if(minutes<21*60)return 'dinner';
 return 'latenight';
}
document.getElementById('day-discover')?.addEventListener('click',event=>{
 const more=event.target.closest('.meal-more');
 if(!more)return;
 const open=more.getAttribute('aria-expanded')!=='true';
 more.setAttribute('aria-expanded',String(open));
 more.textContent=open?'收合資訊':'更多資訊';
 more.setAttribute('aria-label',more.textContent+'：'+more.closest('.meal-card').querySelector('h5').textContent);
});
// The arrival day starts in the afternoon. Keep the live clock during the trip.
function defaultMeal(){
 if(indexToday()===0&&typeof tripDayIndex==='function'&&tripDayIndex()!==0)return 'dinner';
 if(mealPickedByReader||typeof tripDayIndex!=='function')return 'breakfast';
 if(tripDayIndex()<0||tripDayIndex()!==indexToday())return 'breakfast';
 return mealForNow();
}
// ui-polish.js resets the meal tabs after each day change; it asks here which one to open.
window.hokkaidoDefaultMeal=function(){
 const meal=defaultMeal();
 const tab=document.getElementById('dd-meal-tab-'+meal);
 if(tab&&!tab.hidden)return meal;
 const first=document.querySelector('#dd-meal-tabs .dd-meal-tab:not([hidden])');
 return first?first.dataset.mealTab:'breakfast';
};
function presetMealForToday(){
 const meal=defaultMeal();
 if(meal==='breakfast')return;
 for(const tab of document.querySelectorAll('#dd-meal-tabs .dd-meal-tab')){
  const on=tab.dataset.mealTab===meal;
  tab.classList.toggle('is-active',on);
  tab.setAttribute('aria-selected',String(on));
  tab.tabIndex=on?0:-1;
 }
}

window.addEventListener('hokkaido:daychange',()=>{
 selectMapLayer('all');
 presetMealForToday();
 expanded={breakfast:false,lunch:false,dinner:false,sweets:false,latenight:false,gifts:false};
 pendingFocus=null;
 pendingCustomSpot=null;
 if(customSpotMarker){customSpotMarker.remove();customSpotMarker=null;}
 draw();
});
presetMealForToday();
draw();

// Lazy: only load Leaflet when the day map scrolls near the viewport, so the
// main MapLibre map does not compete with it on initial page load.
(function lazyLocalMap(){
 const panel=document.getElementById('fg-local-map');
 if(!panel){localMapStarting=true;initLocalMap();return;}
 if(!('IntersectionObserver' in window)){localMapStarting=true;initLocalMap();return;}
 const observer=new IntersectionObserver(entries=>{
  if(localMapStarting)return;
  if(entries.some(e=>e.isIntersecting)){localMapStarting=true;observer.disconnect();initLocalMap();}
 },{rootMargin:'400px 0px'});
 observer.observe(panel);
 // Fallback: focusPlace before map loads already queues pendingFocus; also load
 // on first card interaction so clicking a place never waits for scroll.
 dayRoot.addEventListener('click',()=>{if(!localMapStarting){localMapStarting=true;observer.disconnect();initLocalMap();}},{once:true});
})();
function stepRotatingPhoto(fig){
 const imgs=fig.querySelectorAll('img');
 if(imgs.length<2)return;
 let idx=[...imgs].findIndex(img=>!img.hidden);
 if(idx<0)idx=0;
 imgs[idx].hidden=true;
 const next=(idx+1)%imgs.length;
 imgs[next].hidden=false;
 const badge=fig.querySelector('.dd-photo-cycle');
 if(badge)badge.textContent=(next+1)+'/'+imgs.length;
}
dayRoot.addEventListener('click',e=>{
 const fig=e.target.closest?.('figure[data-photo-rotate="true"]');
 if(fig)stepRotatingPhoto(fig);
});
const motionPref=window.matchMedia('(prefers-reduced-motion: reduce)');
if(!motionPref.matches){
 setInterval(()=>{
  if(document.hidden||motionPref.matches)return;
  dayRoot.querySelectorAll('figure[data-photo-rotate="true"]').forEach(fig=>{
   if(!fig.matches(':hover'))stepRotatingPhoto(fig);
  });
 },4000);
}

})();
