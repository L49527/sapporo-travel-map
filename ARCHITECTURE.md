# HOKKAIDO — 札幌 2027 網站結構

本專案是可直接部署至 GitHub Pages 的純靜態網站，不需要 Node.js 或前端編譯。

## 檔案分工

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
- `js/mobile-nav.js` + `css/layout-ux.css`（mobile-nav 段）：手機（≤767px）底部 5 格導覽（今天／行程／購物／支付／準備）、長區塊收合（「展開…」按鈕）、支付分頁 sticky、觸控 44px 與字級基準。收合清單在 `FOLDS`，導覽分組在 `TABS`。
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
