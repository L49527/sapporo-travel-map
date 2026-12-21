# Design System — HOKKAIDO 2027 (札幌・北海道旅行地圖)

> 本文件依 [VoltAgent/awesome-design-md](https://github.com/voltagent/awesome-design-md) 格式撰寫，定義本專案唯一的視覺語言與元件規範。**新增或修改任何 UI 元件前，請先遵循本文件。**
> 風格定位：**森林綠・暖米白編輯雜誌風（Editorial Travel）**，結合 **Notion** 的安靜層級與 **Airbnb** 的清晰卡片與篩選結構。

---

## 1. Visual Theme & Atmosphere

- **語氣**：安靜、溫暖、克制的日系旅誌感，像一本排好版的印刷旅遊手冊，而非吵雜的促銷型訂房網。
- **表面層次**：以暖米白紙感背景（`--br-paper`）承載純白卡片（`--br-card`），靠**細線邊框（`1px solid var(--c-line)`）**與留白區隔資訊，避免厚重陰影。
- **密度原則**：資訊完整但呼吸感充足；單張卡片優先展示「圖片 → 類型/來源 → 標題 → 一行亮點 → 購買/營業細線列 → 簡短備註 → 底部連結」。

---

## 2. Color Palette & Roles

所有新樣式**一律使用 `css/ui-polish.css` 的 `:root` 語意變數**，禁止再新增未收錄的近似色碼（如舊版 `--navy: #12334a` 或臨時的 `#1f3b2e`／`#b65336`）。

### Brand & Accent
| Role | Token | Hex | Usage |
| --- | --- | --- | --- |
| Primary Brand | `--br-forest` | `#253f35` | 主分頁選取底色、主要 CTA、深色帶狀背景 |
| Primary Ink | `--br-ink` | `#183630` | 主要標題與內文（於紙底對比 `11.9:1`） |
| Accent / Highlight | `--br-terracotta` | `#a1503c` | 選取底線、當日限定標記（如「今天順買」）、重點強調 |
| Secondary Accent | `--br-gold` | `#7c6745` | 輔助溫潤強調、歷史／推薦註記 |
| Slate Neutral | `--br-slate` | `#485b54` | 柔和圖示與次要控制項 |

### Neutrals & Surfaces
| Role | Token | Hex | Usage |
| --- | --- | --- | --- |
| Page Canvas | `--c-surface` / `--br-paper` | `#f6f4ee` | 區塊交替淺底背景 |
| Elevated Paper | `--br-surface` | `#faf9f5` | 柔和內嵌底色、次要表單底 |
| Card Surface | `--c-card` / `--br-card` | `#ffffff` | `.dd-pick` 卡片、互動面板 |
| Chip / Inset Tint | `--c-tint` | `#eeede6` | 未選取標籤、去背瓶身底、次要徽章底 |
| Hairline Border | `--c-line` / `--br-border` | `#d8dfd9` | 全站唯一分隔線與卡片外框色 |
| Secondary Text | `--c-text-2` / `--br-muted` | `#485850` | 說明內文、次要資訊（對比 `6.9:1`） |
| Caption Text | `--c-text-3` | `#5a6762` | Kicker、圖說、英文副標（對比 `5.0:1`） |

### Semantic Status
- **當日限定／重點提醒**：`--br-terracotta`（白字），單卡最多出現 1 次。
- **公休警告**：使用既有 `.dd-closed-tag`（常規公休／`is-maybe` 可能公休），不得與促銷色混淆。

---

## 3. Typography Rules

- **Display / Hero**：`'Songti TC', 'Noto Serif TC', 'Noto Serif CJK TC', 'Yu Mincho', serif`（`font-weight: 500–600`，緊字距 `-0.025em ~ -0.035em`）。
- **Section & Card Headings**：沿用網站既有襯線／無襯線搭配，卡片標題 `<h5>` 維持單一視覺重心。
- **UI & Body**：無襯線 `var(--sans)`，桌機內文 `14–15px`、`line-height: 1.65–1.73`；按鈕與分頁 `font-weight: 600–700`。
- **Metadata / Kicker**：`11–12px`，大寫英文或 `·` 分隔短語，顏色用 `--c-text-3`。
- **Numbers**：日期、金額、距離與時間優先使用等寬數字感（清晰對齊 `HH:MM–HH:MM`、`¥`、`NT$`、`km`）。

---

## 4. Layout & Component Rules

### Primary Tabs (`#dd-primary-tabs`)
- 桌機：4 欄等寬格線（`repeat(4, minmax(0, 1fr))`），`min-block-size: 46px`。
- 手機（≤767px）：分段控制列（外框 `1px solid var(--br-forest)`、`border-radius: 12px`、`4px` 內距），隱藏 `.dd-tab-more` 副詞以防換行擁擠。
- 選取態：底色 `--br-forest`、文字 `--br-paper`、底邊 `--br-terracotta`。

### Filter Pills (`#dd-drink-filters` / `.dd-shop-tags`)
- 採用 **Airbnb 式克制圓角膠囊**（`border-radius: 999px`、`min-height: 36px`、`padding: 6px 14px`）。
- 預設：透明底＋`1px solid var(--c-line)`＋`--c-text-2` 文字。
- 選取態（`.active`）：底色 `--br-forest`、邊框 `--br-forest`、文字 `--br-paper`。

### Editorial Cards (`.dd-pick`)
- **外框**：`background: var(--c-card)`、`border: 1px solid var(--c-line)`，預設無浮誇陰影。
- **等高對齊**：使用 `display: flex; flex-direction: column;`；`.dd-pick-foot` 加上 `margin-top: auto` 讓同一排卡片底部連結齊平。
- **圖片框（`.dd-photo`）**：
  - 實景／環境照：`object-fit: cover`。
  - 白底商品／酒瓶去背照：**柔米色漸層底**（`#faf8f3` → `#efebe2`）＋`object-fit: contain`＋`mix-blend-mode: multiply`，移除壓在瓶身上的重疊圖說。
  - 深色棚拍圖（如黑底酒瓶）：維持深底 `object-fit: cover` 滿版。
- **內文節奏**（自上而下）：
  1. `.dd-pick-kicker`（類型 `·` 區域／酒造；必要時加單一 `.dd-drink-today` 徽章）
  2. `<h5>`（主名稱）＋ `.dd-pick-en`（英文副標）
  3. `.dd-pick-feature`（一句核心亮點／熱度）
  4. 細線分隔列（如 `.dd-shop-hours` / `.dd-drink-buyrow`，上下 `1px solid var(--c-line)`）
  5. `.dd-pick-detail`（1–2 行補充說明）
  6. `.dd-pick-foot`（地圖與官方連結，靠底對齊）

### Mobile Navigation & Touch Targets
- 所有可點擊按鈕／標籤最小觸控高度 **`44px`**（桌機篩選膠囊 `36px`）。
- 頁面捲動與轉場一律支援 `@media (prefers-reduced-motion: reduce)`。
- 列印模式（`@media print`）自動隱藏操作用分頁、篩選鈕與導覽列。

---

## 5. Do's and Don'ts

### Do
- 先重用既有 `.dd-pick`、`.dd-shop-tags`、`.dd-expand` 等共用元件與 CSS 變數。
- 單張卡片的標籤數量維持 **≤ 1 個強調徽章**；其餘屬性（管道、攜帶方式）改用安靜的 `·` 文字行。
- 新增本機圖片一律轉為 **`.webp`**（依 `tests/performance-pwa-20261107.test.cjs` 規範）並加入 `sw.js` `PHOTO_PRECACHE`。

### Don't
- 不要在同一張卡片堆疊多種不同底色的圓角膠囊（badge soup）。
- 不要把白底商品圖直接塞進有邊框的死白方塊里造成補丁感。
- 不要在沒有核對對比度的情況下使用淺灰字放在淺米底上（內文最低 `4.5:1`）。
- 不要硬寫舊版 `--navy` 或新的任意色碼覆蓋 `--br-*`／`--c-*` 語意色系。

---

## 6. Agent Prompt Guide

新增或調整本專案 UI 時，請先核對：
1. 顏色是否皆來自 `--br-*`／`--c-*` 變數？
2. 卡片是否使用 `.dd-pick` 結構並以 `margin-top: auto` 對齊底部？
3. 篩選膠囊與主分頁在 **390px 手機寬度**下是否不換行、不重疊且好點按？
4. 修改 CSS／JS 後是否已執行 `npm run bump -- <files>` 與 `npm test`？
