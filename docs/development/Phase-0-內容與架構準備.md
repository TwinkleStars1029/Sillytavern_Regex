# Phase 0：內容與架構準備

> 階段定位：建立後續所有開發工作的共同基礎  
> 前置條件：現有 Markdown 教材可正常讀取  
> 階段產物：可建置的 Astro 專案、教材 schema、15 課路由資料與內容驗證工具

---

## 1. 階段目標

本階段不追求完整網站畫面，而是先建立穩定、可驗證、可持續擴充的專案骨架。

完成後應達成：

- Astro 與 TypeScript 專案可以在本機啟動及建置。
- 15 課都有獨立 metadata，第 1、2 課在網站資料層中已拆分。
- lesson、exercise、example 等內容資料具有明確 schema。
- 原始教材保留，不直接覆寫。
- 內容錯誤、重複 ID、失效連結與錯誤答案能由工具檢查。
- CI 可以執行 typecheck、內容驗證與 build。

---

## 2. 開發內容

### 2.1 初始化專案

- 建立 Astro 專案。
- 啟用 TypeScript strict mode。
- 設定 Markdown／MDX 支援。
- 設定繁體中文、時區、網站基本 metadata。
- 建立開發、建置、預覽、測試與內容檢查指令。
- 確認中文路徑與 Windows 開發環境可正常運作。

### 2.2 建立目錄與分層

- 建立 `src/content` 教材資料層。
- 建立 `src/components`、`src/layouts`、`src/pages`。
- 建立 Regex、判題、儲存與內容處理的 `src/lib` 分層。
- 建立內容遷移與驗證腳本目錄。
- 建立 unit、fixture 與 e2e 測試目錄。

### 2.3 定義內容 schema

至少定義：

- Lesson schema
- Exercise schema
- Example schema
- Cheatsheet schema
- Glossary schema

Lesson 必填欄位至少包含：

- `id`
- `order`
- `slug`
- `title`
- `description`
- `stage`
- `objectives`
- `status`
- `updatedAt`

Exercise 必填欄位至少包含：

- `id`
- `lessonId`
- `order`
- `title`
- `type`
- `prompt`
- `tests`
- `referenceAnswer`
- `explanation`
- `status`

### 2.4 建立 15 課資料

- 將 `ch1-2.md` 規劃為網站上的第 1、2 課。
- 建立 1～15 的唯一 ID、order 與 slug。
- 設定三階段分類：beginner、intermediate、applied。
- 為各課補標題、摘要、目標、預估時間與先備課程。
- 暫時無法完成的內容使用 `draft` 或 `coming-soon`，不可使用空白 published 頁面。

### 2.5 建立內容遷移工具

- 讀取現有 Markdown。
- 保留原始檔案，不進行覆寫。
- 可產生待整理的 MDX 草稿或遷移報告。
- 將 `.md` 連結列為待轉路由項目。
- 列出 code fence、標題階層與答案格式異常。

### 2.6 建立內容驗證工具

驗證項目：

- ID、slug、order 是否重複。
- 課程 order 是否完整涵蓋 1～15。
- exercise 所指 lesson 是否存在。
- published 內容是否具備所有必填欄位。
- 內部連結是否存在。
- code fence 是否成對。
- published 題目是否具有測試案例。
- 參考答案是否能通過全部測試；判題引擎未完成前可先保留介面與跳過標記。

### 2.7 建立基礎 CI

- 安裝依賴。
- 執行格式與型別檢查。
- 執行內容 schema 驗證。
- 執行連結檢查。
- 執行 Astro build。

---

## 3. 預計新增／異動檔案

> 下列為目標專案結構。實際套件版本產生的設定檔名稱可調整，但職責不可省略。

### 3.1 新增檔案

