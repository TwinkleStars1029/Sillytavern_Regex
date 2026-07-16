# Phase 3：第 1～5 課互動練習

> 階段定位：以初階課程驗證完整題目資料與自動判題流程  
> 前置條件：Phase 2 完成  
> 階段產物：第 1～5 課可操作題目、行為式判題、提示與答題進度

---

## 1. 階段目標

將第 1～5 課現有練習轉為站內互動題目，建立可被後續所有課程共用的 ExercisePanel 與判題引擎。

本階段的重點不是追求題目總量，而是確定資料模型、判題公平性、提示方式與手機操作均可行。

---

## 2. 開發內容

### 2.1 題目盤點與分配

- 將 `ch1-2.md` 的 8 題分配至第 1、2 課。
- 遷移第 3 課 8 題。
- 遷移第 4 課 10 題。
- 遷移第 5 課 7 題。
- 合併或移除內容完全重複的題目。
- 將開放題標為 `open-design`。
- 空白的 `1~5課的練習題.md` 不作為唯一來源。

### 2.2 ExercisePanel

- 題目說明。
- Starter Pattern、Flags、Replace、Input。
- 執行與檢查答案分開。
- 公開測試與隱藏測試結果。
- 分級提示。
- 參考答案與解釋。
- 重設本題。
- 複製規則。
- 上一題／下一題。

### 2.3 判題引擎

依序檢查：

1. Regex 語法。
2. 必要與禁止 flags。
3. 公開測試。
4. 隱藏測試。
5. 匹配內容與數量。
6. 捕捉組。
7. Replace 完整輸出。
8. timeout 與過量匹配。

### 2.4 題型支援

本階段至少完成：

- `regex-find`
- `regex-replace`
- `predict-match`
- `predict-groups`
- `multiple-choice`
- `fix-regex`
- `flags`
- `open-design`

### 2.5 回饋與提示

- 顯示通過案例數量。
- 指出失敗類型，不直接顯示隱藏測試內容。
- 提示分 2～3 層逐步揭露。
- 參考答案收合顯示。
- 查看答案後仍可繼續執行。
- 標記「答案不唯一」。

### 2.6 答題進度

- 記錄 started、passed。
- 記錄 attempts。
- 記錄是否查看答案。
- 顯示本課題目完成數。
- 重開網站後保留。
- 題目版本更新時可選擇保留或失效舊通過紀錄。

### 2.7 題目作者驗證

- 每題參考答案必須通過全部測試。
- 每題至少一個典型錯誤答案必須失敗。
- 隱藏測試不得只複製公開案例。
- 說明文字與真正判題條件一致。

---

## 3. 預計新增／異動檔案

### 3.1 新增檔案

| 路徑 | 用途 |
|---|---|
| `src/content/exercises/lesson-01/*.yaml` | 第 1 課題目 |
| `src/content/exercises/lesson-02/*.yaml` | 第 2 課題目 |
| `src/content/exercises/lesson-03/*.yaml` | 第 3 課題目 |
| `src/content/exercises/lesson-04/*.yaml` | 第 4 課題目 |
| `src/content/exercises/lesson-05/*.yaml` | 第 5 課題目 |
| `src/components/exercise/ExercisePanel.*` | 題目主元件 |
| `src/components/exercise/ExerciseResult.*` | 判題結果 |
| `src/components/exercise/TestCaseSummary.*` | 測試摘要 |
| `src/components/exercise/HintPanel.*` | 分級提示 |
| `src/components/exercise/ReferenceAnswer.*` | 答案與解釋 |
| `src/components/exercise/MultipleChoice.*` | 選擇題 |
| `src/components/exercise/PredictAnswer.*` | 猜結果題 |
| `src/lib/grading/grade-exercise.ts` | 判題入口 |
| `src/lib/grading/graders/*.ts` | 各題型 grader |
| `src/lib/grading/compare-output.ts` | 輸出比較 |
| `src/lib/grading/types.ts` | 判題型別 |
| `src/lib/storage/exercise-progress.ts` | 題目進度 |
| `scripts/validate-exercises.ts` | 題目與參考答案驗證 |
| `tests/unit/grading/*.test.ts` | 各題型判題測試 |
| `tests/content/lesson-01-05.test.ts` | 初階題庫完整性 |
| `tests/e2e/exercise-flow.spec.ts` | 完整作答流程 |

### 3.2 異動檔案

