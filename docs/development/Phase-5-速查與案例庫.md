# Phase 5：速查表與經典案例庫

> 階段定位：把網站從線性課程擴充成可日常查詢的 SillyTavern Regex 工具庫  
> 前置條件：Phase 4 完成  
> 階段產物：模板速查、案例分類、篩選、搜尋與一鍵載入 Playground

---

## 1. 階段目標

讓已完成課程或只想快速解決問題的使用者，可以依需求找到可理解、可測試、可複製的 Regex 範例。

案例庫必須以資料驅動，新增案例時不需要另外編寫專用頁面程式。

---

## 2. 開發內容

### 2.1 遷移速查表

- 遷移 `6~10課的模板速查表.md`。
- 遷移 `11~15課的模板速查表.md`。
- 補寫或整理第 1～5 課速查表。
- 每個模板拆成獨立可索引項目。
- 提供 Pattern、Flags、Replace 分欄顯示。
- 提供複製與載入 Playground。

### 2.2 案例分類

至少包含：

- 清除與隱藏
- 標籤解析
- HTML 卡片
- 角色狀態與變數
- 選項與互動
- 完整輸出系統

每個案例可設定：

- 難度
- 對應課程
- 使用標籤
- 是否使用 HTML
- 是否需要特定 flags
- 是否有相容性警告

### 2.3 案例頁

固定呈現：

- 使用情境。
- 原始輸入。
- Find／Flags／Replace。
- 替換結果。
- 規則拆解。
- Affects 建議。
- Ephemerality 建議。
- 執行順序。
- 常見失敗格式。
- 風險與適用限制。
- 一鍵載入 Playground。

### 2.4 篩選與搜尋

- 關鍵字搜尋標題、摘要與標籤。
- 依分類、難度、課程與功能篩選。
- URL 保存篩選狀態。
- 顯示結果數量。
- 搜尋無結果時提供建議。
- 後續可加入靜態全文搜尋索引。

### 2.5 一鍵複製與載入

- 分別複製 Find、Flags、Replace。
- 複製 `/pattern/flags` 完整形式。
- 一鍵載入 Playground。
- 保留多行與反斜線。
- 顯示複製成功與失敗狀態。
- 不把大型 sample input 全部塞進 URL。

### 2.6 SillyTavern 設定資訊

- 依官方文件使用目前欄位名稱。
- 清楚區分教學建議與必須設定。
- 涉及 Affects、Ephemerality、Global／Scoped 與執行順序時附警告。
- 標示網站最後核對官方文件日期。

### 2.7 字典

- 建立 Regex 與 SillyTavern 常用術語。
- 每個術語有白話解釋、語法與相關課程。
- 內文首次出現進階術語時可連到字典。

---

## 3. 預計新增／異動檔案

### 3.1 新增檔案

| 路徑 | 用途 |
|---|---|
| `src/content/cheatsheets/beginner/*.yaml` | 第 1～5 課模板 |
| `src/content/cheatsheets/intermediate/*.yaml` | 第 6～10 課模板 |
| `src/content/cheatsheets/applied/*.yaml` | 第 11～15 課模板 |
| `src/content/examples/*.yaml` | 經典案例資料 |
| `src/content/glossary/*.mdx` | 術語字典 |
| `src/pages/cheatsheets/index.astro` | 速查表總覽 |
| `src/pages/cheatsheets/[slug].astro` | 速查分類頁 |
| `src/pages/examples/index.astro` | 案例庫總覽 |
| `src/pages/examples/[slug].astro` | 案例頁 |
| `src/pages/glossary/index.astro` | 字典頁 |
| `src/pages/sillytavern/index.astro` | SillyTavern 指南入口 |
| `src/components/library/ExampleCard.astro` | 案例卡片 |
| `src/components/library/ExampleFilters.*` | 搜尋與篩選 |
| `src/components/library/RuleBlock.*` | Find／Flags／Replace 顯示 |
| `src/components/library/SillyTavernSettings.astro` | 設定建議 |
| `src/components/library/LoadPlaygroundButton.*` | 載入 Playground |
| `src/lib/library/filter-items.ts` | 搜尋篩選邏輯 |
| `src/lib/playground/share-state.ts` | 安全傳遞 Playground 初始狀態 |
| `scripts/validate-examples.ts` | 案例與輸出驗證 |
| `tests/content/examples.test.ts` | 案例完整性 |
| `tests/unit/filter-items.test.ts` | 篩選測試 |
| `tests/e2e/example-library.spec.ts` | 案例庫 E2E |