| 路徑 | 用途 |
|---|---|
| `package.json` | 專案依賴與 scripts |
| `astro.config.mjs` | Astro、MDX、網站 URL 與建置設定 |
| `tsconfig.json` | TypeScript strict 設定 |
| `src/content.config.ts` | 所有 Content Collections schema |
| `src/content/lessons/*.mdx` | 15 課網站教材資料 |
| `src/content/exercises/.gitkeep` | 題目資料目錄占位 |
| `src/content/examples/.gitkeep` | 案例資料目錄占位 |
| `src/content/cheatsheets/.gitkeep` | 速查表目錄占位 |
| `src/content/glossary/.gitkeep` | 字典目錄占位 |
| `src/pages/index.astro` | 最小可建置首頁 |
| `src/layouts/BaseLayout.astro` | 全站 HTML 骨架 |
| `src/styles/tokens.css` | 色彩、字級、間距 tokens |
| `src/styles/global.css` | 全域基本樣式 |
| `scripts/migrate-content.ts` | 教材遷移輔助工具 |
| `scripts/validate-content.ts` | schema 以外的內容規則驗證 |
| `scripts/check-links.ts` | 內部連結檢查 |
| `tests/unit/content-schema.test.ts` | schema 單元測試 |
| `.github/workflows/ci.yml` | 基礎 CI |
| `.gitignore` | 忽略建置與本機檔案 |
| `README.md` | 本機開發與指令說明 |

### 3.2 異動檔案

| 路徑 | 異動內容 |
|---|---|
| `docs/網站開發手冊.md` | 原則上不修改；若實作決策改變才同步更新 |
| 現有 `ch*.md` | 不修改，僅作為遷移來源 |
| `content/course/前言：Regex簡介.md` | 不修改，僅作為遷移來源 |
| `content/course/課綱.md` | 不修改，僅作為課程 metadata 來源 |

---

## 4. 建議實作順序

1. 初始化 Astro 與 TypeScript。
2. 建立資料夾與 BaseLayout。
3. 定義 Lesson schema。
4. 建立 15 課最小 metadata。
5. 定義其他內容 schema。
6. 建立遷移與驗證腳本。
7. 建立 CI。
8. 執行完整建置與內容檢查。

---

## 5. 手動驗收任務

- [ ] 在全新環境依 README 安裝後能啟動開發伺服器。
- [ ] 首頁可正常開啟，中文沒有亂碼。
- [ ] 手動查看 15 課 metadata，課號、名稱與階段正確。
- [ ] 第 1、2 課各自有獨立 slug 與內容入口。
- [ ] `draft`／`coming-soon`／`published` 狀態顯示邏輯有文件說明。
- [ ] 原始 Markdown 的內容與時間戳沒有被遷移工具覆寫。
- [ ] 在一個 lesson 故意移除 title，內容驗證會失敗。
- [ ] 故意建立重複 slug，內容驗證會指出衝突來源。
- [ ] 故意加入不存在的內部連結，連結檢查會報錯。
- [ ] Windows PowerShell 下所有 npm scripts 可執行。

---

## 6. 自動驗收任務

### 6.1 必要指令

```text
npm ci
npm run typecheck
npm run validate:content
npm run check:links
npm run test
npm run build
```

### 6.2 自動測試案例

- [ ] 15 課 order 恰好為 1～15。
- [ ] lesson ID 與 slug 全部唯一。
- [ ] 所有 published lesson 具備必填欄位。
- [ ] 所有 stage 值符合 enum。
- [ ] 所有 prerequisites 指向存在的 lesson。
- [ ] 所有 published exercise 指向存在的 lesson。
- [ ] 空白 `1~5課的練習題.md` 不會讓遷移工具崩潰。
- [ ] 中文檔名可被工具正確讀取。
- [ ] Astro production build 成功。
- [ ] CI 在任一必要檢查失敗時不進行部署。

---

## 7. 完成條件

以下條件全部成立才可進入 Phase 1：

- 15 課都有有效且唯一的路由資料。
- 第 1、2 課已在網站資料層拆分。
- 內容 schema 與驗證指令已納入 CI。
- 本機與 CI 均可完成 production build。
- 原始教材未被破壞。
- 已知缺檔與空檔以明確狀態處理，不會產生失效頁面。

---

## 8. 不在本階段範圍

- 完整視覺設計。
- Regex Playground。
- 自動判題。
- 全部教材逐字校對。
- 案例庫正式內容。
- 正式站部署。
