# Phase 2：Regex Playground

> 階段定位：建立安全、可視化、接近 SillyTavern 使用方式的站內 Regex 實驗室  
> 前置條件：Phase 1 完成  
> 階段產物：自由 Playground、可重用 Regex 執行核心與安全 HTML 預覽

---

## 1. 階段目標

使用者可以在站內輸入 Pattern、Flags、Replace 與測試文字，立即查看匹配、高亮、捕捉組與替換結果，不必前往外部 Regex 網站。

任何錯誤或高成本 Regex 都不能讓主頁面失去回應；任何使用者產生的 HTML 都不能在主頁面任意執行。

---

## 2. 開發內容

### 2.1 Playground 介面

- Pattern 編輯欄。
- Flags 輸入與 `g`、`i`、`m`、`s`、`u` 快速切換。
- Replace 編輯欄。
- 測試原文編輯區。
- 執行、重設、清除與複製按鈕。
- 可選即時執行；需 debounce。
- 顯示執行時間與匹配數量。

### 2.2 輸入解析

支援：

- Pattern 與 Flags 分離。
- `/pattern/flags` 格式。
- 跳脫斜線。
- 字元集合中的斜線。
- 空 flags。
- 無效與重複 flags 的友善錯誤。

不得以簡單的 `split('/')` 實作。

### 2.3 Regex Worker

- 所有使用者 Regex 在 Web Worker 執行。
- timeout 預設 300～500ms。
- 超時終止 Worker 並重建。
- 設定最大輸入長度與最大匹配數量。
- 處理零長度匹配。
- 回傳結構化錯誤，不將 Worker 原始 exception 直接顯示給使用者。

### 2.4 匹配與捕捉組

- 高亮完整匹配。
- 多個匹配使用可辨識標號。
- 顯示每筆 match 的 index、內容與捕捉組。
- named groups 可用時一併顯示。
- 內部可使用 `d` flag 取得索引，但不得改變使用者規則語意。
- 不支援捕捉組索引時安全降級。

### 2.5 Replace

- 支援 `$1`～`$99` 等 JavaScript replacement 行為。
- 支援 SillyTavern `{{match}}`。
- 沒有 `g` 時只替換第一筆。
- Replace 留空時可正確刪除。
- 顯示純文字輸出與差異概念。

### 2.6 HTML 預覽

- 預設顯示純文字。
- 使用者主動切到「渲染預覽」才建立 iframe。
- 使用 sandbox iframe 且不得允許 scripts。
- 使用 CSP 阻擋外部資源、導覽、表單與 script。
- 清除事件屬性與危險 URL。
- iframe 不得存取父頁 DOM 或 localStorage。

### 2.7 中文錯誤與警告

- Regex 語法錯誤。
- 無效 flag。
- 執行逾時。
- 輸入過長。
- 匹配過多。
- Replace 引用可能不存在的捕捉組。
- 瀏覽器不支援某語法。

### 2.8 教材整合介面

- Playground 接受 props 或序列化資料載入初始內容。
- 提供「在 Playground 開啟」URL 或 session 介面。
- 不將大段聊天內容預設寫入 URL。
- 建立未來 ExercisePanel 可呼叫的核心 API。

---

## 3. 預計新增／異動檔案

### 3.1 新增檔案

| 路徑 | 用途 |
|---|---|
| `src/pages/playground.astro` | 自由 Playground 頁面 |
| `src/components/playground/RegexPlayground.*` | 主互動元件 |
| `src/components/playground/RegexEditor.*` | Pattern、Flags、Replace |
| `src/components/playground/TestTextEditor.*` | 測試原文 |
| `src/components/playground/MatchHighlighter.*` | 安全匹配高亮 |
| `src/components/playground/CaptureGroupTable.*` | 捕捉組結果 |
| `src/components/playground/ReplacementResult.*` | 純文字替換結果 |
| `src/components/playground/HtmlPreview.*` | sandbox HTML 預覽 |
| `src/components/playground/RegexErrorMessage.*` | 中文錯誤顯示 |
| `src/lib/regex/parse-pattern.ts` | `/pattern/flags` 解析 |
| `src/lib/regex/normalize-flags.ts` | flags 正規化與驗證 |
| `src/lib/regex/replace.ts` | Replace 與 `{{match}}` 處理 |
| `src/lib/regex/types.ts` | 執行結果與錯誤型別 |
| `src/lib/regex/worker-client.ts` | Worker 呼叫、timeout 與重建 |
| `src/workers/regex.worker.ts` | 隔離 Regex 執行 |
| `src/lib/security/html-preview.ts` | 預覽清理與 CSP 文件產生 |
| `tests/unit/parse-pattern.test.ts` | Pattern parser 測試 |
| `tests/unit/regex-worker.test.ts` | 執行核心測試 |
| `tests/unit/replace.test.ts` | Replace 測試 |
| `tests/e2e/playground.spec.ts` | Playground E2E |
| `tests/fixtures/regex-cases.ts` | 正常、錯誤與邊界案例 |

