# Phase 4：完整題庫

> 階段定位：將第 6～15 課與綜合練習納入互動系統  
> 前置條件：Phase 3 完成且題目資料格式穩定  
> 階段產物：完整課程題庫、練習中心、綜合測驗與錯題重練

---

## 1. 階段目標

將已驗證的 ExercisePanel 與判題系統擴展至第 6～15 課，並建立跨課程練習體驗。

完成後，使用者除了按課學習，也能進行階段綜合測驗、查看未完成項目與重練錯題。

---

## 2. 開發內容

### 2.1 遷移第 6～10 課

- 遷移第 6～10 課現有題目。
- 加入貪婪、非貪婪、分組、lookaround、flags 等測試案例。
- 特別測試跨行、停止點、全域匹配與捕捉組跑位。
- 建立第 6～10 課綜合練習，取代目前不存在的 Markdown 連結。

### 2.2 遷移第 11～15 課

- 遷移現有章末練習。
- 補足每課的基礎、除錯與應用題。
- 第 11 課涵蓋 thinking 正常與缺尾標籤情況。
- 第 12 課涵蓋 story／content 與 HTML card。
- 第 13 課涵蓋 UpdateVariable、Analysis、JSONPatch。
- 第 14 課涵蓋 choice／action，但不在網站實際執行 slash command。
- 第 15 課涵蓋多條規則順序與完整輸出系統。

### 2.3 綜合練習

建立：

- 第 1～5 課綜合練習。
- 第 6～10 課綜合練習。
- 第 11～15 課綜合練習。
- 可選全課程最終挑戰。

綜合題不可只是原題複製，應將多個觀念放入同一情境。

### 2.4 練習中心

- 依課程、階段、難度與題型篩選。
- 顯示未開始、進行中、已通過、看過答案。
- 可選只顯示未完成。
- 提供隨機練習。
- 顯示題目數與完成比例。

### 2.5 錯題重練

- 收集未通過或多次嘗試的題目。
- 允許排除已穩定通過的題目。
- 查看答案的題目可列為建議複習。
- 不保存使用者貼入的私密測試原文。

### 2.6 規則順序題

- 支援 drag-and-drop 或鍵盤可操作排序。
- 自動檢查執行順序。
- 提供順序錯誤造成的結果說明。
- 手機可用按鈕上移／下移，不能只依賴拖曳。

### 2.7 題庫品質

- 每題必須有教學目的。
- 避免多題只改角色名字。
- 測試案例涵蓋正常與常見 AI 格式漂移。
- 應用題須標明是否忠實模擬 SillyTavern 或只模擬文字替換。

---

## 3. 預計新增／異動檔案

### 3.1 新增檔案

| 路徑 | 用途 |
|---|---|
| `src/content/exercises/lesson-06/*.yaml` ～ `lesson-15/*.yaml` | 第 6～15 課題目 |
| `src/content/exercises/challenges/beginner/*.yaml` | 第 1～5 課綜合題 |
| `src/content/exercises/challenges/intermediate/*.yaml` | 第 6～10 課綜合題 |
| `src/content/exercises/challenges/applied/*.yaml` | 第 11～15 課綜合題 |
| `src/pages/practice/index.astro` | 練習中心 |
| `src/pages/practice/lessons.astro` | 依課程練習 |
| `src/pages/practice/challenges.astro` | 綜合測驗 |
| `src/pages/practice/review.astro` | 錯題重練 |
| `src/components/practice/PracticeFilters.*` | 篩選器 |
| `src/components/practice/PracticeCard.astro` | 題目摘要卡 |
| `src/components/practice/PracticeSession.*` | 連續練習流程 |
| `src/components/exercise/OrderingExercise.*` | 規則排序題 |
| `src/lib/practice/select-questions.ts` | 篩選與隨機選題 |
| `src/lib/practice/review-queue.ts` | 錯題隊列 |
| `tests/content/lesson-06-15.test.ts` | 完整題庫驗證 |
| `tests/content/challenges.test.ts` | 綜合題驗證 |
| `tests/unit/review-queue.test.ts` | 錯題選取邏輯 |
| `tests/e2e/practice-center.spec.ts` | 練習中心 E2E |

