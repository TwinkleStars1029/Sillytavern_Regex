# Phase 1：教材閱讀 MVP

> 階段定位：完成可連續閱讀的 15 課靜態教材網站  
> 前置條件：Phase 0 完成  
> 階段產物：首頁、課程總覽、15 課頁面、響應式導覽與本機課程進度

---

## 1. 階段目標

讓使用者可以從首頁進入課程、依序閱讀 15 課、查看章節目錄、複製程式碼並保存完成進度。

本階段完成後，即使尚未加入互動 Playground，網站仍應是一套可正式閱讀的完整教材。

---

## 2. 開發內容

### 2.1 全站版型

- 建立頁首、主內容區與頁尾。
- 提供桌面與手機導覽。
- 設定繁體中文排版、正文寬度與程式碼樣式。
- 建立深色、淺色與系統主題。
- 加入跳至主內容連結與鍵盤 focus 樣式。

### 2.2 首頁

- 網站定位與簡短說明。
- 「從第 1 課開始」按鈕。
- 「自由 Playground」預留入口；未完成時標示準備中。
- 三階段課程卡片。
- 最近進度與繼續學習入口。
- 非官方 SillyTavern 教學聲明。

### 2.3 課程總覽

- 依 beginner、intermediate、applied 分組。
- 顯示課號、標題、摘要、時間、題目數與狀態。
- `coming-soon` 課程不可呈現為已發布完成內容。
- 顯示各階段完成百分比。

### 2.4 課程頁

- 課程標題與學習目標。
- 左側課程目錄。
- 右側本頁 heading 目錄。
- 上一課／下一課。
- 程式碼語法高亮與複製。
- 注意、提示、錯誤示範等 callout。
- 長表格與長 Regex 的橫向捲動。
- 章末完成按鈕。

### 2.5 Markdown／MDX 元件映射

統一呈現：

- `h1`～`h4`
- `p`、`ul`、`ol`
- `blockquote`
- `code`、`pre`
- `table`
- `details`／`summary`
- 內部與外部連結
- 原文、Find、Replace、結果等專用 callout

### 2.6 本機進度

- 以 localStorage 保存已完成課程。
- 保存主題與字級偏好。
- 首頁顯示「繼續學習」。
- 課程總覽顯示完成狀態。
- localStorage 損壞時安全回復預設值。
- 建立版本欄位供未來 migration。

### 2.7 SEO 與基礎 metadata

- 每頁唯一 title 與 description。
- `lang="zh-Hant"`。
- canonical URL。
- Open Graph 基本資訊。
- sitemap 與 robots 設定。
- 自訂 404 頁。

---

## 3. 預計新增／異動檔案

### 3.1 新增檔案

| 路徑 | 用途 |
|---|---|
| `src/layouts/SiteLayout.astro` | 全站頁首頁尾與 metadata |
| `src/layouts/LessonLayout.astro` | 教材三欄版型 |
| `src/pages/learn/index.astro` | 課程總覽 |
| `src/pages/learn/[slug].astro` | 15 課動態頁面 |
| `src/pages/progress.astro` | 我的進度頁 |
| `src/pages/about.astro` | 網站說明與聲明 |
| `src/pages/404.astro` | 找不到頁面 |
| `src/components/common/SiteHeader.astro` | 頁首 |
| `src/components/common/SiteFooter.astro` | 頁尾 |
| `src/components/common/ThemeToggle.*` | 主題切換 |
| `src/components/lesson/LessonCard.astro` | 課程卡片 |
| `src/components/lesson/LessonSidebar.astro` | 全課程側欄 |
| `src/components/lesson/TableOfContents.astro` | 本頁目錄 |
| `src/components/lesson/LessonNavigation.astro` | 上下課導航 |
| `src/components/lesson/LessonObjectives.astro` | 學習目標 |
| `src/components/lesson/CompleteLessonButton.*` | 完成課程 |
| `src/components/content/CodeBlock.*` | 程式碼與複製 |
| `src/components/content/Callout.astro` | 提示、警告與錯誤示範 |
| `src/lib/storage/progress-store.ts` | 進度讀寫與 migration |
| `src/lib/content/lessons.ts` | 課程排序與查詢 |
| `src/styles/layout.css` | 全站與教材版面 |
| `src/styles/content.css` | 教材 typography |
| `tests/unit/progress-store.test.ts` | 進度單元測試 |
| `tests/e2e/learning-flow.spec.ts` | 閱讀流程測試 |