| 路徑 | 異動內容 |
|---|---|
| `src/content.config.ts` | 完整 Exercise schema |
| `src/content/lessons/01-*.mdx` ～ `05-*.mdx` | 插入題目元件或題目區塊 |
| `src/layouts/LessonLayout.astro` | 顯示題目完成度 |
| `src/lib/storage/progress-store.ts` | 整合題目狀態與版本 |
| `src/pages/progress.astro` | 顯示題目完成狀態 |
| `scripts/validate-content.ts` | 呼叫題目驗證 |
| `.github/workflows/ci.yml` | 納入 reference answer 測試 |
| `package.json` | 加入題庫驗證指令 |

---

## 4. 建議實作順序

1. 完成 Exercise schema。
2. 遷移第 1 課少量代表題。
3. 完成 regex-find／regex-replace grader。
4. 完成 ExercisePanel。
5. 完成其他題型 grader。
6. 完成提示、答案與進度。
7. 遷移第 1～5 課全部題目。
8. 建立題目作者驗證與 CI。

---

## 5. 手動驗收任務

### 5.1 作答流程

- [ ] 使用者可從課程正文進入題目。
- [ ] Starter 內容正確載入。
- [ ] 「執行」只顯示 Regex 結果，不先判分。
- [ ] 「檢查答案」執行全部必要測試。
- [ ] 錯誤答案顯示部分通過與失敗類型。
- [ ] 等效但不同字串的正確 Regex 可以通過。
- [ ] 查看提示不會直接展開答案。
- [ ] 查看答案後仍可編輯與重新測試。

### 5.2 題型

- [ ] Find 題可只填 Pattern。
- [ ] Replace 題會檢查輸出。
- [ ] 捕捉組題會檢查 `$1`、`$2`。
- [ ] 猜結果題可接受正確文字答案。
- [ ] 選擇題有清楚的正誤解釋。
- [ ] 修錯題保留原始錯誤規則。
- [ ] 開放題明確顯示答案不唯一。

### 5.3 進度

- [ ] 通過後本課題目數立即更新。
- [ ] attempts 正確累加。
- [ ] 查看答案狀態有記錄。
- [ ] 重新整理後題目狀態保留。
- [ ] 重設輸入不會意外清除歷史完成紀錄。

### 5.4 內容品質

- [ ] 第 1～5 課每題題意與原教材一致。
- [ ] 答案中的反斜線、HTML 標籤與 `$1` 正確顯示。
- [ ] 隱藏測試不會從前端回饋直接洩漏。
- [ ] 手機版輸入與結果區不互相遮擋。

---

## 6. 自動驗收任務

### 6.1 Schema 與內容

- [ ] 所有題目 ID 唯一。
- [ ] 所有題目 lessonId 存在。
- [ ] 每課題目 order 唯一且可排序。
- [ ] published 題目具有 tests、referenceAnswer、explanation。
- [ ] 每題至少一個測試。
- [ ] 參考答案通過全部測試。
- [ ] 典型錯誤 fixture 至少失敗一個測試。

### 6.2 判題器

- [ ] 等效 Regex 不以字串不相等判錯。
- [ ] 必要 flag 缺少時失敗。
- [ ] 額外但允許的 flag 不會誤判。
- [ ] 正向、負向、多行與多筆案例正確。
- [ ] 捕捉組比較正確。
- [ ] Replace 比較正確。
- [ ] timeout 回傳 timed-out。
- [ ] open-design 只檢查最低要求。

### 6.3 E2E

- [ ] 完成一題並保存進度。
- [ ] 部分通過顯示適當訊息。
- [ ] 展開提示與答案。
- [ ] reload 後恢復狀態。
- [ ] 手機 viewport 可完成一整題。

### 6.4 必要指令

```text
npm run validate:content
npm run validate:exercises
npm run test
npm run test:e2e
npm run build
```

---

## 7. 完成條件

- 第 1～5 課所有 published 題目可在站內完成。
- 判題接受行為等效答案。
- 每題參考答案均由 CI 驗證通過。
- 提示、答案、重設與進度流程完整。
- 手機與鍵盤操作通過。
- 題目資料格式可直接擴充到第 6～15 課。

---

## 8. 不在本階段範圍

- 第 6～15 課完整題庫。
- 綜合測驗與錯題重練頁。
- 經典案例庫。
- 雲端進度同步。

