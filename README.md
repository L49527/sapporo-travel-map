# 札幌・北海道 2027 旅行地圖

這個網站用於規劃 **2027/6/11–6/19 北海道九天八夜（3 位成人）**，採「**山湖海環狀路線（5 天自駕約 730 km）**」，已訂星宇桃園⇄新千歲來回（JX850／JX851）與 8 晚住宿（**THE GATE HOTEL 札幌 by HULIC** 前後 4 晚、**富良野 HITOHANA** 2 晚、**洞爺湖萬世閣** 1 晚、**OMO5 小樽** 1 晚），整合每日行程、地圖、餐廳／名產、天氣穿搭、預算與日本免稅新制。

[開啟札幌・北海道旅行地圖](https://l49527.github.io/sapporo-travel-map/)

## 開始規劃

1. 在「九日旅行時間軸」點選日期（桌機使用左側日期列、手機點左下角或右上角的日期按鈕開啟清單），查看時間表、住宿、距離、天氣穿搭、公休提示與特產。
2. 在「當日路線總覽地圖」與「北海道旅程地圖」查看路線、景點、餐廳、購物點與住宿位置。
3. 在「旅費預算試算」核對機票、8 晚房價與交通費（不含餐飲、景點與預備費），於「行前準備清單」勾選完成的待辦。
4. 按「分享這一天」，產生的連結包含目前日期與回程航班設定。

## 網站功能

| 功能 | 內容 |
| --- | --- |
| 每日行程 | 時間表、交通提醒、順路備選；支援複製當日、分享連結、匯出 JSON、列印當日或全九天。Day 9 固定顯示星宇 JX851（16:25）倒推抵機場與退稅查驗時刻。 |
| 互動地圖 | 北海道旅程路線與當日景點；當日地圖可切換「當日路線」與「札幌百貨步行圖」，並可只看景點、美食與特產或住宿。餐廳或伴手禮卡可一鍵定位建議區域。 |
| 天氣與穿搭 | 依日期與目的地顯示預報與穿搭裝備；無預報時顯示六月參考。近期 7 天預設收合。 |
| 餐廳與伴手禮 | 依日期查詢餐廳、購買地點與營業時間，附 Google Maps 連結與照片。 |
| 已訂住宿 | 8 晚實付住宿資訊（THE GATE HOTEL 札幌前後 4 晚、富良野 HITOHANA 2 晚、洞爺湖萬世閣 1 晚、OMO5 小樽 1 晚），含房型、入住退房時間與照片。 |
| 旅費預算 | 固定 3 位成人、全程 1 間三人房，依機票、8 晚實付房價、大眾運輸與租車試算新台幣總額與每人平均。不含餐飲、景點體驗與預備費。 |
| 行前準備 | 依主題與建議時間列出待辦，可勾選並顯示完成百分比與出發倒數，並附日本免稅新制與官方連結。 |

營業時間、班次、房價與空房以業者公告為準，出發或預訂前請透過來源連結確認。

「資料最後查核日期」分項標示：餐廳分店連結 `2026/11/04`、退稅制度 `2026/12/26`、天氣與六月穿搭來源 `2026/11/25`（預報擷取時間另顯示）。其餘未完整紀錄者明確標示，不以發布日期替代。

## 儲存與離線使用

- 預算、回程航班與清單進度儲存在目前瀏覽器。
- 首次需連線開啟；頁尾顯示離線就緒狀態，完成後可離線查行程與已快取照片。
- 天氣預報需連網更新（保留 24 小時內快取，逾期改顯示六月參考）。
- 線上地圖、外部照片與外部連結需連網。

## 本機預覽與維護

在專案目錄啟動本機伺服器：

```bash
python3 -m http.server 8000
```

[開啟本機預覽](http://localhost:8000/)

部署至 GitHub Pages 時，於 **Settings → Pages** 選擇 `main` 與 `/ (root)`，保留 `.nojekyll` 與相對路徑。

維護時執行 `npm test`；新增本機圖片時同步更新 `sw.js` 快取清單。

改動版面或互動時，另外手動執行瀏覽器測試。`npm test` 與 GitHub Actions 都不包含這項測試，需先備妥 Playwright 與 Chromium（`NODE_PATH` 要能找到 `playwright`）：

```bash
node tests/guide.browser.cjs
```

可用 `CHROMIUM_PATH` 指定瀏覽器執行檔，用 `GUIDE_SCREENSHOTS` 指定截圖資料夾。

查核日期依據：餐廳分店連結查核紀錄（`docs/archive/TABELOG_AUDIT_20261104.md`，見 Git 提交 `50ce819`）與 [退稅制度核對紀錄](docs/TAX_REFUND_DESIGN_20261105.md)。實際核對來源並留下日期紀錄後，才更新 `index.html` 的 `dataReview`。

- [設計系統規範](DESIGN.md)
- [天氣 API、穿搭規則與維護](docs/WEATHER.md)
- [網站結構](ARCHITECTURE.md)
- [照片來源與授權](PHOTO_SOURCES.md)
- 歷史維護紀錄：`docs/archive/` 已移除，需要時從 Git 提交 `50ce819` 取回

## 修改紀錄

### 2026-12-27（五）｜預算只計機票、住宿與交通，並改為先看總額
- **計算範圍（`js/app.js`、`index.html`）**：移除每日餐飲、景點與溫泉體驗、其他預備費三個欄位。預設值由每人 NT$71,738／三人 NT$215,215 改為每人 NT$59,838／三人 NT$179,515，差額是移除的項目，不是降價。
- **舊資料**：儲存鍵維持 `sapporo2027_budget_v7`。使用者以前填過的餐飲、景點與預備費金額仍保留在瀏覽器，但不計入總額。
- **版面（`index.html`、`js/guide.js`、`css/guide.css`）**：直接顯示「每人平均」與「三人總額」；「費用明細」與「修改金額」預設收合；匯出 JSON 與兩種列印收進「匯出與列印」選單。
- **列印（`js/ui-polish.js`）**：總額不再逐格跳動，避免列印時印到動畫中的數字。

### 2026-12-27（四）｜行前清單可勾選並記住進度
- **勾選（`js/checklist.js`）**：每項待辦可勾選，存於 `sapporo2027_prep_done_v1`，重新整理後保留。
- **倒數與進度（`index.html`、`css/guide.css`）**：原本的提醒卡改為一列「距出發 N 天」與「已完成 N%」，下方附進度條；旅程中與結束後改顯示對應文字。
- **內容整併（`js/checklist.js`）**：獨立的行前說明移入對應的清單分類；戶外安全提醒固定放在清單上方。預設只展開第一類。

### 2026-12-27（三）｜手機總覽改版，整合每日購物、地圖與支付
- **手機總覽（`js/mobile-nav.js`、`css/layout-ux.css`）**：封面下方直接列出來回航班與五段住宿，點選可跳到當天行程或住宿；天氣與穿搭收進「展開航班、天氣與穿搭詳情」。桌機維持原本的航班與住宿卡。
- **日期切換（`js/mobile-nav.js`）**：手機頂部新增日期按鈕，與左下角日期按鈕共用九天清單；換日後留在目前的時程、地圖、美食或購物區。
- **購物（`index.html`、`js/ui-polish.js`）**：「札幌市區百貨購物選擇」平時隱藏，從購物分頁的「札幌逛街動線」開啟，並可返回當日購物；店家可屬於多個分類；樓層與店家資訊預設收合。舊網址錨點（如 `#sapporo-shopping`、`#food-guide`）仍可使用。
- **地圖（`js/food-guide.js`、`js/ui-polish.js`）**：當日地圖與札幌百貨步行圖共用同一區塊，可切換；新增全部、景點、美食與特產、住宿篩選；底圖載入失敗時可按鈕重試。
- **餐廳（`js/food-guide.js`）**：手機餐廳卡新增「更多資訊」；Day 1 下午才抵達，預設開啟晚餐（旅程當天仍依時間選餐別）。
- **當日資訊（`js/app.js`、`js/guide.js`）**：住宿卡直接顯示入住與退房時間，房型、早餐與房價預設收合；天氣移到當日地圖上方；三段交通與自駕里程預設收合。
- **支付與退稅（新增 `js/guide.js`、`css/guide.css`）**：信用卡優惠先顯示名稱與回饋，細節預設收合；優惠券夾移到支付分頁上方，選單也可開啟；退稅圖解與新千歲購物攻略收進清單下方，相關連結會自動展開。
- **列印（`js/guide.js`）**：用瀏覽器列印時自動展開 `guide.js` 收合的內容、店家資訊與住宿詳情，列印後還原。
- **測試**：新增 `tests/guide.browser.cjs`，檢查 D1–D9 四個分頁、支付、清單、預算、匯出、兩種列印、離線重載與 320–1440 px 六種寬度。

### 2026-12-27（二）｜更新失效連結、優惠券效期、退稅說法與美瑛午餐
- **失效連結**：JR 北海道時刻表與運行狀態、札幌地鐵時刻表、HEP、台新 Richart 卡與雙幣卡、Stellar Place、COCONO、APIA、Sapporo Factory、新千歲免稅店、六花亭、富良野 Wine House、まるさん亭、PRATIVO 全部改為可開啟的頁面。
- **營業時間**：依官網把 Stellar Place 與 APIA 購物改為 10:00–20:00；PRATIVO 午餐改為 11:30 開始；富良野 Wine House 改為 11:00–20:00。
- **優惠券夾（`js/coupons.js`）**：每張券新增 `expires`，卡片顯示效期。BicCamera（4/30）、松本清（3/31）、Cocokara Fine（3/31）、杉藥局（2/28）在旅程前到期，標示「出發前要換新券」。尚都樂客官方頁沒有寫效期。按鈕改為「須連網」，不再寫「含離線條碼」。
- **退稅說法**：依觀光廳 Q&A 問 11 統一。食品、藥品、化妝品在日本用掉一部分就不能退稅；衣物、電器可先使用，但必須帶出境。
- **Day 4 美瑛午餐**：新增 Phlox Hall、Lunch＆Cafe風、千代田牧場餐廳與だいまる，並新增「四季彩之丘」「千代田牧場」兩個地圖區域。
- **測試**：新增 `tests/content-links-coupons-biei-20261227.test.cjs`。

### 2026-12-27（一）｜修正 Day 5／Day 9 時間表、機票價格、預算舊價與地圖圖釘
- **機票（`index.html`）**：每人來回機票由 TWD 24,801 更正為 TWD 24,016，說明文字改為「每人」。
- **Day 9（`js/app.js`）**：退房改為「11:00 前」並直接帶走行李，不再出現「11:45 取行李」晚於 11:10–11:25 搭車的矛盾。
- **Day 5（`js/app.js`）**：南下時段改為 09:00–13:00（純行車約 3 小時 30 分＋休息）；登別地獄谷備選移到洞爺湖午餐之前，並寫明選這站就改在登別吃午餐。
- **預算（`js/app.js`）**：儲存鍵升為 `sapporo2027_budget_v7`，只存使用者改過的欄位；由 v6 轉換時移除舊預設機票價 25,905 與 24,801，保留自行輸入的金額。
- **地圖圖釘（`js/map.js`、`js/food-guide.js`、`js/ui-polish.js`）**：依 OpenStreetMap 修正二世谷高橋牧場（原偏約 3–4 km）與登別地獄谷（原偏約 1.6 km）座標。
- **測試與快取**：新增 `tests/schedule-budget-pins-20261227.test.cjs`，執行 `npm run bump` 更新版本戳與 `sw.js` 快取。

### 2026-12-26（十六）｜套用 Stitch 定案混搭版（Option A 主體＋C 手機直向軸線＋B JR 方框／地鐵圓環）
- **Option A 主體精修（`css/ui-polish.css`、`index.html`）**：中間「`D3–D7 核心 5 天自駕`」卡片改為深森林綠滿底（`--br-forest`），呼應上方去程航班卡；札幌地下連通示意圖升級為雙材質軸線（`Chi-Ka-Ho` 深森林綠實線＋`Pole Town` 赤陶紅虛線＋`飯店` 實心標籤）。
- **Option B 指標細節（`css/ui-polish.css`）**：`station-badge.is-jr` 改為日系 JR 圓角方框（`border-radius: 6px`），地鐵 `is-tozai`／`is-namboku` 維持圓環。
- **Option C 手機直向軸線（`index.html`、`css/ui-polish.css`）**：新增 `.underground-vertical` 直向地下步行空間軸線（`≤767px` 自動切換顯示並隱藏橫向 SVG），保留 `data-ug-focus` 點擊高亮連動。
- **測試與快取**：更新 `tests/ui-polish-20261211.test.cjs` 並執行 `npm run bump -- css/ui-polish.css` 同步更新版本戳與 `sw.js` 快取。

### 2026-12-26（十五）｜升級交通區塊為日本車站圓章指標、地下連通 SVG 圖、三分頁抽屜與時間軸出口導航列
- **`#routes` 交通卡片升級 1–4（`index.html`、`css/ui-polish.css`、`js/app.js`）**：
  - 新增 `D1–D2`｜`D3–D7 核心 5 天自駕`｜`D8–D9` 九日比例刻度條，點擊可直接切換並捲動至該段首日。
  - 展開底欄重構為三分頁抽屜（`出口速查`｜`班距與時刻`｜`自駕與官方連結`），支援鍵盤左右鍵切換，列印模式自動展開全三分頁。
  - `出口速查` 新增札幌地下連通極簡 SVG 動線圖（JR 札幌站 ⇄ THE GATE HOTEL B1 ⇄ 大通站 ⇄ 薄野站），點擊／鍵盤操作節點可高亮對應出口卡片；6 張出口卡導入 `01`、`AP15`、`T06`、`T07`、`N07`、`N08` 車站編號圓章與細框出口牌。
- **每日時間軸升級 5（`js/app.js`、`css/ui-polish.css`）**：維持 `day.stops` 三欄資料結構不變，於 `renderDays()` 新增 `TIMELINE_EXITS`／`timelineExit()`，為 Day 1、2、8、9 交通步驟自動渲染結構化 `.time-exit-row`（含車站圓章、出口牌、電梯／手扶梯／樓梯註記與一鍵 Google Maps「出口導航 ↗」按鈕）。
- **配色與驗證**：全數僅使用 `DESIGN.md` 語意變數（`--br-*`／`--c-*`），於 `tests/ui-polish-20261211.test.cjs` 補齊結構化斷言，執行 `npm run bump -- css/ui-polish.css js/app.js` 同步更新版本戳與 `sw.js` 快取。

### 2026-12-26（十四）｜補齊大眾運輸時刻表連結、常態班距與各站出口速查
- **`#routes` 交通卡片展開底欄（`index.html`、`css/ui-polish.css`）**：標題更新為「時刻表・出口速查・官方查詢」，新增「大眾運輸班距與時刻重點」（JR 快速 Airport 白天約每 10 分鐘 1 班、札幌市營地鐵約每 4–7 分鐘 1 班）及 6 項「常用車站出口速查」（JR 札幌站西改札→Chi-Ka-Ho、新千歲機場國內線 B1、円山公園站 3 號／1 號、西18丁目站 1 號、大通站 34 號、薄野站 5 號／3 號）；桌機 2 欄、手機 `≤767px` 單欄，沿用 DESIGN.md 語意色票。
- **官方直達連結與每日時間軸（`js/app.js`）**：`updateTransitLinks()` 補齊 JR 北海道時刻表查詢、即時運行狀態與札幌市營地鐵官方時刻表連結；同步在 Day 1（6/11）、Day 2（6/12）、Day 8（6/18）、Day 9（6/19）時間軸就地標註班距、改札口與出口編號。
- **測試與快取**：於 `tests/ui-polish-20261211.test.cjs` 新增出口速查格線、官方時刻表連結與關鍵出口編號驗證；執行 `npm run bump -- css/ui-polish.css js/app.js` 更新版本戳與 `sw.js` 快取。

### 2026-12-26（十三）｜重構「交通與移動節奏」區塊為三階段編輯誌卡片與整合式查詢底欄
- **替換舊版文字牆（`index.html`、`css/ui-polish.css`、`js/app.js`）**：移除 `#routes` 底部過時的 `.selector-bar` 大字純文字段與懸空外部的查詢膠囊，改為單一整合式 `.mobility-card` 編輯誌卡片（頂部標題＋自駕核心數據摘要 `5 天 · 約 730 km · 純行車約 13.5h`、中段三階段「`6/11–6/12` 札幌大眾運輸 → `6/13–6/17` 核心 5 天自駕環線 → `6/18–6/19` 札幌大眾運輸」格線、底端收合式 `里程估算・官方查詢` 整列底欄）。
- **響應式與保護**：`≥860px` 桌機採 `1fr / 1.85fr / 1fr` 比例呈現 2-5-2 天移動節奏，`≤859px` 自動堆疊單欄，`≤580px` 精簡底欄副提示並維持 `48px` 觸控高度；同步於 `js/app.js` 加上 `#modeExplainer`／`#planNotice` 空值保護，支援 `prefers-reduced-motion` 與列印展開。
- **測試與快取**：於 `tests/ui-polish-20261211.test.cjs` 新增 `.mobility-card` 三階段與移除 `.selector-bar` 驗證，執行 `npm run bump -- css/ui-polish.css js/app.js` 同步更新版本戳與 `sw.js` 快取。

### 2026-12-26（十二）｜精簡重複住宿條與手機橫向日期列，統一單一主導覽與三段式斷點
- **移除重複上欄 `#stays` 與殘留呼叫（`index.html`、`js/app.js`、`css/ui-polish.css`）**：刪除 `#days` 上方重複的「八晚住宿一覽」（`#stays` / `#stayTimeline`）、`renderStayStrip()`、`renderPlanInsights()` 與廢棄的 `.stay-strip*`／`.stay-pill*` 樣式；主選單「住宿」錨點改指 `#dayStayCard`，並在第一區 `.trip-line` 五張住宿卡補上靜態飯店簡稱（`.trip-hotel`）。
- **統一 `#days` 三段響應式斷點架構（`css/ui-polish.css`、`css/layout-ux.css`、`js/mobile-nav.js`、`js/ui-polish.js`）**：對齊 `≥860px` 桌面雙欄（左欄直排 sticky `#dayNav`）、`768–859px` 平板單欄橫滑 `#dayNav`（修正原本 `841–1023px` 單欄直排 sticky 遮擋內容的斷點錯位）、`≤767px` 手機隱藏 `#dayNav` 並統一由左下角常駐 `D1–D9` 按鈕切換日期（`#daySheet` 清單每列補上 `.day-sheet-stay` 住宿地標籤）。
- **測試與快取**：更新 `tests/ui-polish-20261211.test.cjs`、`tests/hotel-exterior-photos.test.cjs`，並於 `tests/mobile-nav-20261214.test.cjs` 新增完整 `app.js` `DOMContentLoaded` → `init()` 端到端回歸測試；執行 `bump-version.cjs` 同步更新 `index.html` 與 `sw.js` 版本戳（`20261226t2231`）。

### 2026-12-26（十一）｜定案後清理 19 項規劃期遺留項目與過時文案
- **保留不動**：B3（`plan`/`car` 與 `1A`–`6A` 結構）、C1（洞爺湖乃之風備選住宿與 3 張 `.webp`）、E1（Day 4–6 順路備選與登別／余市照片）、E2（Day 8 順路百貨與沿線 Alpen／10 家市區優惠券）、E3（2027 Q2 待公告支付檔期、ORIX 優惠與神威岬強風提醒）。
- **修正舊 7 日日期、時間與跟團殘留文案（A1–A9）**：
  - `manifest.webmanifest`：描述改為北海道九天八夜（移除七日與交通切換）。
  - `index.html`：酒品說明 `Day 1A` → `Day 2（6/12）`；行前時間建議移除「觀光巴士」並改為確認已訂機票／住宿憑證。
  - `js/food-guide.js`：依 9 日定案更新 `MEALS` `day` 欄位；`bo1` 出發時間 `08:30` → `08:00`；`BREAKFAST_ROSTER` 調整 `'2'`/`'5'`（新增洞爺湖順路 `bt4` 筒倉展望台輕食）並移除廢鍵 `'6C'`；修正 `EXTRA_MEALS` 舊日期並移除巴士團／參團字眼及廢碼。
  - `js/dining-catalog.js`：清除 7 間餐廳（`furanoYuiga`/`Kodamaya`/`Natural`/`Fukuzushi`、`shakotanNakamuraya`/`Fuji`、`otaruWaraku`）的巴士團／參團／回札幌 JR 敘述。
- **移除多餘切換器（B1–B2）**：
  - `index.html`、`js/app.js`、`js/food-guide.js`、`js/ui-polish.js`：移除 Day 9 回程航班時段／時間切換器，固定顯示星宇 `JX851`（6/19 16:25）倒推時程。
  - `index.html`、`js/app.js`：移除 `#budget` 人數輸入（1–15 人）與雙人房／兩間房比較欄位，固定 3 位成人套用 8 晚實付房價。
- **移除未定案備案與多餘地點（C2–C5）**：
  - 跨檔移除旭川取車／異地還車費／JR 特急備案與旭川商場／Alpen 門市（`index.html`、`js/app.js`、`js/checklist.js`、`js/map.js`、`js/weather.js`、`js/food-guide.js`、`js/ui-polish.js`、`js/coupons.js`）。
  - 跨檔移除支笏湖點位、比較文字、`x-shik`、`sweetShikotsuMemere` 與 `sw.js` 兩張支笏湖預快取圖。
  - 移除定山溪（`PHOTO_SOURCES.md`）、`6/15 千歲`（Alpen 說明與 `alpenChitose`）、三井 Outlet 札幌北廣島與 EDION 愛電王（`index.html`、`js/coupons.js`、`sw.js`）。
  - `js/checklist.js`：`layer` 由「大件行李宅配」改為向 THE GATE HOTEL 確認 6/13–17 寄放大行李箱。
- **贅字清理與文件同步（D1–D4）**：
  - `js/app.js`、`js/map.js`：移除 `STAY_SCHEDULES.A` 的 `selected:true` 與各處 `（已選定）` 贅字。
  - `index.html`：統一 `#budget` 五筆飯店房價註記口徑（日圓原價、換算新台幣、現場另付宿泊稅／入湯稅、3 人分攤）。
  - `js/ui-polish.js`：精簡 `redbrick.desc` 冬季白色燈樹節說明。
  - 同步更新 `README.md`、`ARCHITECTURE.md`、`PHOTO_SOURCES.md`，並執行 `npm run bump` 與同步更新受影響之 `tests/*.test.cjs`。

### 2026-12-26（十）｜移除「北海道實景圖」重複區塊
- **`index.html`**：移除頂部導覽列 `<a href="#realGallery">實景圖庫</a>` 連結與整段 `<section id="realGallery">`（「北海道實景圖」）區塊；保留 `#payment-2027` 與 `#budget` 既有背景階層。
- **`css/site.css`／`css/layout-ux.css`／`css/ui-polish.css`**：移除 `.photo-gallery`、`#realGallery`、`.gallery-shot`、`.gallery-heading` 等已無使用的圖庫樣式規則（保留 `css/site.css` 內的 `.topnav` 響應式規則）。
- **`js/interaction-effects.js`**：從 `revealGroups` 移除 `.gallery-shot` 選擇器。
- **`sw.js`**：執行 `node scripts/bump-version.cjs css/site.css css/layout-ux.css css/ui-polish.css js/interaction-effects.js` 同步 `index.html` 與 `sw.js` 版本號並遞增快取版本。
- **測試更新**：同步更新 `tests/gallery-move-20261214.test.cjs`（改驗證圖庫與樣式已移除）、`tests/payment-2027-20261213.test.cjs`（區塊邊界改為 `id="budget"`）、`tests/motion-reveal-20261104.test.cjs`（移除 `.gallery-shot`）、`tests/photo-clean-captions-20261226.test.cjs`（移除 `#realGallery` 測試）與 `tests/performance-pwa-20261107.test.cjs`（`index.html` 不再要求包含 Wikimedia 縮圖）。

### 2026-12-26（九）｜移除圖片上的「圖片由使用者提供」與作者授權署名文字
- **`index.html`**：移除 `#realGallery .gallery-label` 內所有 `<small>` 作者／授權／圖庫署名標籤，每張照片僅保留簡潔的 `<strong>標題</strong>`；保留連結、`<img>` 與底部「授權與離線說明」折疊區。
- **`js/food-guide.js`**：`rotatingPhotoMarkup`、`verifiedRestaurantPhoto`、`photoHTML` 的 `<figcaption>` 移除 `captionCredit`（「圖片由使用者提供」）與 `© author · license ↗` 署名文字，僅保留標題與多圖輪播 `1/N` 標記（保留資料端 `USER_RESTAURANT_PHOTO_CREDITS` 常數）。
- **`js/ui-polish.js`**：`renderExteriorPhoto` 的 `<figcaption>` 移除「圖片由使用者提供」與 `© author · license ↗` 署名文字，僅保留店名／標籤（保留 `EXTERIOR_PHOTOS` 物件中繼資料）。
- **`sw.js`**：執行 `node scripts/bump-version.cjs js/food-guide.js js/ui-polish.js` 同步 `index.html` 與 `sw.js` 快取版本號。
- **`tests/photo-clean-captions-20261226.test.cjs`**：新增測試確認 `#realGallery`、`js/food-guide.js`、`js/ui-polish.js` 渲染的圖片說明不含 `<small>` 署名、「圖片由使用者提供」或 `© ` 文字。

### 2026-12-26（八）｜隨身優惠券夾 12 商店升級品牌商標 Logo
- **`assets/logos/*`**：新增 12 家商店的自包含向量 `.svg` 商標（`biccamera`、`donki`、`satudora`、`tsuruha`、`matsumoto`、`sundrug`、`cocokara`、`sugi`、`daimaru`、`alpen`、`edion`、`mitsui`），無外部網址、無 `.png` 檔案。
- **`js/coupons.js`／`css/coupons.css`**：12 筆 `HOKKAIDO_COUPONS` 補上 `logo` 欄位，`renderCard()` 於有 `logo` 時改繪製 `.coupon-brand-logo` 圖片（保留 `icon` 退路）；`.coupon-brand-icon.has-logo` 採 42×42px 白底圓角徽章樣式，符合 `DESIGN.md` 色彩規範。
- **`sw.js`**：將 12 張 `./assets/logos/*.svg` 加入 `PHOTO_PRECACHE`，並執行 `node scripts/bump-version.cjs js/coupons.js css/coupons.css` 同步 `index.html`／`sw.js` 版本號。
- **`tests/coupons-20261226.test.cjs`**：新增測試確認 12 店皆有本機存在的 `./assets/logos/*.svg|webp` 路徑，且 `renderCard()` 輸出 `<img class="coupon-brand-logo">`。

### 2026-12-26（七）｜補充 2026/11–12 日本退稅新制與新千歲機場實務細節（保留原圖卡）
- **`index.html`**：
  - `#tax-refund-2027` 保留兩張既有 `.webp` 圖卡（`japan-tax-refund-2026-v1.webp`、`new-chitose-duty-free-guide-v2.webp`）及下載連結不變。
  - `#refund-readable` 步驟 02 補上 `J-TaxRefund`／`Global Blue`／`PIE VAT`；步驟 04 補上信用卡／電支手續費（約 1.5%–3%）與新千歲 3F 現金櫃檯 `Cash Japan`（免事先註冊、捨去百圓以下尾數並扣手續費）。
  - `.refund-airport` 與 `.refund-rules` 補充新千歲國際線 3F KIOSK、專用 Wi-Fi「`Customs_WiFi_For_TaxRefund`」搭配 Visit Japan Web 線上確認、綠燈直行託運／紅燈帶同筆收據全部實物海關查驗、約 07:00–20:00 服務時間，以及境內即食／即穿商品「分單」提醒。
  - `.refund-feature-links` 與 `#dataReview` 查核基準日更新為 `2026-12-26`／`2026/12/26`。
- **`js/checklist.js`**：同步更新 `taxrefundmethod`、`taxgoods`（分單、缺一件整筆無法退稅）、`taxbeforecheckin`（3F KIOSK、`Customs_WiFi_For_TaxRefund`、綠燈／紅燈）。
- **`js/coupons.js`**：檢查 12 家商店 `tip`，將 `sundrug` 舊用語「免稅櫃檯」更新為「結帳並辦理退稅登記時出示手機條碼掃描」，其餘 ID、品牌色、連結與 `TAX_REFUND_NOTE` 不變。
- **`tests/tax-refund-20261226.test.cjs`**：新增回歸測試驗證原圖卡保留、新千歲實務關鍵字、`#dataReview` 日期、`js/checklist.js` 更新及 `js/coupons.js` 無舊版「免稅櫃檯」字樣。
- **`sw.js`**：執行 `node scripts/bump-version.cjs js/checklist.js js/coupons.js` 同步 `?v=` 與快取版本號（`20261226t1430`）。

### 2026-12-26（六）｜重建 12 店品牌色票券式優惠券夾（`js/coupons.js`、`css/coupons.css`）
- **實測 HTTP 200 連結與店家調整**：全面改採實測 HTTP 200 的 LikeJapan／唐吉訶德動態條碼／JCB 官方頁面；移除僅有線上券的大國藥妝（`daikoku`），改納入狸小路實體可用的 **Cocokara Fine（`cocokara`）** 與 **杉藥局 Sugi Pharmacy（`sugi`）**，共 12 店（東急 BicCamera、唐吉訶德、札幌藥妝 Satudora、鶴羽藥妝、松本清、尚都樂客 Sundrug、Cocokara Fine、杉藥局、大丸札幌店、Alpen / Sports DEPO、EDION 愛電王、三井 Outlet 札幌北廣島）。
- **互動與視覺改版**：改採品牌代表色標題列票券卡片（大字折扣、單行說明、暖米底提示框、滿版 `領取優惠券 ↗` CTA、全卡可點），並將 2026/11 退稅新制提示統一收斂為視窗頂部單行橫幅。單店點擊改為統一開啟 12 店 `<dialog id="couponDialog">`、平滑捲動至 `#coupon-card-<id>` 並加上 `.is-highlighted` 陶土橘外框高亮（切換篩選或關閉時自動清除）；多店點擊維持限定視窗；`css/coupons.css` 維持 `DESIGN.md` token 規範並支援 `prefers-reduced-motion`。
- **`index.html`**：
  - 載入 `./css/coupons.css` 與 `./js/coupons.js`（`defer`）。
  - `#payment-2027` 商店優惠券區新增「開啟隨身優惠券夾（含離線條碼）」按鈕，各商店券卡加上「查看優惠券」並可點擊開啟並高亮對應卡片（保留既有 `pay-card is-ok` 計數、查核基準日與 `rel="noopener noreferrer"`）。
  - `#sapporo-shopping` 大丸（`daimaru`）、東急（`biccamera`）、PARCO（`cocokara`）加上 `優惠券` 按鈕，狸小路改為 `優惠券（7 家）`（`satudora,donki,matsumoto,sundrug,cocokara,tsuruha,sugi`）。
  - `#dd-shopping-collection` 頂部新增 `#dd-day-coupons-btn`「當日可用優惠券」按鈕。
- **`js/ui-polish.js`**：於 `renderDailyShopping()` 依 `window.getCouponIdsForShop(item.id)` 自動在對應商店卡掛上單一「優惠券」／「優惠券（N 家）」按鈕（透過 `window.openCouponAction()` 單店捲動高亮、多店開啟篩選視窗）；依 `window.getCouponIdsForDay()` 動態顯示／隱藏 `#dd-day-coupons-btn`（美瑛 Day 4、返台機場 Day 9 自動隱藏）；以委派監聽處理 `[data-open-coupon]` 與 `[data-open-day-coupons]`。
- **`sw.js`**：將 `css/coupons.css` 與 `js/coupons.js` 加入 `SHELL_PRECACHE`（無新增本機 `.webp` 條碼圖，未變更 `PHOTO_PRECACHE`）。
- **`css/ui-polish.css`**：修正手機版（`≤560px`）`.dd-shop-foot`／`.dd-shop-actions` 換行，加上 `flex-wrap: wrap`、`white-space: nowrap` 與觸控高度 `≥40px`，避免 `優惠券`、`地圖定位 ↓` 與 `Google Maps ↗` 箭頭折成兩行。

### 2026-12-26（五）｜五張住宿卡的建議穿著與配件自動隨即時天氣預報連動
- **`js/weather.js`**：新增 `stayWear()` 與 `wearSVG()`，擴充 `stayForecast()` 彙整住宿期間最大風速、最高 UV 與雨／雪代碼；進入出發前 16 天預報範圍時，`updateTripLine()` 除了更新 `.trip-wx` 天氣框，也同步依預報高低溫、降雨機率、風速與 UV 自動切換 `.trip-wear` 的衣服與配件圖示（例如高溫晴朗改為透氣短袖＋遮陽防曬、強風降雨改為防風保暖外套＋有帽防水雨衣＋防潑水步行鞋、低溫降雪改為厚保暖外套＋防水防滑鞋）。
- **`tests/trip-weather-20261214.test.cjs`**：新增 `stayWear` 與 `wearSVG` 單元測試，驗證溫和、炎熱高 UV、強風大雨與低溫降雪四種預報情境的圖示與建議切換。
- **快取同步與測試**：執行 `npm run bump -- js/weather.js` 同步 `index.html` 與 `sw.js`，`npm test` 通過。

### 2026-12-26（四）｜移除頂部倒數／摘要條，將建議穿著與配件移入五張住宿卡
- **`index.html`**：移除整個 `.journey-brief.ed-command-brief` 區塊（含倒數列），使封面直接銜接「山湖海環狀路線」；改在 `.trip-line` 五張住宿卡（札幌 2 晚、富良野 2 晚、洞爺湖 1 晚、小樽 1 晚、札幌 2 晚）的日期與天氣框之間加入 `.trip-wear` 建議穿著與配件圖示清單（依各地 6 月均溫與降雨率客製）。
- **`js/checklist.js`**：移除 `countdown()` 對 `#briefStatusLink` 的更新邏輯，僅保留 `#checklist` 的出發倒數。
- **`css/ui-polish.css`／`css/layout-ux.css`**：清理已移除的 `.ed-command-brief`／`.brief-*` 樣式，新增 `.trip-wear`／`.trip-wear-icon` 桌機與手機樣式。
- **快取同步與測試**：執行 `npm run bump -- css/ui-polish.css css/layout-ux.css js/checklist.js` 同步 `index.html` 與 `sw.js`，`npm test` 通過。

### 2026-12-26（三）｜移除重複導覽膠囊，改為倒數狀態＋六月穿搭與配件圖示列
- **`index.html`**：移除與桌機 `.topnav` 及手機 `.bottom-nav` 重複的 6 顆快捷導覽膠囊（`.brief-actions`），保留左側動態倒數／行中 `DAY N` 入口（`#briefStatusLink`），右側改為 `11–21°C 穿搭` 資訊列（`.brief-pack`），以內嵌 SVG 圖示呈現 6 項六月建議穿著與配件：短袖／薄長袖、防風薄外套、長褲、折疊傘、好走步行鞋、遮陽防曬。
- **`css/ui-polish.css`／`css/layout-ux.css`**：將 `.brief-actions`／`.brief-pill` 樣式替換為 `.brief-pack`／`.brief-pack-title`／`.brief-pack-list`／`.brief-chip`／`.brief-icon` 響應式樣式，移除觸控裝置上的 `.brief-pill` 最小高度規則。
- **快取同步與測試**：執行 `npm run bump -- css/ui-polish.css css/layout-ux.css` 同步 `index.html` 與 `sw.js`，`npm test` 通過。

### 2026-12-26（二）｜將封面下摘要卡改為操作型快捷工具列
- **`index.html`**：移除與封面及 `#routes` 重複的四欄摘要文案（`.brief-leading` / `.brief-item`，亦移除「3 人」），改為左側動態倒數／旅程當日快捷入口（`#briefStatusLink`），右側六顆區塊跳轉膠囊（九日行程、當日美食、市區百貨、支付退稅、預算試算、行前清單）。
- **`js/checklist.js`**：擴充 `countdown()`，依日本時間（支援 `?today=YYYY-MM-DD` 預覽）同步驅動頂部倒數／行中 `DAY N` 入口與 `#checklistCountdown`，行中點擊直接觸發 `#todayBtn`。
- **`css/ui-polish.css`／`css/layout-ux.css`**：將 `.brief-grid` 樣式替換為單列 `.brief-bar`／`.brief-status`／`.brief-actions`／`.brief-pill` 響應式樣式，保留外層 `.journey-brief` 供列印隱藏與版面間距使用；保留 `js/interaction-effects.js` 的 `.brief-item` 以相容既有動畫測試。
- **快取同步與測試**：執行 `npm run bump -- css/ui-polish.css css/layout-ux.css js/checklist.js` 同步 `index.html` 與 `sw.js`，`npm test` 通過。

### 2026-12-26（一）｜移除多餘「已訂」狀態字樣與重整封面／摘要層級
- **`index.html`**：移除封面右上角 `8 晚全部已訂` 膠囊、`#routes` 副標「八晚住宿、來回機票都已訂好。」、`#stays` 的「全部已訂 ·」、`<meta>` 敘述中的「已訂」，以及 `#budget` 五家飯店與機票欄位的重複「已訂」前綴；`.ed-command-brief` 第三欄改為 `4 座停留城市`。
- **`css/ui-polish.css`**：移除 `.hero-status-pill` 與 `.brief-item:last-child b` 特殊橘色，統一三項摘要指標字色層級；`#routes .section-head` 改為標題與 `ⓘ 氣溫與降雨說明` 並排對齊。
- **快取同步與測試**：執行 `npm run bump -- css/ui-polish.css` 同步 `index.html` 與 `sw.js`，`npm test` 166/166 通過。

### 2026-12-25（九）｜合併 `main` 21 檔文案精簡與模組優化至 Option D 改版分支（`tmp/hybrid-v4-merged`）
- **直接移植（13 檔）**：合入 `css/payment.css`、`css/tax-refund.css`、`css/weather.css`、`js/checklist.js`、`js/cover-carousel.js`、`js/food-guide.js`、`js/interaction-effects.js`、`js/map.js`、`js/page-fallbacks.js`、`js/print.js`、`js/pwa-register.js`、`js/weather.js`、`package.json`（`tests/flights-gate-anteprima-20261213.test.cjs` 已一致）。
- **三方合併（6 檔）**：在完整保留 Option D 全頁改版結構與樣式下，合入 `index.html`、`js/app.js`、`js/ui-polish.js`、`css/ui-polish.css`、`css/layout-ux.css`、`README.md` 的文案精簡、HTML 註解／頁尾清理、DOM／`JSON.parse` 防護與 CSS token／`prefers-reduced-motion` 整理。
- **快取同步與測試**：執行 `npm run bump` 同步所有異動 CSS／JS 版本至 `index.html` 與 `sw.js`，`npm test` 166/166 通過。

### 2026-12-25（八）｜精簡 `main` 網頁畫面與文件贅字（併入本分支）
- **`index.html`／`js/`（8 檔）**：精簡狀態提示、空狀態、退稅細節與說明文字；移除舊 HTML 註解與頁尾「與 Backroads 公司無關。」。
- **`package.json`／`README.md`**：`package.json`「七日旅行地圖」改為「九日旅行地圖」；精簡 `README.md` 概覽、功能表與維護說明。

### 2026-12-25（七）｜優化 `css/`、`js/` 模組並補齊防護（併入本分支）
- **`css/`**（`ui-polish.css`、`layout-ux.css`、`tax-refund.css`、`weather.css`、`payment.css`）：移除 29 處 `var(--br-*, var(--br-*))` 自我 fallback、合併重複選擇器與 `prefers-reduced-motion`、對齊 `DESIGN.md` 色彩 token。
- **`js/`**（`app.js`、`checklist.js`、`cover-carousel.js`、`food-guide.js`、`interaction-effects.js`、`map.js`、`page-fallbacks.js`、`print.js`、`pwa-register.js`、`ui-polish.js`）：補齊 DOM null / `JSON.parse` 防護、強化 `cover-carousel.js`、Leaflet 重試前移除失敗 `<script>`、將 `backToTop.hidden=false` 移出 scroll handler。

### 2026-12-25（六）｜全站編輯文案精簡與贅字清理（`tmp/hybrid-v3-copy`）
- **文案降噪（`index.html`、`js/mobile-nav.js`、`js/ui-polish.js`）**：
  - 精簡 `#routes`、`#route-map`、`#days`、`#day-discover`、`#sapporo-shopping`、`#payment-2027`、`#realGallery`、`#budget`、`#checklist`、`#dataReview` 的冗長導言、重複副標、操作教學句與 `<details class="ed-disclosure">` 摘要／內文。
  - 收斂 `js/mobile-nav.js` 手機地圖展開按鈕與 `js/ui-polish.js` 購物提示及地圖狀態文字，完整保留所有行程事實、價格、營業時間、官方連結、退稅與酒類安全提醒（1.5 L 上限、開車不喝酒）及 DOM ID／測試斷言。
- **快取同步與測試**：執行 `npm run bump -- js/mobile-nav.js js/ui-polish.js` 同步 `index.html` 與 `sw.js`，`npm test` 全部通過。

### 2026-12-25（五）｜Option D 全站編輯雜誌風深度改版與資訊收納（`tmp/hybrid-v2-full`）
- **結構與資訊降噪（`index.html`、`js/mobile-nav.js`）**：
  - 於 `<body>` 加入 `ed-hybrid` 語意標記，將封面重組為 `.hero-top`（`HOKKAIDO / 2027` + `8 晚全部已訂`）與 `.hero-bottom`（襯線標題、日期膠囊與紙感 CTA）。
  - 將全站冗長補充說明（氣溫統計、地圖說明、自駕里程／JR 查詢、餐別分類、保冷／酒類免稅與圖庫授權）改為原生 `<details class="ed-disclosure">` 內聯 `ⓘ` 展開膠囊，100% 保留原有文字、ID 與連結，並於 `beforeprint` 自動展開列印。
- **全站視覺升級（`css/ui-polish.css`、`css/layout-ux.css`）**：
  - **框景編輯封面 & Bento 指令列**：以暖米紙底（`--br-paper`）包覆 `20px` 圓角框景封面（桌機 `380–420px`／手機 `192px`），搭配圓角白色 `.ed-command-brief` 摘要卡與 `12px` 圓角 7 欄航班／8 晚住宿天氣矩陣（去程 `--br-forest`、回程 `--br-terracotta` 頂邊強調、內嵌柔底天氣條）；修正平板斷點 `.brief-item:nth-of-type(2)` 邊框選擇器。
  - **Map-First 工作台與下方全站統一**：`#route-map` 採 `16px` 圓角地圖框與右側檢視卡、懸浮圓角區域膠囊列；下方 `#days`、`#day-discover`、`#discover-hub`、`#payment-2027`、`#realGallery`、`#budget`、`#checklist` 統一採 `--br-paper`／`--br-surface` 交替節奏、`1px solid var(--c-line)` 細線圓角卡片、側欄日期卡選取態（`--br-forest` + 左側 `--br-terracotta` 標記線）與 `16:10` `.dd-pick` 圖片框；手機折疊當日地圖時同步隱藏 `.ed-map-disclaimer-disclosure`。
- **快取同步與測試**：執行 `npm run bump -- css/ui-polish.css css/layout-ux.css js/mobile-nav.js` 同步 `index.html` 與 `sw.js`，並確認 `npm test` 全部通過。

### 2026-12-25（四）｜Option D 混合推薦版首頁改版（`feat/hybrid-homepage-redesign`）
- **桌機版（≥1024px）**：
  - 將全螢幕封面收斂為精簡編輯雜誌風 Hero（`clamp(340px, 42svh, 420px)`，保留 `#heroImage` 輪播與 `.cover-pagination`），使首屏直接露出淺米紙底的 `.journey-brief` 摘要列與 `#routes` 7 欄航班／8 晚住宿天氣矩陣卡片（去程卡採 `--br-forest` 強調、回程以 `--br-terracotta` 區分）。
  - `#route-map` 改為左地圖／右淺底資訊面板（2:1）的 Map-First 工作台，並將 `#liveMapToolbar` 4 區域切換鈕改為膠囊造型；所有新樣式皆嚴格使用 `DESIGN.md` 的 `--br-*`／`--c-*` 語意色系與 `1px` 細線邊框。
- **手機版（≤767px，390px 基準）**：
  - 精簡頂部導覽列（`56px`）與編輯風封面（`200px`），`.trip-line` 改為可橫向滑動並貼齊的航班／住宿天氣卡片條（無頁面水平溢出）。
  - `js/mobile-nav.js` 新增 `setupRouteMapFold()`，於手機預設收合 `#route-map` 地圖並提供 `48px` 展開按鈕（保留既有 `#dd-map-panel` 折疊、`#dd-primary-tabs` 分段控制與 5 項底部導覽列）。
- **快取同步**：執行 `npm run bump -- css/ui-polish.css css/layout-ux.css js/mobile-nav.js` 同步 `index.html` 與 `sw.js` 版本號，並通過全部 `npm test`。

### 2026-12-25（三）｜對齊行程路線軸（`#routes`）各欄天氣虛線與航班文字換行
- **原因**：航班資訊加上航班號與艙等後，`small` 文字自動換成多行，導致兩側航班與中間五站住宿的 `.trip-wx` 天氣分隔線高低不一。
- **修正**：
  - `index.html`：將兩側航班說明改為對稱兩行（`星宇航空 JX850` / `直飛 4h5m · 經濟艙超值`；`星宇航空 JX851` / `直飛 4h10m · 經濟艙基本`），並更新 `layout-ux.css?v=20261225t2247`。
  - `css/layout-ux.css`：桌面版 `.trip-step` 改為 `grid-template-rows: var(--plane) 1fr` 並以 flex column + `.trip-wx { margin-top: auto }` 讓全部 7 欄的虛線與氣溫列切齊同一水平線。
  - `sw.js`：同步更新 `layout-ux.css?v=20261225t2247` 預快取路徑。

### 2026-12-25（二）｜更正航班為星宇航空（JX850／JX851）與總價 TWD 24,801
- 依據使用者更正截圖（星宇航空 `TPE - CTS`）：
  - 去程：`JX850` 2027/6/11（五）10:05 TPE → 15:10 CTS（4 小時 5 分・經濟艙 - 超值）。
  - 回程：`JX851` 2027/6/19（六）16:25 CTS → 19:35 TPE（4 小時 10 分・經濟艙 - 基本）。
  - 總金額：`TWD 24,801`（原長榮 25,905 與航廈資訊已移除）。
- `index.html`：更新 meta 描述、`#routes` 行程軸（含航班號 `JX850`/`JX851`）、`#budget` 機票預設金額 `24801` 與 `#prep` 提醒文字。
- `js/app.js`：更新 `BOOKED_FLIGHT_TIME='16:25'`、Day 1 抵達時間軸與 Day 9 回程／退稅開櫃時間。
- `tests/flights-gate-anteprima-20261213.test.cjs`：同步更新航班驗證測試。

### 2026-12-25（一）｜補齊長榮班機航廈、直飛與訂位艙等代碼
- 依據使用者提供之長榮訂位截圖核對：去程 2027/6/11（五）10:10 TPE 2航廈 → 15:00 CTS I航廈（直飛・經濟艙 基本 Basic (V)）；回程 2027/6/19（六）16:15 CTS I航廈 → 19:15 TPE 2航廈（直飛・經濟艙 經典 Standard (Q)）；總價 TWD 25,905（截圖未含航班編號）。
- `index.html`：更新 `#routes` 行程軸與 `#budget` 機票欄位說明文字，補上直飛、航廈（TPE 2航廈／CTS I航廈）與艙等代碼 `(V)` / `(Q)`。
- `js/app.js`：更新 Day 1 抵達時間軸與 Day 9 回程說明文字，同步航廈、直飛與艙等代碼。

### 2026-12-22（七）｜壓縮新增 14 張 JPG 照片降低 4G 流量
- 將本次新增的 14 張餐廳／伴手禮照片統一以 `sips` 壓縮至長邊 `800px`、JPEG `70%`（單張由 152–382 KB 降至 67–141 KB，總量由約 3.4 MB 減至約 1.5 MB，省下約 56% 流量）。

### 2026-12-22（六）｜移除啟動時 180+ 照片預載與舊快取搬移，解決 iOS Safari 圖片卡死
- **原因**：實測伺服器圖片皆正常且快速（`sandriaHonten.webp` 99 KB／0.33s、`sapporo-odori-cover.webp` 266 KB／1.1s），但 iOS Safari 上連首屏封面與 `Sandria 本店` 均空白逾 3 分鐘；`sw.js` 的 `activate` 180 筆快取搬移、`fillPhotos()` 全量預載與未 `event.waitUntil` 包覆的 `res.clone()` 會在 WebKit 導致 Service Worker 阻塞。
- **修正**：
  - `sw.js`：移除 `activate` 大量搬移迴圈；`prepare-offline` 不再自動觸發全量 `fillPhotos()`（改為瀏覽時按需快取）；圖片 `cache.put(req, copy)` 改以 `event.waitUntil` 安全寫入。
  - `js/pwa-register.js`：改送 `{ type: 'prepare-offline', download: false }`，狀態文字改為「行程可離線使用，照片會於瀏覽時自動快取」。

### 2026-12-22（五）｜改善手機 4G 載入卡頓與封面照片搶頻寬問題
- **原因**：`sw.js` 每次更新版號即清空整個舊照片快取並同時發出 180+ 個照片預下載請求（約 17 MB，含重複背景重抓）；且 `js/cover-carousel.js` 在首屏同時 `eager` 下載其餘 6 張 1280px 輪播大圖，塞爆手機 4G 頻寬。
- **修正**：
  - `sw.js`：`activate` 階段自動搬移舊照片快取至新版本（不再重抓 17 MB）；`fillPhotos()` 改為 4 併發佇列逐張補齊並移除強制 `cache: 'reload'`；已快取的本地圖片改為純 cache-first，不再額外背景重抓。
  - `js/cover-carousel.js`：第 2–7 張封面輪播改為 `window.load` 後延遲 1.2 秒才載入，優先讓首張封面圖顯示。
  - `js/pwa-register.js`：離線照片預下載延遲至頁面就緒後 4 秒才啟動，避免搶佔首屏頻寬。

### 2026-12-22（四）｜修正 `sapporoFactory` 外觀照 404 路徑錯誤
- **問題**：`js/ui-polish.js` 中 `sapporoFactory` 的 Wikimedia Commons 圖片路徑誤填為 `3/3c/SapporoFactory04.jpg`（HTTP 404）。
- **修正**：依 MD5 前綴修正為 `8/88/SapporoFactory04.jpg`（已確認 HTTP/2 200），並執行 `npm run bump -- js/ui-polish.js`。

### 2026-12-22（三）｜替換最後 7 項伴手禮官方實拍照片
- **圖片壓縮與寫入（`assets/photos/specialties/`）**：經使用者審核 `photo_review_batch2.md` 後，以 `sips` 壓縮至長邊 1200px（JPEG 80%）並放入專案：`shiroiKoibito.jpg`（`s1`）、`maruseiButterSand.jpg`（`s2`）、`kaitakuOkaki.jpg`（`s3`）、`royceNamaChocolate.jpg`（`s4`）、`letaoDoubleFromage.jpg`（`s6`）、`otaruOrgelMuseum.jpg`（`s10`）、`shakotanSeafoodSouvenirs.jpg`（`gx-shako`）。
- **資料綁定與快取**：更新 `js/food-guide.js`（`USER_SPECIALTY_PHOTOS`）與 `sw.js`（`PHOTO_PRECACHE`），全站餐飲（135/135）、伴手禮（34/34）、酒品（10/10）與購物超商均已使用實拍／專屬照片。

### 2026-12-22（二）｜補齊 7 張新增景點／餐廳已審核照片
- **圖片壓縮與寫入（`assets/photos/`）**：經使用者審核 `photo_review.md` 後，以 `sips` 壓縮至長邊 1200px（JPEG 80%）並放入專案：
  - `assets/photos/restaurants/`：`sushidonTanukikoji.jpg`（152 KB）、`yakinikuBarTamuraAkarenga.jpg`（215 KB）、`yamanakaFarmOtaru.jpg`（253 KB）、`otaruWarehouseNo1.jpg`（345 KB）。
  - `assets/photos/specialties/`：`chiikawaOtaru.jpg`（314 KB）、`snoopyVillageOtaru.jpg`（382 KB）、`miffyPortTownOtaru.jpg`（278 KB）。
- **資料綁定與快取**：更新 `js/food-guide.js`（`USER_RESTAURANT_PHOTOS`、`USER_SPECIALTY_PHOTOS`）與 `sw.js`（`PHOTO_PRECACHE`），並執行 `npm run bump -- js/food-guide.js`。

### 2026-12-22｜新增 IG／Threads 札幌與小樽口袋名單（去除重複項目）
- **餐飲與甜點（`js/dining-catalog.js`）**：新增 4 處未收錄店家：
  - `citySushidon`：**札幌海鮮丼専門店 すしどんぶり（Sushidon）**（狸小路 5 丁目・からくさホテル札幌 1F，11:30–22:30，加入 Day `0`／`1A`／`6A`／`7` 午晚餐）。
  - `cityYakinikuBarTamura`：**YAKINIKU BAR TAMURA 赤れんがテラス店**（3F 和牛燒肉，11:00–14:30／17:00–22:00，加入 Day `0`／`1A`／`6A`／`7` 午晚餐）。
  - `sweetOtaruYamanaka`：**山中牧場 小樽店**（Tabelog 百名店，霜淇淋 ¥350／聖代杯 ¥400–500／鮮奶瓶 ¥460，加入 Day `5A` 甜點）。
  - `lateOtaruWarehouseNo1`：**小樽倉庫No.1 啤酒釀造所（小樽ビール）**（港町 5-4，11:00–22:00，加入 Day `5A` 晚餐與宵夜）。
- **小樽伴手禮／角色商店（`js/food-guide.js`）**：於 `EXTRA_GIFTS` 與 `SHOP_HOURS` 新增 3 處未收錄店家（Day `5A` 小樽堺町通）：**ちいかわもぐもぐ本舗 小樽店**（全店預約制）、**SNOOPY茶屋 小樽店**、**小樽 MIFFY PORT TOWN**；既有 7 處小樽店家（音樂盒堂、六花亭、北菓樓、Hello Kitty Cafe、LeTAO、銀の鐘、かま栄）不重複新增。
- **札幌購物與景點備註（`js/ui-polish.js`）**：
  - 既有 `redbrick`（赤れんが テラス）補充 **mont-bell**（B1–1F 283 坪、10:00–21:00、PIE VAT 退稅／分開結帳／B1 電梯在店外避雷）、**3F YAKINIKU BAR TAMURA** 與正前方 **Akapla（札幌北3條廣場）冬季白色燈樹節**（2026/11/20–2027/03/14，16:30–22:00）資訊。
  - 新增 `sapporoFactory`：**札幌工廠（サッポロファクトリー・mont-bell）**（Threads 留言推薦替代門市，加入 Day `7` 購物清單與 Wikimedia Commons 公眾領域外觀照 `SapporoFactory04.jpg`）。
- **快取版本與測試**：執行 `npm run bump` 更新 `index.html`、`sw.js` 版本戳記與快取名稱，並通過 `npm test`（166/166）。

### 2026-12-21｜建立設計系統文件 `DESIGN.md`（森林綠・暖米白編輯雜誌風）

- **全站視覺統一（`css/site.css`）**：依 `DESIGN.md` 將全站舊版深藍／青藍色碼（`--navy`、`--aqua`、`--orange`、`#0c7790`、`#176b79`、`#22798a`、`#24516b`、`#247370` 等）統一收斂為森林綠（`--br-forest` `#253f35`）、暖米白（`--br-paper` `#f6f4ee`）與陶土橘（`--br-terracotta` `#a1503c`）；統一按鈕與卡片圓角（`8px`／`10px`）、細線邊框、柔和 hover 浮起、連結底線互動與 `accent-color` 核取方塊。

### 2026-12-21｜新增北海道酒品口袋清單（跨日單一清單＋購買管道篩選）

- **酒品區獨立為第 4 個主分頁（`index.html`、`css/ui-polish.css`、`css/layout-ux.css`、`js/food-guide.js`）**：於主分頁新增「**酒品・必帶清酒與啤酒**」（`#dd-tab-drinks` / `#dd-panel-drinks`），主分頁格線改為 4 欄；採 `.dd-pick` 方格卡片＋管道篩選（`全部`／`超商・超市`／`百貨酒專`／`神宮限定`），移除「機場限定」篩選與 Day 8 強制標示（改註記超市／酒專通常比機場划算，機場作最後補貨點），`神宮の梅` 仍僅於 Day 1A 預設顯示。
- **收錄 10 款酒品**：依 Threads 網友討論並查核酒造資訊，納入 **上川大雪**、**Sapporo Classic Beer**、**神宮の梅（沿用 `assets/photos/specialties/神宮の梅.webp`）**、**國士無雙（備註「一夜雫」已停產）**、**三千櫻**、**男山**、**五稜（五稜乃藏）**、**北海鬼殺し・國稀（國稀酒造）**、**十勝（上川大雪酒造 碧雲蔵）**、**十勝無敗（さほろ酒造・麥燒酎）**；**10 款酒品已全部補齊實拍照片**（最後補上 `goryoSake.jpg`，白底瓶身圖採 `object-fit: contain`，黑底 `goryoSake.jpg` 採滿版 `cover`）。限定款於對應當天自動高亮「今天順買」（Day 1A：神宮の梅；Day 8：上川大雪、國士無雙）。
- **酒品卡片與視覺精修（`css/site.css`、`js/food-guide.js`）**：精簡 4 個主分頁標籤文字；移除酒品卡多色膠囊堆疊與重疊圖說，改採柔米色去背棚拍底（`mix-blend-mode: multiply` 融合白底瓶身圖；`神宮の梅`／`國稀`／`五稜` 採滿版 `cover`）、細線分隔購買列與 `margin-top: auto` 等高卡片底列。
- **修正（`js/food-guide.js`）**：將酒品常數與 `renderDrinks` 移至 `function draw()` 之前，修正 TDZ 導致初始渲染拋出 `ReferenceError` 而顯示空白的問題；改採方案 B 依日期過濾預設清單（`神宮の梅` 僅於 Day 1A 預設顯示、非機場日隱藏「機場限定」徽章、Day 8 預設僅顯示機場可購酒款；手動點選篩選鈕仍可查看全部），並修正「今天順買」改以 `ctx.day` + `ctx.plan` 比對。
- **測試**：新增 `tests/drinks-section.test.cjs`。

### 2026-12-21｜新增札幌巧克力專門店「Lumière et ombre」

- **札幌市區點心候選（`js/dining-catalog.js`、`js/food-guide.js`、`sw.js`）**：依 Threads（`@achifood`）推薦新增 **Lumière et ombre（リュミエール エ オンブル）**（`sweetLumiereEtOmbre`，南13条西23丁目2-3，巧克力蛋糕、袋裝巧克力與**平日限定**脆片巧克力霜淇淋，週二・三休），納入 Day 0（6/11 五）／Day 1A（6/12 六）／Day 7（6/18 五）`sweets` 分頁並補上食べログ直連頁（`1055049`）與實拍照片 `assets/photos/restaurants/lumiereEtOmbre.jpg` 預快取；特別註記 6/18（五）平日前往可吃到霜淇淋。

### 2026-12-20｜新增札幌薄野義式酒場「ニューイタメシ酒場 grazie すすきの南4条店」

- **札幌市區晚餐與宵夜備選（`js/dining-catalog.js`、`js/food-guide.js`、`sw.js`）**：新增 **ニューイタメシ酒場 grazie すすきの南4条店**（`cityGrazieSusukino`，低溫熟成烤羊排、焦糖炙燒義式麵疙瘩、窯烤披薩與義大利麵），納入 Day 0／Day 1A／Day 6A／Day 7 晚餐與宵夜備選，並補上實拍照片 `assets/photos/restaurants/grazieSusukino.jpg` 預快取。

### 2026-12-19｜新增札幌圓山和牛燒肉「ワインとヤキニク 円山JIN」

- **札幌市區晚餐備選（`js/dining-catalog.js`、`js/food-guide.js`、`sw.js`）**：新增 **ワインとヤキニク 円山JIN（Maruyama JIN）**（`cityMaruyamaJin`，A5 北海道白老牛「あべ牛」與自然派葡萄酒，納入 Day 0／Day 1A／Day 6A／Day 7 晚餐備選，補上食べログ直連頁與實拍照片 `assets/photos/restaurants/maruyamaJin.jpg` 預快取）。

### 2026-12-18｜新增 Threads 伴手禮推薦（札幌農學校起司蛋糕、千秋庵生ノースマン、SNOW CHEESE）

- **機場逛街清單改用本機實拍圖並精簡（`js/ui-polish.js`）**：將 `ctsKitakaro`（北菓楼）、`ctsCalbee`（Calbee+）、`ctsRoyceWorld`（ROYCE' Chocolate World）改接既有本機門市實拍圖，並移除無門市實拍之 `ctsSnowShop` 與 `ctsAnaFesta`。
- **明確區分「點心」與「伴手禮」邊界（`index.html`、`css/site.css`、`js/dining-catalog.js`、`js/food-guide.js`）**：
  - 確立「點心＝旅途中享用（現做／3 日內）」、「伴手禮＝帶回台灣（常溫／非食品／6/18–19 返台前保冷名產）」準則，並於頁面補上副標說明與特產卡片攜帶徽章（`常溫好帶`／`須保冷・返台前買`／`3日內・返台前買`／`非食品・托運`）。
  - 將 `s5`（KINOTOYA 起司塔）與 `s17`（千秋庵 生ノースマン）從 Day 0／Day 1A 伴手禮移除，改列於 Day 7／Day 8 返台前伴手禮（前段仍留於「點心」）；將 `s19` 拆清為常溫牛奶餅乾禮盒；將純現吃冰品 `メメール・支笏湖義式冰淇淋` 移至 Day 4A 點心（`sweetShikotsuMemere`），並將美瑛玉米麵包同步補入 Day 8 點心（`sweetCtsBieiCornBread`）。
  - 新增 `tests/sweets-vs-gifts-boundary.test.cjs` 並更新 Memere 相關測試。
- **短效期甜點同步列入點心分頁（`js/dining-catalog.js`、`js/food-guide.js`）**：將 3 日內須食用的 **札幌農學校 JR 札幌站店（現烤紅豆奶油夾心餅乾）**（`sweetSapporoNougakkouJr`）與 **札幌千秋庵 生ノースマン**（`sweetSenshuanNamaNorthman`）同步納入 Day 0／Day 1A／Day 7 點心分頁，沿用既有實拍圖。
- **多圖輪換機制（`js/food-guide.js`、`sw.js`）**：新增 `PHOTO_ROTATIONS` 支援同品項／同店家多張照片自動輪換（預設 `s7` かま栄魚板、`s16`／`sweetCtsSapporoNougakkou` 札幌農學校現烤酪農起司蛋糕輪換雙圖，支援 `prefers-reduced-motion` 與點擊切換）。
- **新千歲機場點心與伴手禮（`js/dining-catalog.js`、`js/food-guide.js`、`sw.js`）**：新增 **札幌農学校 新千歲機場ファクトリー店**（`sweetCtsSapporoNougakkou`／`s16`，現烤酪農起司蛋糕，納入 Day 8 點心與伴手禮，並補上 `assets/photos/specialties/sapporoNougakkouCheeseCake.jpg` 預快取）。
- **札幌市區伴手禮（`js/food-guide.js`、`sw.js`）**：新增 **札幌千秋庵 生ノースマン**（`s17`，納入 Day 0／Day 1A／Day 7，註記須冷藏＋保冷袋，並補上 `assets/photos/specialties/senshuanNamaNorthman.jpg` 預快取）與 **SNOW CHEESE**（`s18`，大丸札幌店 B1F，納入 Day 1A／Day 7，並補上 `assets/photos/specialties/snowCheeseDaimaru.jpg` 預快取）、**札幌農學校 JR 札幌站店**（`s19` 現烤紅豆奶油夾心餅乾・牛奶餅乾，補上 `assets/photos/specialties/sapporoNougakkouAnButter.jpg` 預快取）與 **大丸札幌店酪農ベイクドチーズケーキ**（`s20` 常溫盒裝替代版，補上 `assets/photos/specialties/sapporoNougakkouBakedCheeseCake.jpg` 預快取）；同步於 `s7`（かま栄魚板）補充避開含豬肉口味提醒並更新為 `assets/photos/restaurants/kamaeiKamaboko.webp` 實拍、`s5`（KINOTOYA 現烤起司塔）更新為 `assets/photos/specialties/kinotoyaCheeseTart.jpg`。
- **北海道神宮點心（`js/dining-catalog.js`、`js/food-guide.js`、`sw.js`）**：新增 **六花亭 神宮茶屋（判官さま／福レ餅）**（`sweetRokkateiJingu`，納入 Day 1A 點心，並補上 `assets/photos/restaurants/rokkateiJinguChaya.jpg` 預快取）。

### 2026-12-16｜新增 Threads 美食與伴手禮口袋名單（拉麵、湯咖哩、迴轉壽司、市場與小樽 Kitty 杯）

- **補上實拍照片**：新增 `assets/photos/restaurants/ameWaYasashikuNo2.jpg` 對應 `cityAmeNo2`（`雨は、やさしく No,2`）、`assets/photos/restaurants/samaSapporoOdori.jpg` 對應 `citySamaOdori`（`スープカレー SAMA 札幌大通店`）、`assets/photos/restaurants/toritonMaruyama.jpg` 對應 `cityToritonMaruyama`（`回転寿し トリトン 円山店`）、`assets/photos/restaurants/marusanMikamiShoten.jpg` 對應 `b10`／`sapporoMikami`（`マルサン三上商店`）、`assets/photos/restaurants/otaruRinyuAsaichi.jpg` 對應 `bo4`／`otaruRinyu`（`小樽 鱗友朝市`）、`assets/photos/restaurants/ginNoKaneOtaru.jpg` 對應 `sweetOtaruGinnokane`（`銀の鐘 1号館`）、`assets/photos/specialties/ginNoKaneHelloKittyCup.jpg` 對應 `gx-otaru-kitty`（`銀の鐘 1号館 Hello Kitty 紀念咖啡杯`）、`assets/photos/specialties/ameWaYasashikuNo2Kit.jpg` 對應 `s15`（`雨は、やさしく No.2 帆立雞白湯拉麵禮盒`），並全數加入 `sw.js` `PHOTO_PRECACHE`。

- **札幌美食與市場（`js/dining-catalog.js`、`js/food-guide.js`）**：
  - 新增 **《雨は、やさしく No,2》**（`cityAmeNo2`，札幌站北口東區・百名店帆立雞白湯拉麵，納入 Day 0／Day 1A／Day 7；含直連食べログ頁）。
  - 新增 **スープカレー SAMA 札幌大通店**（`citySamaOdori`，狸小路 5 丁目，納入 Day 0／Day 1A／Day 6A／Day 7；奧芝商店與根室花丸原已收錄）。
  - 新增 **回転寿し トリトン 円山店**（`cityToritonMaruyama`，納入 Day 1A／Day 6A／Day 7，附注常見別稱「Toriton／TOTORI」與直連食べログ頁）。
  - 新增 **マルサン三上商店（札幌市場めし まるさん亭）**（`sapporoMikami`／`b10`，明確標註位於札幌場外市場非小樽，納入 Day 1A／Day 7 午間與 Day 7 早餐）。
  - 新增 **小樽 鱗友朝市（朝市食堂）**（`otaruRinyu`／`bo4`，納入 Day 5A 午間與 Day 6A 早市早餐，三角市場原已收錄；函館朝市因不在本趟 9 日札幌–富良野–洞爺–小樽動線而未列入）。
- **小樽 Kitty 杯與機場拉麵伴手禮（`js/dining-catalog.js`、`js/food-guide.js`、`js/app.js`、`js/ui-polish.js`）**：
  - 新增 **銀の鐘 1号館（可帶走 Hello Kitty 紀念杯）** 至 Day 5A（6/16）點心（`sweetOtaruGinnokane`）、伴手禮（`gx-otaru-kitty`）、堺町通購物說明與當日時間軸提示。
  - 新增 **雨は、やさしく No.2 帆立雞白湯拉麵禮盒（2食入）** 至 Day 8（6/19）機場伴手禮（`s15`）與新千歲國內線 2F 購物提示。

### 2026-12-14｜刪除「BEYOND THE CITY」故事區，實景圖庫移到預算前

- **刪除故事區**：照片與封面第 1 張重複，文字與路線區重複。HTML、`css/site.css`、`css/ui-polish.css`、`js/app.js`、`js/interaction-effects.js`、`js/page-fallbacks.js`（含已失效的 `#tourC` 換圖）一併清除。
- **實景圖庫移位**：從路線與每日行程之間，移到「支付優惠」與「預算」之間。路線現在直接接每日行程，旅行時少滑 3–4 個畫面。
- **標題**：「北海道，在照片裡先走一遍。」改為「北海道實景圖」。
- **背景**：後段各區是白／淺米交替。圖庫改成全寬深綠帶（`--deep`，與封面下方資訊列同色），不打斷交替。
- **導覽**：頂部選單「實景圖庫」移到「支付優惠」與「預算」之間；手機底部導覽的圖庫改歸「支付」分頁。
- **測試**：新增 `tests/gallery-move-20261214.test.cjs`；`motion-reveal`、`payment-2027` 測試同步調整。

### 2026-12-14｜去程、回程航班也顯示新千歲機場天氣

- **航班**：兩段航班顯示新千歲機場往年天氣（6/11 取 6/8–6/14、6/19 取 6/16–6/22，2016–2025 年平均）：去程 11–19°C、雨天 44%；回程 13–20°C、雨天 46%。單日只有 10 筆資料、波動太大，所以取前後 3 天。
- **預報**：航班日進入 16 天預報範圍後同樣自動改顯示預報，標示「新千歲 · 預報」（`data-wx-label`）。

### 2026-12-14（二）｜新增薄野「ESPRESSO D WORKS ココノススキノ店」極上布丁
- **新增點心候選（`js/dining-catalog.js`）**：依 Instagram Reel（`https://www.instagram.com/reel/DgpqGz5S0sC/`，`@fourshark_foodie`）於 `catalog` 新增 `sweetEspressoDWorksSusukino`（**ESPRESSO D WORKS ココノススキノ店**，COCONO SUSUKINO 1F・薄野站 4 號出口直結），收錄極上布丁（牛奶／焙茶／咖啡，¥540 含稅）、營業時間（08:00–24:00；日・祝 –23:00）與官方來源，並加入札幌住宿日（Day 0、1A、6A、7）的 `sweets` 分頁清單。
- **購物指南補充（`js/ui-polish.js`）**：於 `COCONO SUSUKINO` 卡片說明補上 1F「ESPRESSO D WORKS」可外帶極上布丁。
- **店家照片（`js/food-guide.js`、`sw.js`）**：加入使用者提供的極上布丁實拍照片 `assets/photos/restaurants/espressoDWorksCoconoSusukino.jpg` 並納入 `PHOTO_PRECACHE`。
- **快取與測試**：執行 `npm run bump` 更新 `index.html` 與 `sw.js` 版本號。

### 2026-12-14｜「山湖海環狀路線」各住宿站加上天氣

- **現在**：每站顯示 2016–2025 年同日期的平均低溫–高溫，以及日雨量 ≥1 mm 的天數比例（Open-Meteo 歷史資料，數值寫在 `index.html`）。圖示依雨天比例：未滿 45% 陰天、45–59% 陰時有雨、60% 以上雨天（與歷史天氣代碼最常見類型大致相符）。
- **出發前 16 天內**：`js/weather.js` 的 `updateTripLine()` 自動改抓 Open-Meteo 預報，顯示住宿期間最低–最高溫與最高降雨機率，標示「預報」。超出預報範圍的站維持往年資料，不發請求。
- **測試**：`tests/trip-weather-20261214.test.cjs`。

### 2026-12-13（八十一）｜刪除封存檔並重新壓縮大圖
- **刪除封存檔**：移除 `docs/archive/`（14 份舊紀錄與 6 張截斷 PNG）、`archive/2026-12-13-jozankei-photos/`（6 張定山溪照片）與 2 張未使用的 Hotel Forza 照片，共 35 個檔案、約 6.2MB。需要時從 Git 提交 `50ce819` 取回；`archive/*.md` 文字封存保留。
- **重新壓縮大圖**：14 張超過 150KB 的照片以原尺寸重新編碼（WebP q75、JPEG q78），共減少約 2.7MB，`assets/` 從 11MB 降到約 7.8MB；檔名不變。
- **快取與測試**：`sw.js` 升級至 `v146`，讓已安裝的 PWA 抓新圖；移除兩項檢查截斷 PNG 存在的斷言。

### 2026-12-13（八十）｜點心分頁沿用既有同店實拍照片
- **沿用同店照片（`js/food-guide.js`）**：為 4 間已有同門市照片的點心店家掛載既有圖片：`sweetNisekoMilk`（`nisekoMilkKobo.jpg`）、`sweetWakasaimo`（`wakasaimoToya.jpg`）、`sweetKitakaroSapporo`（Wikimedia `KITAKARO Sapporo Honkan interior 201904.jpg`）與 `sweetCtsKinotoya`（Wikimedia きのとや新千歲機場店起司塔實拍），並於 `verifiedRestaurantPhoto` 支援共用 `USER_SPECIALTY_PHOTOS`。
- **測試**：`npm test` 149/149 全數通過。

### 2026-12-13（七十九）｜當日美食新增「點心」「宵夜」分頁，6/19 列出新千歲機場航廈店舖
- **兩個新分頁（`index.html`、`js/food-guide.js`、`js/ui-polish.js`）**：早餐／午餐／晚餐旁新增「點心」（蛋糕・下午茶・霜淇淋）與「宵夜」（21:00 後還開）。洞爺湖溫泉街查不到可靠的深夜店，宵夜分頁改顯示提示並引導到「超市・便利商店」；返台日不列宵夜。
- **點心與宵夜店家（`js/dining-catalog.js`）**：新增 13 間點心（きのとや大通、六花亭札幌本店、北菓楼札幌本館、ルタオ本店、高橋牧場ミルク工房、わかさいも本舗、フラノデリス、富田農場霜淇淋，以及機場きのとや／北菓楼／ROYCE' Chocolate World／Calbee+）與 6 間宵夜（パフェテリア パル／ミル、元祖ラーメン横丁、FURANO BAR、山の猿 小樽駅前店）。カンパーナ六花亭、森の時計、とみたメロンハウス 從午餐移到點心；佐藤（夜パフェ）從晚餐移到宵夜；一幻總本店（至 03:00）也列入宵夜。營業時間資料不一的店都標「出發前再核對」。
- **新千歲機場航廈店舖（`js/ui-polish.js`）**：6/19 購物清單新增 8 張個別店舖卡（國內線 2F：北菓楼、LeTAO、きのとや、美瑛選果、Calbee+、スノーショップ、ANA FESTA；連絡施設 3F：ROYCE' Chocolate World），可用「國內線 2F／連絡施設 3F／國際線免稅」篩選。
- **快取與測試**：`dining-catalog.js?v=20261213r7`、`food-guide.js?v=20261213r61`、`ui-polish.js?v=20261213r10`，`sw.js` 升級至 `v145`；新增 `tests/sweets-latenight-airport-20261213.test.cjs`。

### 2026-12-13（七十八）｜補齊全站購物百貨與超市・便利商店外觀照片
- **43 項購物與超市外觀實景（`js/ui-polish.js`、`css/ui-polish.css`）**：為「當日逛街・百貨清單（`SHOP_CATALOG` 全 26 項）」、「札幌市區百貨購物選擇（`#sapporo-shopping` 全 10 館）」與「今晚住宿旁的超市・便利商店（`GROCERY_CATALOG` 全 17 間）」統一補上 Wikimedia Commons 建築／門市外觀照片、作者與授權來源連結（連鎖超商／超市若非同分店均如實標註「非指定分店」），並加入滿版容器裁切、圖片載入失敗備援與列印隱藏設定。
- **PWA 圖片快取與測試（`index.html`、`sw.js`、`tests/ui-polish-20261211.test.cjs`）**：更新 `ui-polish.css?v=20261213p6`、`ui-polish.js?v=20261213r9`；`sw.js` 擴充支援 `upload.wikimedia.org` 圖片按需離線快取並升級至 `v144`，新增 43 項外觀覆蓋率測試。

### 2026-12-13（七十七）｜更新「支付優惠」全面對齊 2027 年 6 月效期，移除 2026 年底到期舊表
- **信用卡與商店券鎖定 2027/06 有效方案（`index.html`、`css/payment.css`）**：移除只到 `2026/12/31` 或 `2027 Q1` 的過期清單，改列官方已公告涵蓋 `2027/06/11–06/19` 的 6 項信用卡優惠——`台新 Richart 卡「玩旅刷」最高 3.3% 無上限`（至 `2027/12/31`）、`台新日圓雙幣卡 2.5% 無上限`（至 `2027/12/31`）、`聯邦 LINE Bank 聯名卡 2.5% 無上限`（至 `2027/07/31`）、`Visa Select 藥妝・電器回饋 ¥2,000`（至 `2027/08/14`）、`JCB × 札幌藥妝最高 7% OFF`（至 `2027/09/30`）與 `JCB × ORIX 租車 9 折`（至 `2027/06/30`）；並將國泰 CUBE「趣旅行」修正歸入 2027 新檔期追蹤（原連結為旅日優惠券專區效期，卡片 3.3% 權益待 2027 公告）。商店券補齊 `Alpen / Sports DEPO 5% OFF`（至 `2027/12/31`）與 `玉山 × 三井 Outlet 札幌北廣島最高 10% OFF＋¥500 購物券`（至 `2027/06/30`），卡片與優惠券網格調整為桌面版 3×2 對齊（`payment.css?v=20261213b`）。
- **行動支付與刷卡策略改以 2027 Q2（4–6 月）為基準（`index.html`）**：移除 `2026 Q4 公告` 的過期回饋表，獨立標出卡端權益已公告至 `2027/12/31` 的 `台新 Pay+ × Richart「Pay 著刷」最高 3.8%`，各台灣錢包改列 2027/6 跨境扣款綁定規則與 `2027/04 初` Q2 檔期查核點，並同步更新刷卡策略與行前追蹤時程。
- **快取與測試（`sw.js`、`tests/payment-2027-20261213.test.cjs`、`tests/ui-polish-20261211.test.cjs`）**：`sw.js` 升級至 `v143`，並新增斷言確保 `#payment-2027` 不再出現 `2026/12/31` 或 `2026 Q4` 過期內容。

### 2026-12-13（七十六）｜將「北海道特產總覽」融合進每日行程的當日特產
- **移除重複總覽區塊、統一歸入當日特產（`index.html`、`js/food-guide.js`、`js/ui-polish.js`）**：移除獨立的「北海道特產總覽」（`#food-guide`／`#hub-tabs` 與主選單「名產總覽」錨點），將白色戀人（`s1`）、MARUSEI 奶油葡萄夾心餅（`s2`）與 ROYCE' 生巧克力（`s4`）及其保冷／保存提醒完整融合進每日行程「購物・百貨與特產 → 當日北海道特產（`#dd-gifts-collection`）」；「札幌市區百貨購物選擇（`#sapporo-shopping`）」改為直接展開呈現，舊 `#food-guide` hash 自動導向當日特產分頁。
- **每日特產排序與機場日補齊（`js/food-guide.js`）**：修正 `s1`–`s4` 順買日期提示以對齊 6/11–6/19 九日行程，於札幌日（6/11、6/12、6/17、6/18）與返台日（6/19 新千歲機場國內線 2F／國際線免稅店）依當日動線呈現，並新增當日特產項數標示（`#dd-count-gifts`）。
- **快取與測試（`index.html`、`sw.js`、`tests/ui-polish-20261211.test.cjs`）**：更新 `food-guide.js?v=20261213r60`、`ui-polish.js?v=20261213r8`，`sw.js` 快取升級至 `v142`。

### 2026-12-13（七十五）｜6/15 早餐將 Hotel Munin Furano 替換為「Fenix / Moku Furano」
- **早餐替換與照片共用（`js/food-guide.js`、`index.html`、`sw.js`）**：移除非住客規則未明的 `bf13`（Hotel Munin Furano），改為北之峰步行 8 分鐘的 `bf14`（Fenix Restaurant and Bar / Moku Furano 早餐 07:00–11:00）並共用 `fenixMokuFurano.jpg`（`food-guide.js?v=20261213r59`），`sw.js` 升級至 `v141`。至此全站所有餐飲與伴手禮均已補齊實拍照片。

### 2026-12-13（七十四）｜補上「丼ふらの（Don Furano）」實拍照片
- **補圖與快取更新（`assets/photos/restaurants/donFurano.jpg`、`js/food-guide.js`、`index.html`、`sw.js`）**：將使用者提供的「丼ふらの」和牛丼實拍存為 `donFurano.jpg` 並綁定至 `furanoDonFurano`（`food-guide.js?v=20261213r58`），`sw.js` 預快取補入該圖並升級至 `v140`。

### 2026-12-13（七十三）｜補上「Kitchen Farm F's gate」實拍照片
- **補圖與快取更新（`assets/photos/restaurants/kitchenFarmFsGateFurano.jpg`、`js/food-guide.js`、`index.html`、`sw.js`）**：將使用者提供的「Kitchen Farm F's gate」鐵板漢堡排實拍存為 `kitchenFarmFsGateFurano.jpg` 並綁定至 `furanoFsGate`（`food-guide.js?v=20261213r57`），`sw.js` 預快取補入該圖並升級至 `v139`。

### 2026-12-13（七十二）｜補上「Fenix Restaurant and Bar / Moku Furano」實拍照片
- **補圖與快取更新（`assets/photos/restaurants/fenixMokuFurano.jpg`、`js/food-guide.js`、`index.html`、`sw.js`）**：將使用者提供的「Fenix / Moku Furano」料理實拍存為 `fenixMokuFurano.jpg` 並綁定至 `furanoFenixMoku`（`food-guide.js?v=20261213r56`），`sw.js` 預快取補入該圖並升級至 `v138`。

### 2026-12-13（七十一）｜補上「EZO DINING KOKO」實拍照片
- **補圖與快取更新（`assets/photos/restaurants/ezoDiningKokoFurano.jpg`、`js/food-guide.js`、`index.html`、`sw.js`）**：將使用者提供的「EZO DINING KOKO」涮涮鍋實拍存為 `ezoDiningKokoFurano.jpg` 並綁定至 `furanoKoko`（`food-guide.js?v=20261213r55`），`sw.js` 預快取補入該圖並升級至 `v137`。

### 2026-12-13（七十）｜補上「炭焼処 きたぐに」實拍照片，並新增 4 間 HITOHANA 步行餐廳
- **補圖（`assets/photos/restaurants/kitaguniFuranoBreakfast.jpg`、`js/food-guide.js`）**：將使用者提供的「炭焼処 きたぐに」和朝食實拍存為 `kitaguniFuranoBreakfast.jpg` 並綁定至 `bf12`。
- **新增 4 間北之峰步行餐廳（`js/dining-catalog.js`）**：依使用者提供的步行距離清單查核營業時間後，將 `EZO DINING KOKO`（步行 3 分）、`Fenix Restaurant and Bar / Moku Furano`（步行 8 分）、`Kitchen Farm F's gate`（步行 6 分）與 `丼ふらの`（步行 7 分）加入 6/13–14 富良野午／晚餐候選（`dining-catalog.js?v=20261213r6`、`food-guide.js?v=20261213r54`）。
- **快取與測試（`index.html`、`sw.js`、`tests/ui-polish-20261211.test.cjs`）**：`sw.js` 預快取補入 `kitaguniFuranoBreakfast.jpg` 並升級至 `v136`。

### 2026-12-13（六十九）｜補上「高橋牧場 牛奶工房年輪蛋糕・起司塔」實拍照片
- **補圖與快取更新（`assets/photos/specialties/nisekoMilkKobo.jpg`、`js/food-guide.js`、`index.html`、`sw.js`）**：將使用者提供的二世谷高橋牧場起司塔實拍存為 `nisekoMilkKobo.jpg` 並綁定至 `gx-niseko-milk`（`food-guide.js?v=20261213r53`），`sw.js` 預快取補入該圖並升級至 `v135`；同步更新 `tests/specialty-photos.test.cjs`。（全站 25 項伴手禮／特產已全數補齊照片。）

### 2026-12-13（六十八）｜補上「わかさいも（若狹芋）洞爺湖名菓」實拍照片
- **補圖與快取更新（`assets/photos/specialties/wakasaimoToya.jpg`、`js/food-guide.js`、`index.html`、`sw.js`）**：將使用者提供的わかさいも商品實拍存為 `wakasaimoToya.jpg` 並綁定至 `gx-toya-wakasaimo`（`food-guide.js?v=20261213r52`），`sw.js` 預快取補入該圖並升級至 `v134`；同步更新 `tests/specialty-photos.test.cjs`。

### 2026-12-13（六十七）｜伴手禮「カンパーナ六花亭 富良野限定點心」共用既有實拍照片
- **共用綁定與快取更新（`js/food-guide.js`、`index.html`、`sw.js`）**：將既有 `campanaRokkateiFurano.webp` 一併綁定至伴手禮 `gx-furano-rokkatei`（`food-guide.js?v=20261213r51`），`sw.js` 升級至 `v133`。

### 2026-12-13（六十六）｜補上「富良野薰衣草精油與香氛袋」實拍照片
- **補圖與快取更新（`assets/photos/specialties/furanoLavenderOil.jpg`、`js/food-guide.js`、`index.html`、`sw.js`）**：將使用者提供的富良野薰衣草精油實拍存為 `furanoLavenderOil.jpg` 並綁定至 `gx-furano`（`food-guide.js?v=20261213r50`），`sw.js` 預快取補入該圖並升級至 `v132`；同步更新 `tests/specialty-photos.test.cjs`。

### 2026-12-13（六十五）｜補上「洞爺湖萬世閣 館內晚餐」實拍照片
- **補圖與快取更新（`assets/photos/restaurants/toyaManseikakuDinner.jpg`、`js/food-guide.js`、`index.html`、`sw.js`）**：將使用者提供的洞爺湖萬世閣晚餐自助餐點實拍存為 `toyaManseikakuDinner.jpg` 並綁定至 `toyaManseikakuDinner`（`food-guide.js?v=20261213r49`），`sw.js` 預快取補入該圖並升級至 `v131`。

### 2026-12-13（六十四）｜將「サイロ展望台」移出早餐美食清單，僅保留於特產／伴手禮
- **餐飲分類調整（`js/food-guide.js`、`index.html`、`sw.js`）**：從早餐資料與輪替移除 `bt4`（サイロ展望台），僅保留伴手禮 `gx-toya-silo`；6/16（Day 5）早餐第 3 備選補入札幌參考 `b9`（`food-guide.js?v=20261213r48`），`sw.js` 升級至 `v130`。

### 2026-12-13（六十三）｜補上「RONIN Coffee（富良野北之峰）」實拍照片
- **補圖與快取更新（`assets/photos/restaurants/roninCoffeeFurano.jpg`、`js/food-guide.js`、`index.html`、`sw.js`）**：將使用者提供的「RONIN Coffee」咖啡與三明治實拍存為 `roninCoffeeFurano.jpg` 並綁定至 `bf9`（`food-guide.js?v=20261213r47`），`sw.js` 預快取補入該圖並升級至 `v129`。

### 2026-12-13（六十二）｜補上「美瑛選果・美瑛町店」實拍照片
- **補圖與快取更新（`assets/photos/restaurants/bieiSenkaBiei.jpg`、`js/food-guide.js`、`index.html`、`sw.js`）**：將使用者提供的美瑛選果玉米麵包實拍存為 `bieiSenkaBiei.jpg` 並綁定至 `bf8`（晨間麵包輕食）與 `gx-biei`（美瑛小麥餅乾與農產點心）（`food-guide.js?v=20261213r46`），`sw.js` 預快取補入該圖並升級至 `v128`。

### 2026-12-13（六十一）｜補上「キッチン EVELSA（Concierge Furano 早餐）」實拍照片
- **補圖與快取更新（`assets/photos/restaurants/kitchenEvelsaFurano.jpg`、`js/food-guide.js`、`index.html`、`sw.js`）**：將使用者提供的「キッチン EVELSA」早餐實拍存為 `kitchenEvelsaFurano.jpg` 並綁定至 `bf10`（`food-guide.js?v=20261213r45`），`sw.js` 預快取補入該圖並升級至 `v127`。

### 2026-12-13（六十）｜修正 6/15（Day 4）富良野早餐卡片誤標「此為札幌市區參考」
- **早餐備註邏輯（`js/food-guide.js`）**：6/15 早晨從富良野 HITOHANA 出發南下洞爺湖，Day 4 區域清單僅列目的地（洞爺湖／登別／支笏湖），導致富良野早餐候選（`bf11`、`bf12`、`bf13`）誤觸發「此為札幌市區參考」前綴。現排除 `ctx.day===4 && candidate.zone==='furano'` 的誤標。
- **快取與測試（`index.html`、`sw.js`、`tests/ui-polish-20261211.test.cjs`）**：更新 `food-guide.js` 版本至 `20261213r44`、`sw.js` 快取升至 `v126`。

### 2026-12-13（五十九）｜補上「新富良野プリンスホテル 朝食ブッフェ」實拍照片
- **餐廳實拍（`assets/photos/restaurants/newFuranoPrinceBreakfast.webp`、`js/food-guide.js`）**：將使用者提供的「新富良野プリンスホテル 朝食ブッフェ」自助早餐照片轉存為 WebP（739×415），並綁定至 `bf11`（`USER_RESTAURANT_PHOTOS.bf11`）。
- **快取與測試（`index.html`、`sw.js`、`tests/ui-polish-20261211.test.cjs`）**：將照片加入 `PHOTO_PRECACHE`，更新 `food-guide.js` 版本至 `20261213r43`、`sw.js` 快取升至 `v125`。

### 2026-12-13（五十八）｜補上「洞爺湖萬世閣 飯店早餐」實拍照片
- **餐廳實拍（`assets/photos/restaurants/toyaManseikakuBreakfast.webp`、`js/food-guide.js`）**：將使用者提供的「洞爺湖萬世閣 飯店早餐」實拍照片轉存為 WebP（640×480），並綁定至 `bt1`（`USER_RESTAURANT_PHOTOS.bt1`）。
- **快取與測試（`index.html`、`sw.js`、`tests/ui-polish-20261211.test.cjs`）**：將照片加入 `PHOTO_PRECACHE`，更新 `food-guide.js` 版本至 `20261213r42`、`sw.js` 快取升至 `v124`。

### 2026-12-13（五十七）｜新增「サイロ展望台（洞爺湖 Silo Observatory）」伴手禮項目與實拍照片
- **伴手禮資料與實拍（`assets/photos/restaurants/siloObservatoryToyako.webp`、`js/food-guide.js`）**：依使用者指正於 `EXTRA_GIFTS` 與 `SHOP_HOURS` 新增 `gx-toya-silo`（6/15–16 洞爺湖伴手禮，同時保留早餐 `bt4` 以維持每日至少 3 項早餐覆蓋）；將牛奶罐裝北海道牛乳飴照片轉存為 WebP（863×575）並綁定至 `USER_RESTAURANT_PHOTOS['gx-toya-silo']`。
- **快取與測試（`index.html`、`sw.js`、`tests/ui-polish-20261211.test.cjs`）**：將照片加入 `PHOTO_PRECACHE`，更新 `food-guide.js` 版本至 `20261213r41`、`sw.js` 快取升至 `v123`。

### 2026-12-13（五十六）｜補上「OMO5 Otaru 館內早餐」實拍照片
- **餐廳實拍（`assets/photos/restaurants/omo5OtaruBreakfast.webp`、`js/food-guide.js`）**：將使用者提供的「OMO5 Otaru 館內早餐」自助早餐照片轉存為 WebP（1024×537），並綁定至 `bo1`（`USER_RESTAURANT_PHOTOS.bo1`）。
- **快取與測試（`index.html`、`sw.js`、`tests/ui-polish-20261211.test.cjs`）**：將照片加入 `PHOTO_PRECACHE`，更新 `food-guide.js` 版本至 `20261213r40`、`sw.js` 快取升至 `v122`。

### 2026-12-13（五十五）｜補上「味処たけだ」實拍照片
- **餐廳實拍（`assets/photos/restaurants/ajidokoroTakedaOtaru.webp`、`js/food-guide.js`）**：將使用者提供的「味処たけだ」鮭魚生魚片蓋飯照片轉存為 WebP（640×360），並綁定至 `bo3`（`USER_RESTAURANT_PHOTOS.bo3`）。
- **快取與測試（`index.html`、`sw.js`、`tests/ui-polish-20261211.test.cjs`）**：將照片加入 `PHOTO_PRECACHE`，更新 `food-guide.js` 版本至 `20261213r39`、`sw.js` 快取升至 `v121`。

### 2026-12-13（五十四）｜更新「北のどんぶり屋 滝波食堂」實拍照片
- **餐廳實拍（`assets/photos/restaurants/takinamiShokudo.webp`、`js/food-guide.js`）**：將使用者提供的「北のどんぶり屋 滝波食堂」海膽／鮭魚卵海鮮丼實拍照片轉存為 WebP（640×360）覆蓋更新 `takinamiShokudo.webp`（原已綁定 `otaruSankaku`），並補綁定至早餐項目 `bo2`（`USER_RESTAURANT_PHOTOS.bo2`）。
- **快取與測試（`index.html`、`sw.js`、`tests/ui-polish-20261211.test.cjs`）**：更新 `food-guide.js` 版本至 `20261213r38`、`sw.js` 快取升至 `v120`（`takinamiShokudo.webp` 已於 `PHOTO_PRECACHE` 中）。

### 2026-12-13（五十三）｜補上「ピザショップ MANDRIANO」實拍照片
- **餐廳實拍（`assets/photos/restaurants/mandrianoNiseko.webp`、`js/food-guide.js`）**：將使用者提供的「ピザショップ MANDRIANO」窯烤起司披薩照片轉存為 WebP，並綁定至 `nisekoMandriano`（`USER_RESTAURANT_PHOTOS.nisekoMandriano`）。
- **快取與測試（`index.html`、`sw.js`、`tests/ui-polish-20261211.test.cjs`）**：將照片加入 `PHOTO_PRECACHE`，更新 `food-guide.js` 版本至 `20261213r37`、`sw.js` 快取升至 `v119`。

### 2026-12-13（五十二）｜補上「レストラン PRATIVO」實拍照片
- **餐廳實拍（`assets/photos/restaurants/prativoNiseko.webp`、`js/food-guide.js`）**：將使用者提供的「レストラン PRATIVO」料理照片轉存為 WebP，並綁定至 `nisekoPrativo`（`USER_RESTAURANT_PHOTOS.nisekoPrativo`）。
- **快取與測試（`index.html`、`sw.js`、`tests/ui-polish-20261211.test.cjs`）**：將照片加入 `PHOTO_PRECACHE`，更新 `food-guide.js` 版本至 `20261213r36`、`sw.js` 快取升至 `v118`。

### 2026-12-13（五十一）｜補上「レークヒル・ファーム (Lake Hill Farm)」實拍照片
- **實拍照片（`assets/photos/restaurants/lakeHillFarmToyako.webp`、`js/food-guide.js`）**：將使用者提供的「レークヒル・ファーム」義式冰淇淋照片轉存為 WebP，並綁定至 `bt3`（早餐）與 `gx-toya-lakehill`（特產）。
- **快取與測試（`index.html`、`sw.js`、`tests/ui-polish-20261211.test.cjs`）**：將照片加入 `PHOTO_PRECACHE`，更新 `food-guide.js` 版本至 `20261213r35`、`sw.js` 快取升至 `v117`。

### 2026-12-13（五十）｜6/15 洞爺湖加入洞爺站旁超市

- **`js/ui-polish.js`**：溫泉街內沒有超市，加入最近的「Aマート とうや湖店」（洞爺湖町旭町30-3，車程約 10–12 分，10:00–19:00）。依使用者要求列為 10 分車程上限的唯一例外（`farException`）。
- `sw.js` 快取 `v116`。

### 2026-12-13（四十九）｜新增「超市・便利商店」分頁、Alpen 點位、修正兩個捲動

- **「超市・便利商店」分頁（`index.html`、`js/ui-polish.js`、`css/ui-polish.css`）**：當日探索新增第 3 個分頁。每晚住宿旁的超市／超商都列出地址、營業時間、步行或車程分鐘數與地圖定位。範圍：城市步行 20 分內、自駕地區車程 10 分內。住宿：THE GATE HOTEL 札幌、HITOHANA、洞爺湖萬世閣、OMO5 小樽；另列 6/15 由仁 PA 沿途補給。
- **美食只留餐廳（`js/food-guide.js`）**：Seicomart 富良野／洞爺湖、HITOHANA 房內早餐、PA 輕食移出早餐。6/15 改列新富良野王子飯店自助早餐、炭焼処 きたぐに、Hotel Munin Furano（非住客可否用餐需出發前確認）；6/16 加入サイロ展望台。
- **Alpen 點位（`js/ui-polish.js` 購物分頁）**：旭川永山（旭川取車才順路）、千歲（6/15）、小樽（6/16）、宮の沢（6/17）、光星與札幌月寒旗艦店（6/18）。富良野、美瑛、洞爺、二世谷、積丹沒有門市。
- **捲動修正**：點「收起精選」會回到餐期分頁（特產回到特產標題）；點「← 前一天／下一天 →」會回到 `#days`。
- **修正「購物・百貨與特產」永遠顯示 6/11 清單（`js/app.js`）**：`state` 是頂層 `const`，`window.state` 讀不到，導致每日購物清單不跟著換日。現在公開為 `window.state`，購物與超市清單都會跟著選定日期更新。
- `sw.js` 快取 `v115`；新增 `tests/grocery-alpen-scroll-20261213.test.cjs`。

### 2026-12-13（四十八）｜新增「2027 年 6 月・北海道支付優惠」

- **新區塊 `#payment-2027`（`index.html`、`css/payment.css`、`js/ui-polish.js`）**：導覽列加「支付優惠」。分三個分頁：信用卡與商店券、行動支付 PayPay、刷卡策略與追蹤。參考 `kyushu-travel-map` 的支付頁內容架構，視覺沿用 Backroads 森林綠、赤陶色與米白底。
- **狀態分三級**：確定適用（期間涵蓋 6/11–6/19）、6 月未涵蓋、尚未公告。行動支付 2027 年 4–6 月方案尚未公告，表格只列 2026 Q4 參考值。
- `sw.js` 快取 `v114`；新增 `tests/payment-2027-20261213.test.cjs`。

### 2026-12-13（四十七）｜補上「仙堂庵 (Sendoan)」實拍照片
- **餐廳實拍（`assets/photos/restaurants/sendoanToyako.webp`、`js/food-guide.js`）**：將使用者提供的「仙堂庵」帆立貝料理照片轉存為 WebP，並綁定至 `toyaSendoan`（`USER_RESTAURANT_PHOTOS.toyaSendoan`）。
- **快取與測試（`index.html`、`sw.js`、`tests/ui-polish-20261211.test.cjs`）**：將照片加入 `PHOTO_PRECACHE`，更新 `food-guide.js` 版本至 `20261213r33`、`sw.js` 快取升至 `v113`。

### 2026-12-13（四十六）｜補上「望羊蹄 (Boyotei)」實拍照片
- **餐廳實拍（`assets/photos/restaurants/boyoteiToyako.webp`、`js/food-guide.js`）**：將使用者提供的「望羊蹄」漢堡排照片轉存為 WebP，並綁定至 `toyaBoyotei`（`USER_RESTAURANT_PHOTOS.toyaBoyotei`）。
- **快取與測試（`index.html`、`sw.js`、`tests/ui-polish-20261211.test.cjs`）**：將照片加入 `PHOTO_PRECACHE`，更新 `food-guide.js` 版本至 `20261213r32`、`sw.js` 快取升至 `v112`。

### 2026-12-13（四十五）｜補上「ジンギスカン まさじん (MASAJIN)」實拍照片
- **餐廳實拍（`assets/photos/restaurants/masajinFurano.webp`、`js/food-guide.js`）**：將使用者提供的「ジンギスカン まさじん」成吉思汗烤羊肉照片轉存為 WebP，並綁定至 `furanoMasajin`（`USER_RESTAURANT_PHOTOS.furanoMasajin`）。
- **快取與測試（`index.html`、`sw.js`、`tests/ui-polish-20261211.test.cjs`）**：將照片加入 `PHOTO_PRECACHE`，更新 `food-guide.js` 版本至 `20261213r31`、`sw.js` 快取升至 `v111`。

### 2026-12-13（四十四）｜補上「居酒屋キッチン 鈴喜福太朗」實拍照片
- **餐廳實拍（`assets/photos/restaurants/suzukifukutaroFurano.webp`、`js/food-guide.js`）**：將使用者提供的「居酒屋キッチン 鈴喜福太朗」壽司與拼盤照片轉存為 WebP，並綁定至 `furanoSuzukifukutaro`（`USER_RESTAURANT_PHOTOS.furanoSuzukifukutaro`）。
- **快取與測試（`index.html`、`sw.js`、`tests/ui-polish-20261211.test.cjs`）**：將照片加入 `PHOTO_PRECACHE`，更新 `food-guide.js` 版本至 `20261213r30`、`sw.js` 快取升至 `v110`。

### 2026-12-13（四十三）｜補上「千成 (Sennari)」實拍照片
- **餐廳實拍（`assets/photos/restaurants/sennariFurano.webp`、`js/food-guide.js`）**：將使用者提供的「千成 (Sennari)」照片轉存為 WebP，並綁定至 `furanoSennari`（`USER_RESTAURANT_PHOTOS.furanoSennari`）。
- **快取與測試（`index.html`、`sw.js`、`tests/ui-polish-20261211.test.cjs`）**：將照片加入 `PHOTO_PRECACHE`，更新 `food-guide.js` 版本至 `20261213r29`、`sw.js` 快取升至 `v109`。

### 2026-12-13（四十二）｜補上「炉ばた (Robata)」實拍照片
- **餐廳實拍（`assets/photos/restaurants/robataFurano.webp`、`js/food-guide.js`）**：將使用者提供的「炉ばた (Robata)」爐端燒照片轉存為 WebP，並綁定至 `furanoRobata`（`USER_RESTAURANT_PHOTOS.furanoRobata`）。
- **快取與測試（`index.html`、`sw.js`、`tests/ui-polish-20261211.test.cjs`）**：將照片加入 `PHOTO_PRECACHE`，更新 `food-guide.js` 版本至 `20261213r28`、`sw.js` 快取升至 `v108`。

### 2026-12-13（四十一）｜補上「焼肉 まんぐう (Mangoo)」實拍照片
- **餐廳實拍（`assets/photos/restaurants/yakinikuMangooFurano.webp`、`js/food-guide.js`）**：將使用者提供的「焼肉 まんぐう (Mangoo)」和牛燒肉照片轉存為 WebP，並綁定至 `furanoMangoo`（`USER_RESTAURANT_PHOTOS.furanoMangoo`）。
- **快取與測試（`index.html`、`sw.js`、`tests/ui-polish-20261211.test.cjs`）**：將照片加入 `PHOTO_PRECACHE`，更新 `food-guide.js` 版本至 `20261213r27`、`sw.js` 快取升至 `v107`。

### 2026-12-13（四十）｜移除「7-ELEVEN 富良野北の峰店」並改列「キッチン EVELSA」
- **早餐調整（`js/food-guide.js`）**：依使用者指示刪除 `bf7`（`7-ELEVEN 富良野北の峰店`），改補富良野市區 `07:30` 開門的 `bf10`（`キッチン EVELSA（Concierge Furano 早餐）`）。
- **快取與測試（`index.html`、`sw.js`、`tests/ui-polish-20261211.test.cjs`）**：更新 `food-guide.js` 版本至 `20261213r26`、`sw.js` 快取升至 `v106`。

### 2026-12-13（三十九）｜清理已閉店／休業之富良野餐廳
- **移除 4 間已閉店／休業店家（`js/dining-catalog.js`、`js/food-guide.js`）**：經查核後刪除 `furanoTubas`（`農場廚房 Tuba's`，2019/7 閉店）、`furanoYamadori`（`炭焼倶楽部 やまどり`，閉店）、`furanoKobayashi`（`法式餐廳 小林先生的店`，閉店）、`furanoNord`（`Restaurant Nord`，一時休業中），並移除 `tubasFarmKitchenFurano.webp` 與 `nordFurano.webp`。
- **快取與測試（`index.html`、`sw.js`、`tests/ui-polish-20261211.test.cjs`）**：更新 `dining-catalog.js` 至 `20261213r5`、`food-guide.js` 至 `20261213r25`、`sw.js` 快取升至 `v105`。

### 2026-12-13（三十八）｜移除已歇業富良野早餐佔位並改列「RONIN Coffee」
- **早餐調整（`js/food-guide.js`）**：移除 `bf3`（`富良野市區麵包店・咖啡輕食（北之峰／站前）`），改補北之峰町實際早開的 `bf9`（`RONIN Coffee（富良野北之峰）`，07:00–14:00 營業）。
- **快取與測試（`index.html`、`sw.js`、`tests/ui-polish-20261211.test.cjs`）**：更新 `food-guide.js` 版本至 `20261213r24`、`sw.js` 快取升至 `v104`。

### 2026-12-13（三十七）｜將「フラノマルシェ」移出早餐並補上購物卡片實拍照片
- **早餐調整（`js/food-guide.js`）**：移除誤放於早餐的 `bf2`（`フラノマルシェ 晨間採買／麵包輕食`，10:00 才營業），改補 6/14 順路的 `bf8`（`美瑛選果・美瑛町店（晨間麵包輕食）`，09:00 開門）。
- **購物卡片實拍（`assets/photos/specialties/furanoMarche.webp`、`js/ui-polish.js`）**：將使用者提供的「フラノマルシェ」照片轉存為 WebP，並綁定至「購物・百貨與特產」分頁中的 `Furano Marche（富良野マルシェ）` 購物卡片。
- **快取與測試（`index.html`、`sw.js`、`tests/ui-polish-20261211.test.cjs`）**：將照片加入 `PHOTO_PRECACHE`，更新 `food-guide.js` 至 `20261213r23`、`ui-polish.js` 至 `20261213r4`、`sw.js` 快取升至 `v103`。

### 2026-12-13（三十六）｜移除「HITOHANA 飯店早餐」
- **早餐清單（`js/food-guide.js`）**：依使用者指示刪除 `bf1`（`HITOHANA 飯店早餐（入住加購）`），並於 6/14（`Day 3`）補上北之峰町住宿旁的 `bf7`（`7-ELEVEN 富良野北の峰店（咖啡・三明治輕食）`）維持每日至少三間早餐候選。
- **快取與測試（`index.html`、`sw.js`、`tests/ui-polish-20261211.test.cjs`）**：更新 `food-guide.js` 版本至 `20261213r22`、`sw.js` 快取升至 `v102`。

### 2026-12-13（三十五）｜補上「珈琲 森の時計（森之時計）」實拍照片
- **餐廳實拍（`assets/photos/restaurants/moriNoTokeiFurano.webp`、`js/food-guide.js`）**：將使用者提供的「珈琲 森の時計」手磨咖啡照片轉存為 WebP，並綁定至 `furanoMorinotokei`（`USER_RESTAURANT_PHOTOS.furanoMorinotokei`）。
- **快取與測試（`index.html`、`sw.js`、`tests/ui-polish-20261211.test.cjs`）**：將照片加入 `PHOTO_PRECACHE`，更新 `food-guide.js` 版本至 `20261213r21`、`sw.js` 快取升至 `v101`。

### 2026-12-13（三十四）｜補上「Restaurant Nord」實拍照片
- **餐廳實拍（`assets/photos/restaurants/nordFurano.webp`、`js/food-guide.js`）**：將使用者提供的「Restaurant Nord」洋食料理照片轉存為 WebP，並綁定至 `furanoNord`（`USER_RESTAURANT_PHOTOS.furanoNord`）。
- **快取與測試（`index.html`、`sw.js`、`tests/ui-polish-20261211.test.cjs`）**：將照片加入 `PHOTO_PRECACHE`，更新 `food-guide.js` 版本至 `20261213r20`、`sw.js` 快取升至 `v100`。

### 2026-12-13（三十三）｜補上「富良野ラーメン 彩玄」實拍照片
- **餐廳實拍（`assets/photos/restaurants/saigenRamenFurano.webp`、`js/food-guide.js`）**：將使用者提供的「富良野ラーメン 彩玄」拉麵照片轉存為 WebP，並綁定至 `furanoSaigen`（`USER_RESTAURANT_PHOTOS.furanoSaigen`）。
- **快取與測試（`index.html`、`sw.js`、`tests/ui-polish-20261211.test.cjs`）**：將照片加入 `PHOTO_PRECACHE`，更新 `food-guide.js` 版本至 `20261213r19`、`sw.js` 快取升至 `v99`。

### 2026-12-13（三十二）｜補上「農場廚房 Tuba's」實拍照片
- **餐廳實拍（`assets/photos/restaurants/tubasFarmKitchenFurano.webp`、`js/food-guide.js`）**：將使用者提供的「農場廚房 Tuba's」鐵鍋洋食料理照片轉存為 WebP，並綁定至 `furanoTubas`（`USER_RESTAURANT_PHOTOS.furanoTubas`）。
- **快取與測試（`index.html`、`sw.js`、`tests/ui-polish-20261211.test.cjs`）**：將照片加入 `PHOTO_PRECACHE`，更新 `food-guide.js` 版本至 `20261213r18`、`sw.js` 快取升至 `v98`。

### 2026-12-13（三十一）｜移除「キッチン ココフラ (KITCHEN COCO-FURA)」
- **美食清單（`js/dining-catalog.js`）**：依使用者指示刪除 `furanoCocofura`（`キッチン ココフラ`）及其於 `2A`、`3A` 午晚餐清單中的項目。
- **快取與測試（`index.html`、`sw.js`、`tests/ui-polish-20261211.test.cjs`）**：更新 `dining-catalog.js` 版本至 `20261213r4`、`sw.js` 快取升至 `v97`。

### 2026-12-13（三十）｜補上「てっぱん・お好み焼 まさ屋 (MASA屋)」實拍照片
- **餐廳實拍（`assets/photos/restaurants/masayaOkonomiyakiFurano.webp`、`js/food-guide.js`）**：將使用者提供的「てっぱん・お好み焼 まさ屋 (MASA屋)」御好燒照片轉存為 WebP，並綁定至 `furanoMasaya`（`USER_RESTAURANT_PHOTOS.furanoMasaya`）。
- **快取與測試（`index.html`、`sw.js`、`tests/ui-polish-20261211.test.cjs`）**：將照片加入 `PHOTO_PRECACHE`，更新 `food-guide.js` 版本至 `20261213r17`、`sw.js` 快取升至 `v96`。

### 2026-12-13（二十九）｜補上「ふらのワインハウス（富良野葡萄酒屋）」實拍照片
- **餐廳實拍（`assets/photos/restaurants/furanoWineHouse.webp`、`js/food-guide.js`）**：將使用者提供的「ふらのワインハウス（富良野葡萄酒屋）」橡木桶與富良野葡萄酒照片轉存為 WebP，並綁定至 `furanoWinehouse`（`USER_RESTAURANT_PHOTOS.furanoWinehouse`）。
- **快取與測試（`index.html`、`sw.js`、`tests/ui-polish-20261211.test.cjs`）**：將照片加入 `PHOTO_PRECACHE`，更新 `food-guide.js` 版本至 `20261213r16`、`sw.js` 快取升至 `v95`。

### 2026-12-13（二十八）｜補上「富良野起司工房 ピッツァ工房」實拍照片
- **餐廳實拍（`assets/photos/restaurants/furanoCheesePizza.webp`、`js/food-guide.js`）**：將使用者提供的「富良野起司工房 ピッツァ工房」窯烤披薩照片轉存為 WebP，並綁定至 `furanoPizza`（`USER_RESTAURANT_PHOTOS.furanoPizza`）。
- **快取與測試（`index.html`、`sw.js`、`tests/ui-polish-20261211.test.cjs`）**：將照片加入 `PHOTO_PRECACHE`，更新 `food-guide.js` 版本至 `20261213r15`、`sw.js` 快取升至 `v94`。

### 2026-12-13（二十七）｜補上「カンパーナ六花亭」實拍照片
- **餐廳實拍（`assets/photos/restaurants/campanaRokkateiFurano.webp`、`js/food-guide.js`）**：將使用者提供的「カンパーナ六花亭」雪こん起司霜淇淋與甜點照片轉存為 WebP，並綁定至 `furanoCampana`（`USER_RESTAURANT_PHOTOS.furanoCampana`）。
- **快取與測試（`index.html`、`sw.js`、`tests/ui-polish-20261211.test.cjs`）**：將照片加入 `PHOTO_PRECACHE`，更新 `food-guide.js` 版本至 `20261213r14`、`sw.js` 快取升至 `v93`。

### 2026-12-13（二十六）｜補上「市場食堂」實拍照片
- **餐廳實拍（`assets/photos/restaurants/ichibaShokudoFurano.webp`、`js/food-guide.js`）**：將使用者提供的「市場食堂」海鮮丼定食照片轉存為 WebP，並綁定至 `furanoIchiba`（`USER_RESTAURANT_PHOTOS.furanoIchiba`）。
- **快取與測試（`index.html`、`sw.js`、`tests/ui-polish-20261211.test.cjs`）**：將照片加入 `PHOTO_PRECACHE`，更新 `food-guide.js` 版本至 `20261213r13`、`sw.js` 快取升至 `v92`。

### 2026-12-13（二十五）｜補上「回転寿司 トピカル (Topical)」實拍照片
- **餐廳實拍（`assets/photos/restaurants/topicalSushiFurano.webp`、`js/food-guide.js`）**：將使用者提供的「回転寿司 トピカル (Topical)」壽司照片轉存為 WebP，並綁定至 `furanoTopical`（`USER_RESTAURANT_PHOTOS.furanoTopical`）。
- **快取與測試（`index.html`、`sw.js`、`tests/ui-polish-20261211.test.cjs`）**：將照片加入 `PHOTO_PRECACHE`，更新 `food-guide.js` 版本至 `20261213r12`、`sw.js` 快取升至 `v91`。

### 2026-12-13（二十四）｜補上「富川製麵所 日の出店」實拍照片
- **餐廳實拍（`assets/photos/restaurants/tomikawaHinodeFurano.webp`、`js/food-guide.js`）**：將使用者提供的「富川製麵所 日の出店」拉麵照片轉存為 WebP，並綁定至 `furanoTomikawa`（`USER_RESTAURANT_PHOTOS.furanoTomikawa`）。
- **快取與測試（`index.html`、`sw.js`、`tests/ui-polish-20261211.test.cjs`）**：將照片加入 `PHOTO_PRECACHE`，更新 `food-guide.js` 版本至 `20261213r11`、`sw.js` 快取升至 `v90`。

### 2026-12-13（二十三）｜補上「ジャクソンビル moyuk SAPPORO 店」實拍照片
- **餐廳實拍（`assets/photos/restaurants/jacksonvilleMoyukSapporo.webp`、`js/food-guide.js`）**：將使用者提供的「ジャクソンビル moyuk SAPPORO 店」漢堡照片轉存為 WebP，並綁定至 `cityJacksonville`（`USER_RESTAURANT_PHOTOS.cityJacksonville`）。
- **快取與測試（`index.html`、`sw.js`、`tests/ui-polish-20261211.test.cjs`）**：將照片加入 `PHOTO_PRECACHE`，更新 `food-guide.js` 版本至 `20261213r10`、`sw.js` 快取升至 `v89`。

### 2026-12-13（二十二）｜補上「円山教授。」實拍照片
- **餐廳實拍（`assets/photos/restaurants/maruyamaKyojuCurry.webp`、`js/food-guide.js`）**：將使用者提供的「円山教授。」濃厚蝦高湯咖哩照片轉存為 WebP，並綁定至 `cityMaruyamaKyoju`（`USER_RESTAURANT_PHOTOS.cityMaruyamaKyoju`）。
- **快取與測試（`index.html`、`sw.js`、`tests/ui-polish-20261211.test.cjs`）**：將照片加入 `PHOTO_PRECACHE`，更新 `food-guide.js` 版本至 `20261213r9`、`sw.js` 快取升至 `v88`。

### 2026-12-13（二十一）｜補上「室蘭やきとり 鳥辰 狸小路店」實拍照片
- **餐廳實拍（`assets/photos/restaurants/toritatsuTanukikoji.webp`、`js/food-guide.js`）**：將使用者提供的「室蘭やきとり 鳥辰 狸小路店」燒鳥料理照片轉存為 WebP，並綁定至 `cityToritatsu`（`USER_RESTAURANT_PHOTOS.cityToritatsu`）。
- **快取與測試（`index.html`、`sw.js`、`tests/ui-polish-20261211.test.cjs`）**：將照片加入 `PHOTO_PRECACHE`，更新 `food-guide.js` 版本至 `20261213r8`、`sw.js` 快取升至 `v87`。

### 2026-12-13（二十）｜補上「鉄板ハンバーグ よしだや」實拍照片
- **餐廳實拍（`assets/photos/restaurants/yoshidayaTeppanHamburg.webp`、`js/food-guide.js`）**：將使用者提供的「鉄板ハンバーグ よしだや」漢堡排照片轉存為 WebP，並綁定至 `cityYoshidaya`（`USER_RESTAURANT_PHOTOS.cityYoshidaya`）。
- **快取與測試（`index.html`、`sw.js`、`tests/ui-polish-20261211.test.cjs`）**：將照片加入 `PHOTO_PRECACHE`，更新 `food-guide.js` 版本至 `20261213r7`、`sw.js` 快取升至 `v86`。

### 2026-12-13（十九）｜補上「カキ小屋 ルンゴカーニバル」實拍照片
- **餐廳實拍（`assets/photos/restaurants/lungoCarnivalTanukikoji.webp`、`js/food-guide.js`）**：將使用者提供的「カキ小屋 ルンゴカーニバル」生牡蠣照片轉存為 WebP，並綁定至 `cityLungo`（`USER_RESTAURANT_PHOTOS.cityLungo`）。
- **快取與測試（`index.html`、`sw.js`、`tests/ui-polish-20261211.test.cjs`）**：將照片加入 `PHOTO_PRECACHE`，更新 `food-guide.js` 版本至 `20261213r6`、`sw.js` 快取升至 `v85`。

### 2026-12-13（十八）｜補上「パフェ、珈琲、酒、佐藤 本店」實拍照片
- **餐廳實拍（`assets/photos/restaurants/parfaitSatoHonten.webp`、`js/food-guide.js`）**：將使用者提供的「パフェ、珈琲、酒、佐藤 本店」芭菲照片轉存為 WebP，並綁定至 `citySato`（`USER_RESTAURANT_PHOTOS.citySato`）。
- **快取與測試（`index.html`、`sw.js`、`tests/ui-polish-20261211.test.cjs`）**：將照片加入 `PHOTO_PRECACHE`，更新 `food-guide.js` 版本至 `20261213r5`、`sw.js` 快取升至 `v84`。

### 2026-12-13（十七）｜整體行程健檢補強與跨模組資料同步
- **每日行程與實務動線（`js/app.js`）**：
  - **6/12**：補充北海道神宮→`円山教授。` 搭計程車 5 分鐘直達，搶 11:00 第一輪入座。
  - **6/13**：主時間軸收斂為札幌站北口／東側取車（避開週日索朗祭交管，旭川取車移至備註）；提醒向 THE GATE HOTEL 確認跨日寄放 1–2 件大行李箱，並於 18:00 打烊前至 Furano Marche 買隔日早餐。
  - **6/15**：補齊洞爺湖溫泉街午餐與萬世閣一泊二食晚餐時段（銜接 20:45 煙火），備選建議優先單停登別地獄谷。
  - **6/16**：加入零繞路「筒倉展望台」短停；小樽拆為 `15:30–18:00` 先逛堺町通（18:00 前打烊）與 `18:00–20:30` 晚餐＋19:15 日落藍調運河夜景。
  - **6/17**：提前 08:00 出發搶週四營業海膽名店，回札幌先至飯店卸行李與旅伴再單人還車。
  - **6/19**：對齊 THE GATE HOTEL 官方 `11:00` 退房時間，並補上新千歲國內線 2F/3F 先採買用餐 → `13:15` 開櫃前後至國際線 3F 先做海關退稅確認再托運。
  - 移除 HITOHANA、OMO5、萬世閣飯店介紹過時的「非飯店實景」文字；預算每人 JR／地鐵預設由 NT$2,600 下修為 NT$1,200。
- **美食與伴手禮補齊（`js/dining-catalog.js`、`js/food-guide.js`、`js/ui-polish.js`）**：
  - 6/15 補入洞爺湖午餐（`望羊蹄`、`仙堂庵`）並移除 `zoneMap['4A']` 誤混入的札幌站區域，新增洞爺湖名菓 `わかさいも` 與 `Lake Hill Farm`。
  - 6/16 補入高橋牧場午餐 `PRATIVO` 與 `MANDRIANO` 及牛奶工房伴手禮，小樽週三公休店退至展開清單後段；6/17 週四有營業的 `食堂 鱗晃` 移至積丹第 2 名。
  - 6/13 富田農場伴手禮 `gx-furano` 與 `カンパーナ六花亭` 補齊至 3 項以上；校正 `Furano Marche`（18:00 打烊）、`千成`（17:00 起）與 `炉ばた`（週日休）營業資訊。
- **快取與測試（`index.html`、`sw.js`、`tests/`）**：`sw.js` 快取升至 `v83`；`tests/gifts-daily-coverage-20261104.test.cjs` 的 `dayPlanZones` 對齊實際 `zoneMap`。

### 2026-12-13（十六）｜新增 23 間札幌／富良野餐廳＋修正外宿早餐／晚餐位置錯置與分頁顯示錯誤
- **新增 23 間餐廳（`js/dining-catalog.js`）**：
  - 來自 3 支 IG Reels 的札幌 4 間：`カキ小屋 ルンゴカーニバル`（狸小路）、`パフェ、珈琲、酒、佐藤 本店`（大通夜芭菲）、`ジャクソンビル moyuk SAPPORO 店`、`室蘭やきとり 鳥辰 狸小路店`，排入 6/11、6/12、6/17 晚與 6/18。
  - 來自娜塔蝦與 Savor Japan 文章的富良野 19 間：`焼肉 まんぐう`、`回転寿司 トピカル`、`富川製麵所 日の出店`、`炉ばた`、`富良野起司工房 ピッツァ工房`、`市場食堂`、`カンパーナ六花亭`、`珈琲 森の時計`、`まさじん`、`炭焼倶楽部 やまどり`、`鈴喜福太朗`、`農場廚房 Tuba's`、`ふらのワインハウス`、`富良野ラーメン 彩玄`、`Restaurant Nord`、`法式餐廳 小林先生的店`、`千成`、`まさ屋`、`KITCHEN COCO-FURA`，排入 6/13、6/14。
- **修正外宿城市錯置（`js/food-guide.js`、`js/dining-catalog.js`）**：
  - 6/14–6/15 富良野、6/16 洞爺湖、6/17 小樽改顯示各城市當地早餐候選（`bf1`–`bf6`、`bt1`–`bt3`、`bo1`–`bo3`），不再顯示札幌早餐。
  - 移除 6/14 誤排的支笏湖餐廳，並移除 6/15 洞爺湖晚餐誤排的札幌薄野餐廳（改為洞爺湖萬世閣一泊二食與溫泉街 `望羊蹄`、`仙堂庵`）。
- **修正早午晚分頁錯亂（`js/food-guide.js`、`js/ui-polish.js`）**：`draw()` 依目前選中分頁隱藏非作用中的餐期區塊，修正切到「晚餐」卻仍顯示「早餐」卡片的問題。
- **快取與測試（`index.html`、`sw.js`、`tests/`）**：更新資源版本並升級 `sw.js` 快取至 `v82`；`tabelog-links.test.cjs` 允許新加入店家使用內建食べログ搜尋連結。

### 2026-12-13（十五）｜補上「神宮の梅」實拍照片
- **伴手禮實拍（`assets/photos/specialties/神宮の梅.webp`、`js/food-guide.js`）**：將使用者提供的北海道神宮限定梅酒「神宮の梅」照片轉存為 WebP，並綁定至 `s14`（`USER_SPECIALTY_PHOTOS`）。
- **快取與測試（`index.html`、`sw.js`、`tests/ui-polish-20261211.test.cjs`）**：將照片加入 `PHOTO_PRECACHE`，更新 `food-guide.js` 版本至 `20261213r2`、`sw.js` 快取升至 `v81`。

### 2026-12-13（十四）｜6/13–6/16 行程改版
- **6/13 札幌取車・富田農場・HITOHANA**：主案在札幌取車，直接開往富田農場（133 km，約 2 小時 15 分），6/17 同店還車，不用付異地還車費。原本的「JR 到旭川取車」保留為方式二（57 km，約 1 小時 10 分，要付異地還車費）。
- **6/14 美瑛・四季彩之丘・青池・白鬚瀑布**：從富良野來回（84 km）。起司／葡萄酒工房與森林精靈露台改為「順路備選」。
- **6/15 富良野南下・洞爺湖萬世閣**：直接南下（215 km，約 3 小時 30 分）。支笏湖、登別地獄谷改為順路備選（都去約 286 km）。當日主圖改用洞爺湖煙火照片。
- **6/16 洞爺湖・二世谷高橋牧場・小樽**：主行程是高橋牧場午餐後到 OMO5 小樽（123 km）。天鵝船、有珠山纜車改為順路備選。
- **同步更新**：路線摘要、地圖點位與連線、當日地圖景點、美食與購物區域、天氣地點、行前清單（JR 旭川車票標為「旭川取車才需要」）。總里程改為約 730 km（旭川取車約 650 km）。
- 車程用 OSRM 路線估算，再加約兩成日本實際車速的餘裕；出發前請用 Google Maps 再確認。
- 版本：改到的 JS `?v=20261213r1`，`sw.js` 快取 `v80`；`npm test` 132 項通過。

### 2026-12-13（十三）｜住宿照片、備選與地圖位置
- **THE GATE HOTEL 札幌**：原「外觀」其實是大廳。換成 Booking.com 的大樓外觀，並加入豪華三人房、大浴場，共 3 張輪播。
- **洞爺湖乃之風（備選）**：原本收在住宿卡最下方的摺疊列，不容易看到。改成主住宿連結下方一直顯示的小卡，有實景外觀照、重點摘要、Google Maps 與 Booking 連結；細節仍可展開。乃之風也換成實景照片（外觀、湖景客房、露天浴池）。
- **北海道旅程地圖**：從獨立的深色區塊移到「山湖海環狀路線」區塊內，路線說明和地圖放在一起。
- **當日地圖**：從當日探索區塊最下方，移到時間軸上方，改名「當日路線總覽地圖」。點日期後先看到當天路線，再看細節。
- 合併到樣式第四階段：新加的備選小卡、地圖標題改用 `--c-*` token；備選小標 11→12px（含中文）。`sw.js` 快取 `v79`。

### 2026-12-13（十三）｜樣式整理第四階段：統一顏色、字級、圓角
- **語意色 token（7 個）**：在 `css/ui-polish.css` 的 `:root` 新增 `--c-text`（主文字 `#183630`）、`--c-text-2`（次文字 `#485850`）、`--c-text-3`（說明文字 `#5a6762`）、`--c-line`（分隔線 `#d8dfd9`）、`--c-surface`（淺底 `#f6f4ee`）、`--c-tint`（小區塊底 `#eeede6`）、`--c-card`（卡片 `#fff`）。全部沿用既有 Backroads 色，沒有新色相。
- **灰色／灰綠合併（229 處）**：淺底上的文字色、淺色背景、淺色邊框，依明度歸到上面 7 個 token。深色區塊與照片上的文字、半透明色、陰影、漸層、暖棕色不動。全站色碼從 405 種降到 215 種。舊變數 `--ink`、`--muted`、`--line`、`--paper`、`--warm`、`--grey` 改指向新 token。
- **一種分隔線色**：所有淺色邊框（含原本暖色 `#d7d0c2`）統一為 `--c-line`。
- **字級階梯**：11（大寫字距小標）、12、13、14、15、17、22，標題維持 `clamp()`。半號字（12.5、13.5、14.5）往上取整；16→17、18／19→17、20／21／23→22。Logo、封面、輸入框字級不動（輸入框保留 16px，避免 iOS 放大）。
- **圓角只剩三種**：`0`（方卡）、`4px`、`999px`（膠囊），另保留圓點用的 `50%`。
- **檢查**：文字對比在淺底皆 ≥ 4.5:1（說明文字在 `--c-tint` 上 5.0:1），沒有新增小於 12px 的文字或小於 44px 的觸控目標；375px 無橫向捲動，無 console error。
- 版本：改到的 CSS `?v=20261213p4`，`npm test` 132 項通過。

### 2026-12-13（十二）｜樣式整理第三階段（畫面不變）
- **移除多餘的 `!important`（227 個）**：在瀏覽器逐條把 `!important` 拿掉，比對該規則套用元素的 computed 值。只拿掉不影響結果的。同一規則內簡寫重疊（例如 `border:0!important` 與 `border-bottom`）、`[hidden]`、`.sr-only`、`:hover` 類規則一律保留。全站從約 433 個降到 204 個。
- **色碼改用變數（87 處）**：只替換和既有 token 完全相同的 6 位色碼，例如 `#253f35` → `var(--br-forest)`。白色不換。
- **驗證**：在同一頁面切換第二、三階段 CSS 做 A/B 比對（375／820／1280 px，8 個行程日）。只剩動畫中途值與 1 px 排版抖動，A/A 對照組也有同樣雜訊。
- `sw.js` 快取 `v77`。

### 2026-12-13（十一）｜整站樣式整理（第二階段）
- **刪掉沒用到的 CSS**：移除 261 條選擇器對不到任何頁面元素的規則（舊 tour、hero、hotel、fg- 等）。Leaflet、MapLibre 與 JS 動態組出的 class 保留。
- **刪掉被覆蓋的宣告**：同一選擇器、同一屬性，後面規則會蓋掉前面的，就刪前面的（550 條）。`site.css` 從 110 KB 減到 78 KB。
- **驗證方式**：清理前後在桌機 1280 px 與手機 375 px、6 個行程日，比對每個元素 40 項 computed style，結果完全相同。
- **字級**：內文小於 12 px 的放大到 12 px；大寫字距眉標最小 11 px。
- **對比**：淡灰綠字改深，淺底上至少 4.5:1（`--grey`、`--muted` 一併調整）。深色底與照片上的文字不動。
- **觸控**：按鈕、分頁、展開列、封面圓點至少 44 px 高。
- **圖示**：選單 ☰、行前清單分類圖示（✈ ✚ ↺ 等）改成 SVG；天氣穿搭標題拿掉 emoji。
- `sw.js` 快取 `v76`。

### 2026-12-13（十）｜住宿併入每日行程（第一階段）
- **每日住宿卡（`js/app.js`、`index.html`）**：拿掉獨立的「八晚住宿配置」區與篩選按鈕。九日行程每天在時間軸下方顯示「今晚住宿」卡：房型、面積、餐食、入住／退房、房價、取消期限、Google Maps／官網／Booking 連結、照片輪播與可展開的飯店介紹。續住第 2 晚顯示精簡版；6/15 附乃之風備選；6/19 顯示「返台，無住宿」。
- **住宿一覽**：五段住宿改成行程區頂端的住宿條（`#stays`），點一段跳到該段第一天，目前所在那段會標示。選單「住宿」改連到這裡。
- **資料**：`STAY_SCHEDULES` 加上 `start`、`count`、`price`、`cancel`、`note`、`backup`；飯店加上 `checkIn`、`checkOut`、`meals`、`photoNote`；移除 emoji 圖示與篩選用欄位。
- **當日地圖（`js/food-guide.js`）**：每天加上今晚住宿標記（SVG 床圖示）。
- **樣式（`css/ui-polish.css`）**：沿用 Backroads 森林綠、赤陶色與米白底；按鈕與展開列至少 44 px，照片說明字放大到 12 px。`sw.js` 快取 `v75`。
- **飯店實景照片**：HITOHANA、OMO5 小樽、洞爺湖萬世閣原本是風景示意照，改成各飯店 Booking.com 頁面的外觀與客房照片（`assets/photos/hotels/*.webp`，1200×800）。住宿卡每 8 秒輪播，也可以點「外觀／客房／…」按鈕切換；手機版切換列放在照片下方。照片加入離線快取。

### 2026-12-13（九）｜洞爺湖萬世閣房價、6/15 車程時間修正
- **萬世閣房價（`js/app.js`、`index.html`、`js/checklist.js`）**：總房價 ¥83,981（約 NT$17,245）寫入住宿總覽、飯店卡片與清單。
- **預算**：新增 `roomBooked5`，3 人時八晚全用實付金額；移除 `roomMode`、`roomSecond`、`roomTriple` 估算欄位，`room` 只在非 3 人時顯示。
- **6/15 行程**：富良野→支笏湖約 150 km，原 2.5 小時沒留休息；支笏湖後各段往後挪 15 分鐘，並補每段距離與車程。仍 07:30 出發、約 16:00 到洞爺湖。
- **最長車程日用語**：6/17 原寫「今日行車最長」，改為「車程僅次於 6/15」；6/15 首段標明為全程最長車程日（約 255 km）。

### 2026-12-13（八）｜6/12 加入北海道神宮限定梅酒「神宮の梅」
- **行程（`js/app.js`）**：6/12 上午北海道神宮時段補上授與所必買限定梅酒「神宮の梅」（500 ml，須托運）。
- **伴手禮（`js/food-guide.js`）**：新增 `s14` 北海道神宮梅酒「神宮の梅」（北海道神宮授與所，09:00–17:00，參考初穗料 ¥1,000，歸類 `maruyama` 區）並排入 6/12（`1A`）首選伴手禮。
- **快取與測試（`index.html`、`sw.js`、`tests/`）**：同步更新資源版本號、`sw.js` 快取升至 `v73` 並更新對應測試。

### 2026-12-13（七）｜6/12 加入北海道神宮＋円山教授。，6/19 補新制退稅緩衝提醒
- **6/12 行程（`js/app.js`）**：上午原北大／紅磚散步改為「北海道神宮參拜・六花亭神宮茶屋（09:00 開門、現烤判官餅）」＋「円山午餐｜円山教授。（本店）」，下午回大通接 YOSAKOI 索朗祭；大型購物與退稅集中至 6/18，免帶未拆封免稅品跑 5 天自駕。
- **6/19 返台日（`js/app.js`）**：因應 2026/11 機場海關確認退稅新制，補上提早 30–60 分鐘出發緩衝提醒（長榮 16:15 班機建議約 11:00–11:15 搭 JR、12:15–12:45 抵機場，免稅品集中裝箱以利抽檢）。
- **當日地圖（`js/food-guide.js`）**：`1A` 新增「北海道神宮」地標與 `maruyama` 區域。
- **快取與測試（`index.html`、`sw.js`、`tests/ui-polish-20261211.test.cjs`）**：更新資源版本號並升級 `sw.js` 快取至 `v72`。

### 2026-12-13（六）｜長榮航班、6/17–19 札幌已訂、ANTEPRIMA、新增兩家餐廳、封存候選飯店
- **航班（`js/app.js`、`index.html`）**：已訂長榮 6/11 桃園 10:10 → 新千歲 15:00（經濟艙基本 Basic）、6/19 新千歲 16:15 → 桃園 19:15（經典 Standard），訂位總價 TWD 25,905。6/11 時間軸改為 15:00 抵達；6/19 回程時間預設 16:15（只套用一次，使用者自己清除或改過就不覆蓋）。預算機票預設改 25,905。
- **住宿**：6/17–6/19 札幌續住 THE GATE HOTEL（¥89,201，約 NT$18,316）。八晚全部已訂；預算新增 `roomBooked4`，「其餘 3 晚」改為只剩洞爺湖 1 晚估算。其他札幌飯店改標為備選。預算儲存鍵改 `sapporo2027_budget_v6`，讓新預設生效。
- **購物**：大丸 3F ANTEPRIMA/WIREBAG、札幌三越 ANTEPRIMA 加入百貨卡片與 6/18 購物日。
- **清單（`js/checklist.js`）**：`flight` 與 `hotelLoopA` 改為已訂複核。`sw.js` 快取 `v71`。
- **美食（`js/dining-catalog.js`、`js/food-guide.js`）**：新增「円山教授。」（西 18 丁目濃厚咖哩，非湯咖哩，新增 `maruyama` 地圖區）與「鉄板ハンバーグ よしだや」（狸小路），排進 6/11 晚餐、6/12 與 6/18 午晚餐候選，並補食べログ直連。
- **封存**：12 間 6/17–19 札幌候選飯店與「札幌站周邊／大通・薄野」篩選移到 `archive/2026-12-13-sapporo-hotel-candidates.md`；網站只留已訂 4 間與洞爺湖乃之風備選。

### 2026-12-13（五）｜6/15 洞爺湖已訂：萬世閣 Lakeside Terrace
- **住宿（`js/app.js`）**：6/15–6/16 改為已選定「洞爺湖萬世閣飯店 Lakeside Terrace」，湖景高級客房（禁菸）35 m²、3 單人床、一泊二食，入住 15:00 起、退房 10:00 前；新增已選定卡片。房價待補，預算暫以估算計。
- **乃之風**：保留為備選，標示「已訂萬世閣；若開放可再比較」。
- **6/16 早上**：早餐、天鵝船碼頭與退房時間改配合萬世閣。
- **清單（`js/checklist.js`）**：新增 `hotelToya` 已選定項目；`hotelLoopA` 只剩 6/17–19 札幌 2 晚。`sw.js` 快取 `v70`。

### 2026-12-13（四）｜6/16 洞爺湖早上補行程
- **6/16（`js/app.js`）**：早上改為晨間露天溫泉與早餐 → 飯店前馬達天鵝船（30 分 ¥3,000）→ 有珠山纜車・昭和新山 → 筒倉展望台，再接京極・二世谷與小樽；備註加上雨天改去洞爺湖遊客中心・火山科學館。主線距離仍記 121 km，有珠山往返另加約 15 km。
- **當日地圖（`js/food-guide.js`）**：`5A` 新增有珠山纜車標記。`sw.js` 快取 `v69`。

### 2026-12-13（三）｜全站清理：刪過時文字、非行程地點、重複敘述
- **乃之風備選原因**：飯店卡新增 `tips` 欄位，列出晚餐 17:00 窗邊座位、9 樓露天溫泉看夕陽、20:45 戶外看煙火、馬達天鵝船、計程車預約；非已選定卡片的頁尾改顯示各自的 `stayNote`。6/15 行程補上煙火約 20:45。
- **刪過時文字**：移除頁面上的「方案 A／B」「PLAN A」「A・B 皆適用」、舊版中段封存備註、預算「5 天／3 天」與 B 交通費、須知「接駁巴士」與支笏湖住宿字樣。
- **移除非行程地點**：莫埃來沼公園封面、北海道神宮與定山溪圖庫照片及授權標示；定山溪餐廳、伴手禮、天氣點與區域資料全部移除，6 張照片已刪除（Git 提交 `50ce819` 可取回）。圖庫補上洞爺湖湖上煙火（自攝）與薄野夜景，維持 12 張，4／3／2 欄都排滿。
- **精簡重複**：路線區、故事區、住宿區引言、照片說明與 6/18 購物日備註縮短；靜態行車時間改為「約 12 小時半」與 JS 一致。
- 隱藏的方案 B 程式分支保留不動。`sw.js` 快取 `v68`。

### 2026-12-13（二）｜乃之風加入飯店備選卡片
- **飯店卡片（`js/app.js`）**：新增「洞爺湖乃之風渡假飯店」備選卡（`region:'toya'`），列房型、39 m²、一泊二食參考價 ¥92,821 與取消期限；照片用自攝洞爺湖煙火示意。
- **篩選（`index.html`）**：新增「洞爺湖備選（6/15）」按鈕。`sw.js` 快取 `v67`。

### 2026-12-13｜6/15 洞爺湖候選：乃之風渡假飯店（尚無法預訂）
- **住宿總覽（`js/app.js`）**：6/15–6/16 洞爺湖改列候選「洞爺湖乃之風渡假飯店」，房型禁煙湖景客房（設榻榻米區）39 m²、一泊二食，參考價 ¥92,821；標示尚無法預訂，未計入預算。
- **清單（`js/checklist.js`）**：`hotelLoopA` 說明改為回查乃之風開放預訂日。`sw.js` 快取 `v66`。

### 2026-12-12（十三）｜封面第 5 張改為洞爺湖湖上煙火（自攝）
- **封面輪播（`js/cover-carousel.js`）**：原第 5 張支笏湖照片換成網站作者自攝的洞爺湖湖上煙火（`assets/photos/toya-fireworks-cover.webp`，1280×850），攝影與授權清單只標「洞爺湖・湖上煙火」。支笏湖原設定移至 `archive/2026-12-12-cover-shikotsu.md`。
- `cover-carousel.js` 版本更新，`sw.js` 預先快取新照片並升級 `v65`。
- 封面下方資訊列「2 ROUTE VERSIONS」改為「666 KM LOOP」，網頁描述（description／og／twitter）移除方案 B 字樣並列出三間已訂飯店。

### 2026-12-12（十二）｜封存方案 B，網站只保留方案 A
- **封存（`archive/2026-12-12-plan-b.md`）**：方案 B「減少自駕版」的住宿、九日行程、路線摘要、地圖路線、每日美食／伴手禮／購物資料、天氣地點、清單項目與頁面卡片按鈕原樣封存。
- **頁面**：移除方案 B 卡片與切換鈕；只剩一種方案後，方案 A 路線卡片與單一切換鈕也一併封存，標題改為「山湖海環狀路線」並在說明列出八晚住宿順序。舊的 `?plan=B`／`?plan=C` 連結改開方案 A。
- **清理**：交通說明、地圖、預算說明、出發前須知與購物提示不再提方案 B；順便修正 6/14 天氣與購物提示仍指向支笏湖的舊資料。`sw.js` 快取 `v64`。

### 2026-12-12（十一）｜方案 A 6/16–6/17 小樽 OMO5 已訂並計入預算
- **新增已訂飯店（`js/app.js`）**：OMO5 Otaru by Hoshino Resorts（小樽色內 1-6-31）三人房 30 m²、3 單人床，6/16–6/17 一晚 **TWD 5,470**（未含稅，已計 Genius 10% 折扣，不含早餐），5/4 23:59 前免費取消。加入方案 A 住宿時間軸、6/16 行程與飯店卡（照片為小樽運河示意）。方案 B 不變（之後只採用方案 A）。
- **預算**：新增 `#roomBooked3`（預設 5470），已訂共 5 晚，其餘估算改為 3 晚（6/15 洞爺湖＋ 6/17–6/19 札幌）；`BUDGET_STORE` 升級 `v5`，`sw.js` 快取 `v62`。

### 2026-12-12（十）｜6/13–6/15 富良野 HITOHANA 已訂並計入預算，舊中段路線封存
- **新增已訂飯店（`js/app.js`）**：Winery Hotel and Condominium HITOHANA（富良野北之峰町 23-10）高級雙床房 36 m²、2 單人床＋沙發床、3 位成人，6/13–6/15 兩晚 **TWD 15,940**（未含稅，已計 Genius 15% 折扣，不含早餐），6/5 23:59 前免費取消。加入住宿時間軸與飯店卡（照片為富良野周邊示意）。
- **預算（`index.html`、`js/app.js`）**：新增 `#roomBooked2`（預設 15940），已訂共 4 晚（Gate 2 晚＋HITOHANA 2 晚），其餘估算改為 4 晚；`BUDGET_STORE` 升級 `v4`。
- **兩條路線改為富良野連住 2 晚**：方案 A 6/14 改富良野慢遊、6/15 富良野→支笏湖（短停）→登別→洞爺湖（約 255 km），全程約 666 km；方案 B 6/13 不住旭川，直接美瑛・青池後入住 HITOHANA，6/14 富良野慢遊。同步更新地圖標籤、美食區域、清單與 `sw.js` 快取 `v61`。
- **封存**：被取代的住宿、日程、路線摘要、地圖與美食區域舊資料移至 `archive/2026-12-12-pre-hitohana-routes.md`。

### 2026-12-12（九）｜預算試算獨立計入已訂飯店（THE GATE HOTEL 札幌 2 晚 NT$22,896）
- **獨立已訂飯店欄位（`index.html`、`js/app.js`）**：新增 `#roomBooked`（預設 `NT$22,896`）對應 6/11–6/13 已選定的 THE GATE HOTEL 札幌 2 晚實付參考，並將三人房／兩間房欄位改為估算其餘 6 晚（6/13–6/19），避免調整後段房價時覆蓋已訂飯店金額。
- **預算明細清楚拆帳**：右側 `#budgetParts` 分別顯示「已訂飯店（Gate Hotel 2 晚分攤）」、「其餘 6 晚住宿分攤」與「八晚住宿分攤小計」，並升級 `BUDGET_STORE` 至 `v3` 避免舊快取蓋掉預設房價；同步於住宿時間軸標示 `NT$22,896（已計入預算）` 並更新測試。
- **第一天飯店照片升級高畫質（`assets/photos/gate-hotel-sapporo-*.webp`、`sw.js`）**：由原本縮圖（262×206、172×140）替換為 THE GATE HOTEL 札幌官網原始高畫質照片並轉存為 **1200×800 WebP**（95 KB／105 KB），同時將 `sw.js` 圖片快取升級至 `sapporo-travel-photos-v60` 強制刷新舊圖。

### 2026-12-12（八）｜依 `ui-ux-pro-max-skill` 規範逐項健檢與微調
- **地圖標記非純色區分（Map Symbology Not Color Alone）**：將 `#dept-walk-map` 與圖例依層級加入形狀差異（飯店起點：金色圓角菱形 `★`；必逛：深松綠圓形；目標買：赤陶紅圓角方形；取捨：岩灰虛線圓形），色覺辨識更清晰。
- **行動觸控與延遲優化（Touch Target Size & Tap Delay）**：於 `@media (pointer: coarse)` 將分頁、篩選標籤、地圖定位與連結觸控高度全面拉升至 `44px`，並加上 `touch-action: manipulation` 與 `cursor: pointer`。
- **語意色票、字級與分頁微動態**：於 `css/ui-polish.css` 抽離 Backroads 語意變數（`--br-forest`、`--br-terracotta`、`--br-paper` 等）、將卡片內文由 `12.8px` 提升至 `13.5px`（徽章 `12px`），並加入 `190ms` 分頁平滑進場動畫（支援 `prefers-reduced-motion` 關閉）。

### 2026-12-12（七）｜實作「美食 ⇄ 購物」雙層無障礙切換頁（縮短頁面長度）
- **每日行程雙層切換頁（`index.html`、`css/ui-polish.css`、`js/ui-polish.js`）**：於 `#day-discover` 新增主分頁（`當日美食` ⇄ `購物・百貨與特產`）與美食子分頁（`早餐`｜`午餐`｜`晚餐`，動態顯示各餐筆數），每次僅展開單一分頁並共用正下方「當日探索地圖（`#fg-local-map`）」，大幅縮減捲動距離。
- **中段合併雙分頁專區（`#discover-hub`）**：將「北海道特產總覽（`#food-guide`）」與「札幌市區百貨攻略（`#sapporo-shopping`）」合併為單一雙分頁區塊；支援頂部導覽列連結自動切換對應分頁、鍵盤 `ArrowLeft`/`ArrowRight`/`Home`/`End` 無障礙導覽，並於切至百貨分頁時自動重繪 `#dept-walk-map`（`invalidateSize`）。
- **跳轉體驗優化**：點擊「跳至 6/18 完整購物日 →」將自動跳至 Day 8 並直接開啟「購物・百貨與特產」分頁；同步更新 `tests/ui-polish-20261211.test.cjs`。

### 2026-12-12（六）｜新增點選百貨自動跳轉並定位互動地圖（雙區塊同步支援）
- **「札幌市區百貨購物選擇」內嵌互動步行地圖（`index.html`、`js/ui-polish.js`、`css/ui-polish.css`）**：新增 `#dept-walk-map`（標示 ★ `THE GATE HOTEL 札幌` 起點、Chi-Ka-Ho／POLE TOWN 地下連通虛線軸線與 1–10 號三色分級百貨標記）；點選任一百貨卡片或「地圖定位 ↑」按鈕即自動捲動至地圖、縮放定位並開啟資訊氣泡，另附「顯示全區」一鍵重設按鈕。
- **每日行程「當日逛街・百貨清單」連動當日地圖（`js/food-guide.js`、`js/ui-polish.js`）**：點選每日購物卡片或「地圖定位 ↓」按鈕，即自動捲動至下方 `#fg-local-map`（當日探索地圖）、飛往該百貨／商圈／新千歲航廈座標並展開氣泡說明；外部「樓層指南 ↗」與「Google Maps ↗」維持獨立連結互不干擾。
- **測試更新**：於 `tests/ui-polish-20261211.test.cjs` 新增 `#dept-walk-map` 與百貨定位屬性驗證。

### 2026-12-12（五）｜參考九州旅遊地圖重構「決策導向」購物攻略與每日逛街樓層清單
- **重構 `#sapporo-shopping` 為「主線時間格＋必逛／目標買／取捨」決策架構（`index.html`、`css/ui-polish.css`）**：對齊 `kyushu-travel-map` 最易讀的決策設計並保留 Backroads 編輯誌視覺，包含一句話「全程不提重物」核心策略、6 格推薦主線時間表（含回飯店卸貨節點與抽根室花丸號碼牌提醒）、「必逛（3 館買齊 80%）／目標買（按品項直衝）／取捨（看體力決定）」三欄決策卡、各百貨官方樓層指南（Floor Guide）與「我的選法」總結提示框（含新千歲機場國內線 2F 先買 70% 原則）。
- **每日行程新增編號式「當日逛街・百貨清單」（`index.html`、`js/ui-polish.js`）**：於 `#day-discover` 新增隨日期與 A／B 方案即時切換的 `#dd-shopping-collection`，提供分類標籤篩選（全部／百貨／電器・服飾／潮流・雜貨／藥妝・超市／國內線 2F／國際線免稅等）、編號圓章、營業時間、樓層重點與官方樓層指南／Google Maps 連結。
- **測試更新**：擴充 `tests/ui-polish-20261211.test.cjs` 驗證三欄決策架構與 `#dd-shopping-list`。

### 2026-12-12（四）｜整合札幌市區百貨步行行程與 Backroads 風格百貨指南
- **行程時間軸更新（`js/app.js`）**：將以 `THE GATE HOTEL 札幌 by HULIC`（Chi-Ka-Ho 地下直結）為起點的市區百貨動線套入 6/18 完整購物日（大丸・Stellar Place → 東急百貨回飯店卸貨 → 大通三越／丸井今井／PARCO／moyuk → 薄野 COCONO／狸小路藥妝），並同步細化 6/12（方案 A／B）與 6/17（方案 B）的市區百貨行程。
- **新增 Backroads 編輯誌風格「札幌市區百貨步行指南」（`index.html`、`css/ui-polish.css`、`js/ui-polish.js`）**：於導覽列新增「市區百貨」錨點（`#sapporo-shopping`），收錄札幌站核心圈（1–5 分）與大通→薄野一條龍（8–15 分）共 9 處百貨／商圈、步行距離徽章、營業時間、Google Maps 連結、分區篩選按鈕、6/18 四段動線條及一鍵跳轉 6/12／6/18 行程按鈕。
- **測試更新**：於 `tests/ui-polish-20261211.test.cjs` 新增 `#sapporo-shopping` 與百貨關鍵資料驗證。

### 2026-12-12（三）｜移除路線比較與自駕距離雙表、建立封存資料夾
- **移除頁面區塊**：從 `index.html`、`js/app.js` 與 `css/ui-polish.css` 移除「兩版本重點比較」（`#planComparison`）與「自駕距離與行車時間表」（`#driveTableWrap`）雙欄區塊（`.plan-compare-grid`）及相關資料常數與樣式；保留 `#stayTimeline` 與上方雙版本切換卡片。
- **新增封存資料夾**：於專案根目錄建立 `archive/`（附 `archive/README.md`），供集中放置目前暫時用不到的資料。
- **測試更新**：更新 `tests/ui-polish-20261211.test.cjs`，驗證已移除 `#planComparison` 與 `#driveTableWrap`。

### 2026-12-12（二）｜雙版本九日環狀／減駕行程全面改版與已定住宿整合
- **雙版本可切換與比較表**：將路線重構為「**方案 A：山湖海環狀路線（自駕 5 天・約 666 km）**」（札幌 2 晚→富良野 1 晚→支笏湖 1 晚→洞爺湖 1 晚→小樽 1 晚→札幌 2 晚）與「**方案 B：減少自駕版（大眾運輸為主・自駕 3 天）**」（札幌 2 晚→旭川 1 晚→富良野 1 晚→洞爺湖 2 晚→札幌 2 晚），並於 `#routes` 新增兩版本 8 項對照表與自駕距離／行車時間表。
- **已選定住宿與八晚換宿總覽**：新增 6/11–6/13 已選定飯店 **THE GATE HOTEL 札幌 by HULIC**（豪華三人房 34 m²・3 單人床・可使用貴賓廳・參考 2 晚 NT$22,896）實景 WebP 圖與置頂卡片；新增 `#stayTimeline` 隨版本同步顯示 8 晚分區換宿（附美瑛／富良野／定山溪溫泉彈性換宿備案說明），並保留 12 間已查核札幌三人房作為 6/17–6/19 後段候選。
- **全站同步對齊**：更新離線 SVG 地圖與 OpenFreeMap 互動地圖（新增旭川、洞爺湖、羊蹄山・二世谷座標與雙版本路線）；更新 `js/weather.js` 各日天氣城市與穿搭提示；更新 `js/dining-catalog.js` 與 `js/food-guide.js` 依雙版本每日區域自動對應餐廳、名產與週二登別／週三小樽／週四積丹公休警示；更新預算預設（3 人一間三人房 NT$11,448／晚，自動連動 5 天／3 天自駕與 JR 預估）及 `js/checklist.js`、`js/print.js`。
- **PWA 與測試**：`sw.js` 升級至 `v59` 並預快取 THE GATE HOTEL 札幌外觀／客房 `.webp` 與更新版資源；同步更新 8 支自動化測試覆蓋雙版本行程與 13 間飯店資料（`npm test` 129/129 全數通過）。

### 2026-12-12｜九天八夜改版、UI/UX 優化與動畫升級
- **旅行日期調整**：由 2027/06/12–06/18（七天六夜）調整為 **2027/06/11（五）– 06/19（六）（九天八夜）**，新增 6/12 札幌市區＋YOSAKOI 週六預熱、6/18 札幌彈性採買備案日；同步更新連住 8 晚與 9 天餐飲預算試算、行前倒數、天氣對應日、`closed-day.js` 星期基準及 9 日早餐／午晚餐／特產輪替。
- **Bug 修正**：修正 `js/cover-carousel.js` 向右滑動越界與最後一張向左滑動誤切離線圖；修正 `index.html` 免稅圖卡下載副檔名（`.webp`）及首屏靜態預設文字不同步。
- **UI/UX 與編輯誌動畫**：新增 `css/ui-polish.css` 與 `js/ui-polish.js`，加入頂部閱讀進度條、導覽列 Scroll Spy、回到頂部按鈕（自動避開旅程中「今天」按鈕）、WCAG AA 次要文字對比度修正、手機日期橫向列自動置中、封面慢呼吸縮放、日期切換階梯進場、預算平滑跳表、`<details>` 手風琴平滑開合與卡片／路線微動態（均支援 `prefers-reduced-motion: reduce`）。
- **PWA 快取與測試**：`sw.js` 升級至 `v58` 並更新預快取清單；更新既有機制測試並新增 `tests/ui-polish-20261211.test.cjs`。（`dataReview` 資料查核日期維持原紀錄。）