### 3.2 異動檔案

| 路徑 | 異動內容 |
|---|---|
| `src/content.config.ts` | 完整 example、cheatsheet、glossary schema |
| `src/pages/playground.astro` | 接收案例初始狀態 |
| `src/components/playground/RegexPlayground.*` | 安全載入案例資料 |
| `src/components/common/SiteHeader.astro` | 啟用速查、案例與字典入口 |
| `src/pages/index.astro` | 顯示熱門或精選案例 |
| `src/content/lessons/*.mdx` | 加入相關案例與字典連結 |
| `scripts/validate-content.ts` | 納入案例驗證 |
| `.github/workflows/ci.yml` | 執行案例參考輸出測試 |

---

## 4. 建議實作順序

1. 完成 cheatsheet 與 example schema。
2. 將既有速查表拆為資料項目。
3. 建立速查表頁與複製功能。
4. 建立案例庫與案例頁。
5. 完成搜尋、篩選與 URL 狀態。
6. 完成載入 Playground。
7. 建立字典與內容交叉連結。
8. 補案例驗證與 E2E。

---

## 5. 手動驗收任務

### 5.1 速查表

- [ ] 第 6～10、11～15 課既有模板完整遷移。
- [ ] 第 1～5 課有可用速查內容或明確準備中狀態。
- [ ] Find、Flags、Replace 不會混在同一欄造成誤複製。
- [ ] 複製內容保留反斜線與換行。
- [ ] 每個模板可載入 Playground 並得到預期結果。

### 5.2 案例庫

- [ ] 可依分類、難度與課程篩選。
- [ ] 關鍵字搜尋可找到中文與 Regex 術語。
- [ ] URL 重開後保留篩選狀態。
- [ ] 無結果狀態可清除篩選。
- [ ] 案例頁包含使用限制與 SillyTavern 設定建議。

### 5.3 Playground 整合

- [ ] 一鍵載入後 Pattern、Flags、Replace、Input 正確。
- [ ] 從案例返回時不丟失必要上下文。
- [ ] 大型 sample 不會造成 URL 過長。
- [ ] 案例 HTML 預覽仍受 sandbox 保護。

### 5.4 字典與連結

- [ ] 字典按中英文名稱可查找。
- [ ] 相關課程與案例連結正確。
- [ ] 內部返回導覽清楚。
- [ ] 官方文件連結有效並標示來源。

---

## 6. 自動驗收任務

### 6.1 內容

- [ ] example ID 與 slug 唯一。
- [ ] category、difficulty、lessonIds 符合 schema。
- [ ] 所有 lessonIds 指向存在課程。
- [ ] 所有 published 案例有 sampleInput 與 expectedOutput。
- [ ] 案例規則執行後符合 expectedOutput。
- [ ] cheatsheet 參考的案例或課程存在。
- [ ] 字典交叉連結不存在失效項目。

### 6.2 搜尋與篩選

- [ ] 中文關鍵字比對正確。
- [ ] 多條件篩選交集正確。
- [ ] draft 項目不出現在正式結果。
- [ ] URL query 可還原狀態。
- [ ] 無效 query 值安全忽略。

### 6.3 E2E

- [ ] 從案例總覽篩選並開啟案例。
- [ ] 複製按鈕輸出正確文字。
- [ ] 載入 Playground 後執行成功。
- [ ] 手機可使用篩選抽屜。
- [ ] 無結果狀態可恢復全部列表。

### 6.4 CI

```text
npm run validate:examples
npm run validate:content
npm run check:links
npm run test
npm run test:e2e
npm run build
```

---

## 7. 完成條件

- 既有速查表均完成資料化與網站呈現。
- 經典案例庫可透過內容資料持續擴充。
- 搜尋、篩選、複製與載入 Playground 正常。
- 所有 published 案例輸出可由 CI 驗證。
- SillyTavern 設定說明已核對官方文件。
- 手機與鍵盤流程通過。

---

## 8. 不在本階段範圍

- 使用者投稿案例。
- 社群評分或留言。
- 遠端同步收藏。
- 直接匯出 SillyTavern 設定 JSON；除非另行定義完整格式與版本相容策略。

