# PROP-006 Phase 2：圖片呈現基礎報告

完成日期：2026-08-15

## 1. 結論

Phase 2 已完成 SillyTavern UI 介面介紹與單張教學截圖所需的渲染基礎。三張介面導覽圖的資料契約、18 個標號說明、原生展開面板、圖片 figure、GitHub Pages base path、安全 parser、響應式樣式與自動驗證均已建立。

本階段沒有搬移或轉換 `1.png`、`2.png`、`3.png`，也沒有在附錄插入 UI block，因此正式頁面不會在圖片尚未就位時產生 404。圖片處理屬於 Phase 3，附錄重排及正式插入屬於 Phase 4。

## 2. 完成項目

### 2.1 介面導覽 manifest

`content/sillytavern/interface-guide.ts` 保存三個面板的：

- 穩定 ID 與顯示編號。
- 標題及「看完會知道什麼」。
- 未來 WebP 路徑、alt、caption、原始寬高。
- 圖 1 的 2 個、圖 2 的 8 個、圖 3 的 8 個標號解說。

資料與 React 元件分離，後續修改欄位說明或圖片尺寸不需要改 JSX 結構。

### 2.2 單張截圖資料契約

`lib/content/setup-screenshot.ts` 提供 `SetupScreenshotBlock`、型別守衛與 JSON parser。只接受：

- `/images/sillytavern/` 下的小寫語意檔名。
- `.webp` 格式。
- 非空白 alt 與 caption。
- 1～4000 的整數寬高。

外部網址、路徑穿越、PNG、空白替代文字、零或小數尺寸均會被拒絕。

### 2.3 圖片元件

`SetupScreenshot.tsx` 使用語意化 `figure`／`figcaption`，並提供：

- `withBasePath`，支援 GitHub Pages `/Sillytavern_Regex` 子路徑。
- 固定 width／height，降低 layout shift。
- `loading="lazy"` 與 `decoding="async"`。
- 可用鍵盤操作的「查看原尺寸」連結與另開視窗提示。
- 預先最佳化 WebP 的原生 `<img>`；以精確 lint 註解記錄不用圖片最佳化服務的原因。

### 2.4 專用 UI 介紹元件

`SillyTavernInterfaceGuide.tsx` 會渲染：

- 一個具 `aria-labelledby` 的完整介面介紹 section。
- 三個原生 `<details>`／`<summary>` 面板。
- 第一個面板預設展開，另外兩個預設收合。
- 每張圖片與有序標號說明。
- 不需要 JavaScript 控制展開狀態。

### 2.5 Markdown blocks

`MarkdownLesson` 新增：

- `sillytavern-ui-guide`：插入完整三面板介面介紹。
- `sillytavern-shot`：解析 JSON 並插入單張教學圖片，預計用於 Test Mode。

無效的 `sillytavern-shot` 不會被當成可信圖片資料，而會退回一般 code block。

### 2.6 樣式

`app/globals.css` 已加入：

- 圖片邊界、caption 與原尺寸連結。
- summary 的 44 px 以上觸控範圍、展開提示與 `focus-visible`。
- 目前面板的配色與編號狀態。
- 桌面雙欄標號清單及 640 px 以下單欄配置。
- 手機版 caption 與原尺寸連結的直向排列。
- 以既有 CSS variables 支援淺色、深色及主題切換。

## 3. 自動驗證

新增 `npm run validate:sillytavern`：

- 檢查三個面板的 ID、編號、標題、用途、callouts 與截圖 metadata。
- 檢查 UI guide block 最多只能出現一次。
- 解析附錄中的所有 `sillytavern-shot`。
- UI block 尚未插入時回報 `integration pending`，不要求 Phase 3 圖片提前存在。
- UI block 插入後，所有引用圖片必須可讀。
- `public/images/sillytavern` 中不允許留下未引用的 WebP。

此驗證已加入完整 `npm run quality` 流程。

## 4. 測試

新增或擴充測試涵蓋：

- 合法截圖 block 解析。
- 外部網址、路徑穿越、錯誤格式、空白 alt 與異常尺寸拒絕。
- 三面板、編號、callout 數量、唯一 ID／路徑與 metadata 完整性。
- `figure`、`figcaption`、lazy loading、base path、原尺寸連結。
- `section`、`aria-labelledby`、`details`、`summary`、有序清單及第一面板預設展開。
- focus、44 px 觸控目標與手機 breakpoint 樣式契約。

完整測試由 104 增加為 108 項。

## 5. 驗收證據

- `format:check`：通過。
- `lint`：通過，無警告。
- `typecheck`：通過。
- `validate:sillytavern`：3 個面板、3 個規劃資產，integration pending。
- 單元／rendered HTML：108/108 通過。
- 無障礙靜態稽核：通過。
- production build：通過。
- GitHub Pages build：42 路由完成預渲染。
- GitHub Pages audit：83 個輸出檔案通過。

測試期間曾發現 Phase 1 改寫附錄時少了一個 `%Regex script%` 字典 marker；已恢復，Phase 3 corpus 維持 77 個可解析 marker。

## 6. 下一階段入口條件

Phase 3 開始前仍需：

1. 確認三張來源圖的 SillyTavern 精確版本、release 或 commit。
2. 準備同版本、同語言、同主題的 Test Mode Input／Output 圖。
3. 將三張 PNG 做隱私複查、轉 WebP，必要時輸出手機閱讀裁切。