### 3.2 異動檔案

| 路徑 | 異動內容 |
|---|---|
| `src/pages/index.astro` | 啟用 Playground 入口 |
| `src/components/common/SiteHeader.astro` | 加入 Playground 導覽 |
| `src/styles/tokens.css` | 加入 match、group、error 語意色 |
| `src/styles/layout.css` | Playground 響應式工作區 |
| `package.json` | Worker、測試或 sanitizer 相關依賴 |
| `astro.config.mjs` | Worker 與 CSP 所需設定 |

---

## 4. 建議實作順序

1. 定義 Regex 執行型別。
2. 完成 `/pattern/flags` parser。
3. 完成 Worker 與 timeout。
4. 完成 Replace 與 `{{match}}`。
5. 建立最小 Playground UI。
6. 加入匹配高亮與捕捉組。
7. 加入 HTML sandbox。
8. 補錯誤訊息、手機版與測試。

---

## 5. 手動驗收任務

### 5.1 基本運作

- [ ] 輸入 `佐助` 可找到第一筆。
- [ ] 加入 `g` 後可找到全部。
- [ ] `/佐助/gi` 可被正確解析。
- [ ] `/<story>([\s\S]*?)<\/story>/g` 可處理多行。
- [ ] Replace `$1` 顯示捕捉內容。
- [ ] `{{match}}` 顯示完整匹配。
- [ ] Replace 留空可刪除內容。

### 5.2 邊界與錯誤

- [ ] 未閉合括號顯示中文錯誤，頁面仍可操作。
- [ ] 重複 flag 顯示錯誤。
- [ ] 零長度全域匹配不會無限執行。
- [ ] 高回溯 Regex 超時後頁面仍可立即輸入下一條。
- [ ] 超過輸入長度限制時顯示清楚訊息。
- [ ] 5,000 筆以上匹配依規格停止並警告。

### 5.3 安全

- [ ] 測試文字中的 `<img onerror=...>` 不會在主頁執行。
- [ ] Replace 中的 `<script>` 不會執行。
- [ ] iframe 不能讀取父頁 DOM。
- [ ] iframe 不能送出表單或開啟頂層導覽。
- [ ] 匹配高亮不使用未清理的 `innerHTML`。

### 5.4 體驗

- [ ] 360px 寬度可完整編輯與查看結果。
- [ ] 鍵盤可以切換欄位與執行。
- [ ] 輸入時不會因每個按鍵觸發過量運算。
- [ ] 長輸出可捲動且不推爆版面。

---

## 6. 自動驗收任務

### 6.1 Parser

- [ ] 普通 pattern。
- [ ] 斜線格式。
- [ ] 跳脫斜線。
- [ ] 字元集合中的斜線。
- [ ] 空 flags。
- [ ] 無效 flags。
- [ ] 重複 flags。

### 6.2 執行引擎

- [ ] `g` 與非 `g` 行為正確。
- [ ] `i`、`m`、`s`、`u` 行為正確。
- [ ] 多行匹配正確。
- [ ] 捕捉組與 named groups 正確。
- [ ] 零長度匹配會推進索引。
- [ ] 匹配數量限制生效。
- [ ] timeout 會終止並重建 Worker。
- [ ] Worker 錯誤不會造成未處理 promise rejection。

### 6.3 Replace 與安全

- [ ] `$1`、`$2` 正確。
- [ ] `{{match}}` 正確。
- [ ] 空 Replace 正確。
- [ ] 沒有 `g` 只替換第一筆。
- [ ] HTML 預覽 CSP 包含必要限制。
- [ ] 危險元素與事件屬性不會執行。

### 6.4 E2E

- [ ] 使用者可輸入、執行、查看 match 與替換結果。
- [ ] 語法錯誤可修正後重新執行。
- [ ] timeout 後可執行正常 Regex。
- [ ] 手機 viewport 可切換結果 tabs。

---

## 7. 完成條件

- Playground 支援教材目前使用的主要 JavaScript Regex 語法。
- 匹配、捕捉組與替換結果正確。
- timeout、零長度匹配與匹配上限均有防護。
- HTML 預覽通過安全測試。
- 核心 API 可供下一階段 ExercisePanel 重用。
- 所有必要自動測試與 production build 通過。

---

## 8. 不在本階段範圍

- 題目自動判分。
- 錯題紀錄。
- 多種 Regex 語言引擎。
- 執行 SillyTavern slash command。
- 直接匯入或修改 SillyTavern 設定。

