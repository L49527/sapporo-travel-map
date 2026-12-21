# HOKKAIDO — 札幌 2027 網站結構

本專案是可直接部署至 GitHub Pages 的純靜態網站，不需要 Node.js 或前端編譯。

## 檔案分工

- `DESIGN.md`：視覺設計系統規範（依 `VoltAgent/awesome-design-md` 格式撰寫，定義森林綠／暖米白／陶土橘語意色票、字體層級、元件規則與 Do/Don't）；新增或修改 UI 前請先查閱。
- `index.html`：HTML 語意結構；不再嵌入大量 CSS / JS / WebP。
- `css/site.css`：原來的 23 段 CSS，**依原始順序**合併；檔尾再依載入順序接上原 `responsive-fixes`、`interaction-effects`、`cover-layout`（2026-12-14 合併）。
- `css/layout-ux.css`：手機導覽與收合、桌機閱讀性、路線旅程線（trip-summary 段）。
- `js/app.js`：行程、交通與基本互動。
- `js/cover-carousel.js`：封面輪播。
- `js/page-fallbacks.js`：圖片載入失敗狀態、故事區照片、本機開檔與地圖逾時提示（原 4 個小檔合併）。
- `js/checklist.js`：行前準備清單。
- `js/map.js`：MapLibre ES module 互動地圖。
- `js/pwa-register.js`：Service Worker 註冊。
- `js/food-guide.js`：每日美食、名產與位置資料及渲染。
- `js/mobile-nav.js` + `css/layout-ux.css`（mobile-nav 段、day-nav 段）：手機（≤767px）底部 5 格是「當日導覽」：第一格日期（點開九天清單 `<dialog id="daySheet">`，標出今天）＋時程／地圖／美食／購物（`TABS`），在任何位置都跳到當天那一段並標出目前所在。支付、準備、路線、市區百貨、圖庫等出國前用的頁面改由右上角 ☰ 選單進入。頁首往下捲收起、往上捲出現（`body.header-hidden`）。另有長區塊收合（`FOLDS`）、支付分頁 sticky、觸控 44px。`js/app.js` 的 `timelineMeal()` 為時間軸用餐項目加上「看午餐選擇」連結（全尺寸皆顯示）。手機版美食區主分頁為分段按鈕、五個餐別放同一列（`ui-polish.js` 產生 `.dd-meal-count`，手機只顯示數字），並隱藏重複標題。手機版當日地圖預設收合（`setupMapFold`），「地圖」、「回到當日地圖」、卡片與購物點的「在地圖查看」會先展開再定位（`window.hokkaidoRefreshDayMap`）。旅行期間選到今天時，餐別依日本時間預選（`window.hokkaidoDefaultMeal`，`food-guide.js`）；測試可用 `?today=2027-06-13&time=12:10`。設計依 ui-ux-pro-max 規則（bottom-nav-limit、navigation-consistency、touch-spacing、focus-not-obscured 等）。
- `css/layout-ux.css`（desktop-ux 段）：≥768px 的閱讀性調整：內文 14px、選單 14px、長段落限寬 46em、行前清單改兩欄平衡排列、退稅圖與機場購物圖並排、百貨選擇在 981–1399px 改為整列＋店家格狀。
- `assets/photos/**/*.webp`：本地照片一律 WebP。原 15 張 PNG 已轉 WebP（約 7MB→0.6MB）；6 張截斷 PNG 已刪除（Git 提交 `50ce819` 可取回）。
- `sw.js`：PWA 快取（`CACHE_NAME` 單一來源）。Shell（HTML/CSS/JS/manifest/icons/封面）進 `sapporo-travel-shell-v49`；餐廳/特產照片進 `sapporo-travel-photos-v49` 於 install 後背景補齊，另有 fetch 時按需回填。新增照片時同步加進 `PHOTO_PRECACHE` 並往後加快取版本。
- `manifest.webmanifest`、`icons/`：原有 PWA 與 Logo 素材。

## 改版號

改了 CSS/JS 後執行 `npm run bump -- css/site.css js/app.js`：同時更新 `index.html` 與 `sw.js` 的 `?v=`，並把 `sw.js` 快取名稱 +1。`tests/precache-consistency.test.cjs` 會檢查兩邊版本一致，其他測試不再寫死版本號。

## 開發與部署

可在本機執行 `python3 -m http.server 8000`，瀏覽 `http://localhost:8000/`。
不要直接以 `file://` 測試 ES module、地圖與 PWA。

GitHub Pages 的子路徑是 `/sapporo-travel-map/`，因此資源 URL 使用 `./css/...`、`./js/...`、`./assets/...` 相對路徑。

## 注意

這次僅做**保守式抽離**，不修改行程資料、設計、輪播間隔、地圖 provider 或外部照片來源。
JS 仍以原 HTML 的相同順序載入；`js/map.js` 保持 `type="module"`。食物資料仍保留在 `js/food-guide.js`，
後續可在完整瀏覽器回歸測試後再獨立為 JSON 模組。

更新 PWA 後，先在有網路時載入一次；快取版本以 `sw.js` 的 `CACHE_NAME` 為準。Shell 優先、照片背景補齊，照片也會有 fetch 時按需快取。