### 3.2 異動檔案

| 路徑 | 異動內容 |
|---|---|
| `src/content/lessons/06-*.mdx` ～ `15-*.mdx` | 插入互動題目 |
| `src/content.config.ts` | 加入 challenge 與 ordering schema |
| `src/components/exercise/ExercisePanel.*` | 支援新題型與練習 session |
| `src/lib/grading/graders/*.ts` | 新增順序與進階題型判題 |
| `src/lib/storage/exercise-progress.ts` | 增加錯題與最近嘗試資訊 |
| `src/pages/progress.astro` | 顯示三階段題目進度 |
| `src/components/common/SiteHeader.astro` | 啟用練習中心入口 |
| `scripts/validate-exercises.ts` | 驗證完整題庫與綜合題 |
| `.github/workflows/ci.yml` | 執行全部題庫測試 |

---

## 4. 建議實作順序

1. 遷移第 6～10 課。
2. 建立第 6～10 課綜合練習。
3. 遷移並補強第 11～15 課。
4. 建立其餘綜合練習。
5. 建立練習中心與篩選。
6. 建立錯題重練。
7. 加入排序題與完整題庫測試。

---

## 5. 手動驗收任務

### 5.1 題庫

- [ ] 第 6～15 課每課都有可操作題目。
- [ ] 第 11～15 課不再只有單一章末題。
- [ ] 第 6～10 課綜合練習連結不再失效。
- [ ] 三階段綜合練習都能完成。
- [ ] 進階 Regex 的錯誤回饋仍可理解。
- [ ] lookbehind 不支援時有瀏覽器相容性提示。

### 5.2 練習中心

- [ ] 可依階段、課程、難度與題型篩選。
- [ ] 篩選結果數量正確。
- [ ] 隨機練習不包含 draft 題目。
- [ ] 題目完成後清單狀態即時更新。
- [ ] 空結果提供清除篩選入口。

### 5.3 錯題重練

- [ ] 失敗題目會進入複習清單。
- [ ] 看過答案的題目可被標記為建議複習。
- [ ] 重練通過後狀態正確更新。
- [ ] 沒有錯題時顯示適當空狀態。

### 5.4 排序題

- [ ] 桌面可拖曳排序。
- [ ] 鍵盤與手機可用上下移動按鈕。
- [ ] 錯誤順序顯示具體影響。
- [ ] 正確順序可通過並保存。

---

## 6. 自動驗收任務

### 6.1 題庫完整性

- [ ] 所有第 6～15 課 published 題目通過 schema。
- [ ] 所有參考答案通過全部測試。
- [ ] 每階段至少有一份 published 綜合練習。
- [ ] 綜合題 ID、slug 與 order 唯一。
- [ ] draft 題目不進入正式題數與隨機題庫。

### 6.2 篩選與錯題

- [ ] 多條件篩選交集正確。
- [ ] 隨機題只從合格候選中選取。
- [ ] review queue 優先選擇未通過與看過答案題目。
- [ ] 通過狀態與 attempts 更新正確。
- [ ] 進度 migration 不破壞 Phase 3 舊資料。

### 6.3 E2E

- [ ] 完成一組綜合練習。
- [ ] 使用篩選器找到指定題型。
- [ ] 失敗題進入錯題重練。
- [ ] 重練通過後更新清單。
- [ ] 手機完成排序題。

### 6.4 CI

```text
npm run validate:exercises
npm run test:content
npm run test
npm run test:e2e
npm run build
```

---

## 7. 完成條件

- 第 1～15 課形成完整互動題庫。
- 三階段綜合練習可用。
- 練習中心、篩選、隨機練習與錯題重練完成。
- 所有參考答案由 CI 驗證。
- 舊進度資料可正常升級。
- 桌面、手機與鍵盤流程通過。

---

## 8. 不在本階段範圍

- 經典案例庫正式內容。
- 雲端帳號或跨裝置同步。
- 公開排行榜。
- 使用者上傳題目。