### 3.2 異動檔案

| 路徑 | 異動內容 |
|---|---|
| `src/pages/index.astro` | 由最小首頁改為正式首頁 |
| `src/layouts/BaseLayout.astro` | 整合 metadata、主題與無障礙結構 |
| `src/styles/tokens.css` | 完整視覺 tokens |
| `src/styles/global.css` | 全域 reset 與基礎元件樣式 |
| `src/content/lessons/*.mdx` | 遷移與整理 15 課正文 |
| `astro.config.mjs` | sitemap、Markdown 與 syntax highlighting 設定 |
| `package.json` | 加入必要 integration 與測試指令 |

---

## 4. 建議實作順序

1. 完成 SiteLayout 與響應式頁首。
2. 完成首頁與課程總覽。
3. 完成 LessonLayout 與動態路由。
4. 遷移 15 課正文。
5. 完成 CodeBlock、Callout 與目錄。
6. 加入上下課導航。
7. 加入 localStorage 進度。
8. 補 SEO、404 與 e2e 測試。

---

## 5. 手動驗收任務

### 5.1 閱讀流程

- [ ] 從首頁點擊後可進入第 1 課。
- [ ] 可用下一課一路前往第 15 課。
- [ ] 第 15 課不顯示不存在的下一課。
- [ ] 每課的課號、標題與正文相符。
- [ ] 目錄點擊後捲動到正確章節。
- [ ] 返回上一頁後閱讀位置行為合理。

### 5.2 內容顯示

- [ ] `<story>`、`<thinking>` 等範例以文字顯示，不會被瀏覽器吞掉。
- [ ] Regex 中的反斜線與 `$1` 沒有消失或被轉義錯誤。
- [ ] 程式碼複製內容與畫面一致。
- [ ] 表格、清單、details 與 blockquote 正常呈現。
- [ ] 所有內部連結都使用網站路由。
- [ ] 外部連結可辨識且安全開啟。

### 5.3 響應式與外觀

- [ ] 360px 寬度沒有水平頁面溢出。
- [ ] 長 Regex 只在程式碼容器內捲動。
- [ ] 768px 與 1280px 版面正常。
- [ ] 深色、淺色、系統主題切換正常。
- [ ] 瀏覽器重開後保留主題設定。
- [ ] 鍵盤可操作所有導覽與完成按鈕。

### 5.4 進度

- [ ] 完成一課後首頁與總覽同步更新。
- [ ] 重新整理後進度仍存在。
- [ ] localStorage 放入無效 JSON 時網站不會白畫面。
- [ ] 清除進度後所有狀態回復。

---

## 6. 自動驗收任務

### 6.1 單元測試

- [ ] 課程依 order 正確排序。
- [ ] 上一課／下一課計算正確。
- [ ] draft 課程不出現在正式列表。
- [ ] localStorage 初始值正確。
- [ ] progress migration 正確。
- [ ] 無效儲存資料可安全回復。

### 6.2 E2E

- [ ] 首頁主要 CTA 進入第 1 課。
- [ ] 課程總覽列出 15 課。
- [ ] 第 1 課可導航到第 2 課。
- [ ] 完成按鈕更新進度。
- [ ] reload 後完成狀態仍存在。
- [ ] 主題切換後 `<html>` 狀態正確。
- [ ] 404 頁可返回首頁。
- [ ] 手機 viewport 可開關導覽抽屜。

### 6.3 品質檢查

```text
npm run typecheck
npm run validate:content
npm run check:links
npm run test
npm run test:e2e
npm run build
```

---

## 7. 完成條件

- 15 課均可正常閱讀。
- 首頁、總覽、課程頁、進度頁與 404 完成。
- 桌面與手機主要流程通過。
- 程式碼複製與教材格式可靠。
- 進度與主題可安全保存。
- 自動測試與 production build 全部通過。

---

## 8. 不在本階段範圍

- Regex 實際執行。
- 自動判題。
- 錯題重練。
- 經典案例正式內容。
- 全文搜尋。

