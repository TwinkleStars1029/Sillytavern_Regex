# PROP-012：AI 回覆優化篇開發手冊

- 文件狀態：實作與維護基準
- 建立日期：2026-08-25
- 適用範圍：第 5 課、第 11～15 課、Regex Extension 設定指南及相關課程導覽

## 1. 文件目的

本手冊定義一般 Regex 課程如何銜接 SillyTavern Regex Extension，並固定第 11～15 課的內容責任。後續修改教材時，應維持「課程教判斷與設計、設定指南教介面操作」的分工，避免同一組 Affects、Ephemerality 與 script 欄位說明在多處重複。

這次調整不把第 11 課擴張成所有 Affects 位置的總覽。第 11～15 課共同聚焦模型產生後的 **AI 回覆優化**；User Input、Slash Commands、World Info、Global／Preset／Scoped、Depth、Run On Edit 與 Trim Out 等完整設定保留在 Regex Extension 設定指南。

## 2. 核心教學決策

### 2.1 一般 Regex 與 Regex Extension 的接入口

學習者在前十課已經能描述「找什麼、怎麼換」。第 11 課必須補上酒館資料流：

```plain text
模型產生原始回覆
        ↓
Affects 選擇 AI Response
        ↓
Find Regex 找出目標結構
        ↓
Replace With 清理、保留或重組文字
        ↓
Ephemerality 決定哪個版本交給畫面、後續 Prompt 或聊天資料
```

教學重點是資料從哪裡來、Regex 在流程中負責什麼，以及處理結果交給誰；不是再次逐欄導覽 SillyTavern 介面。

### 2.2 第 5 課與第 11 課的分工

| 課程 | 核心問題 | 教學深度 |
| --- | --- | --- |
| 第 5 課 | 如何讓第一條規則在 SillyTavern 跑起來？ | 最小可用流程、第一次 Test Mode、安全起始設定 |
| 第 11 課 | Regex Extension 能如何優化 AI 回覆？ | AI Response 資料流、能力地圖、thinking 清理案例與來源例外 |

第 5 課是早期操作體驗，第 11 課是正式應用入口。第 11 課不可退回成只介紹面板欄位，也不可只剩一條 thinking 刪除模板。

### 2.3 課程與設定指南的分工

課程正文負責：

- 從玩家需求判斷清理、渲染、驗收或重組任務。
- 說明資料來源、文字契約、失敗結果與能力邊界。
- 說明為何選擇 AI Response，以及顯示版與 Prompt 版的概念差異。
- 用正例、反例與重跑案例驗收 Regex 行為。

Regex Extension 設定指南負責：

- 面板入口、欄位位置、中文與英文名稱。
- Global、Preset、Scoped scripts 的保存範圍。
- Affects 與 Ephemerality 的完整選項。
- Test Mode、排序、Depth、Run On Edit、Trim Out、巨集與除錯器。
- SillyTavern 版本差異與介面圖片。

課程需要設定資訊時，只保留完成當課判斷所需的最小摘要，再連到 `/sillytavern/regex`。不要複製整張設定指南表格。

## 3. 第 11～15 課責任

| 課程 | AI 回覆優化任務 | 主要輸入 | Regex 責任 | 明確不負責 |
| --- | --- | --- | --- | --- |
| 第 11 課 | 清理 | `<thinking>` 與 AI Response | 辨認來源、移除完整區塊、在可靠停止點前容錯 | 生成不存在的推理資料、任意猜測缺尾終點 |
| 第 12 課 | 渲染 | `<story>`／`<content>` | 驗證同名開尾標籤、擷取正文、產生顯示結構 | CSS 外觀、任意 HTML 安全編碼 |
| 第 13 課 | 驗收 | `UpdateVariable`、`Analysis`、`JSONPatch` | 確認必要子區塊完整後才渲染 | 解析 JSON、執行 JSONPatch、修改聊天資料 |
| 第 14 課 | 結構化顯示 | `<choice>` | 擷取標題與內容、產生退化時仍可讀的選項結構 | 監聽點擊、填入輸入框、送出或執行命令 |
| 第 15 課 | 管線整合 | 同一 AI Response 的多種標籤 | 記錄讀取、產生與相依，推導順序並驗收重跑 | 把無相依規則硬排成唯一順序 |

### 3.1 每課定位卡

第 12～15 課開頭應保留精簡定位卡，至少回答：

```plain text
處理來源：哪一段資料
本課任務：清理、渲染、驗收或整合
主要結果：處理後文字交給哪一層
責任邊界：Regex 到哪裡停止
```

定位卡用於維持跨課一致性，不得膨脹成操作說明。

### 3.2 第 11 課的 Reasoning 說明

第 11 課主案例是 AI Response 文字裡的 `<thinking>...</thinking>`。獨立 Reasoning 欄位只作為必要的來源例外：畫面看得到推理，不代表 AI Response 原文一定存在 thinking 標籤。

教材應清楚說明兩者不同，但不應把第 11 課改寫成 Reasoning 功能總覽。完整欄位與顯示設定回到 Regex Extension 設定指南與 SillyTavern 官方文件核對。

## 4. 能力地圖與邊界

第 11 課開頭必須讓讀者先看到完整學習路徑：

```plain text
第 11 課：清理 thinking
第 12 課：渲染 story/content
第 13 課：驗收 UpdateVariable
第 14 課：整理 choice 顯示並辨認互動邊界
第 15 課：整合多條 AI Response 規則
```

AI 回覆優化篇可以承諾：

- 找出、刪除或保留符合 Pattern 的文字。
- 使用捕捉組重排既有資料。
- 將通過契約的文字轉成固定 HTML 結構。
- 讓錯誤格式保留原文，提供除錯線索。
- 依前一步輸出與後一步輸入推導規則順序。

AI 回覆優化篇不可暗示：

- Regex 能創造模型未輸出的資料。
- Replace 產生 `<button>` 就會有互動。
- 顯示 JSONPatch 就等於解析或執行更新。
- Regex Extension 的 `Affects: World Info` 等於世界書 Regex Key。
- HTML class、attribute 或 `<pre>` 會自動完成安全編碼。

## 5. 用語規範

- 能用自然中文清楚表達時，正文優先使用中文；需要對照 SillyTavern 介面或業界固定名稱時，採「中文名稱（English name）」並列，後文再視情境使用較清楚的一種。不要為了顯得專業而保留不必要的英文句子或術語。
- 階段名稱統一使用「AI 回覆優化篇」或「AI 回覆優化」。
- 資料來源使用 `AI Response`，中文說明可寫「AI 回覆」或介面名稱「AI 輸出」。
- `Reasoning` 指 SillyTavern 獨立推理欄位；`thinking` 指回覆文字中的標籤區塊。
- `Ephemerality` 說明結果去向時，必須區分聊天顯示、送給模型的 Prompt 與聊天資料。
- 「渲染」只表示產生顯示結構，不等於 CSS、美化、安全編碼或互動。
- 「驗收」表示符合輸出契約才轉換；零筆匹配可以是正確的失敗結果。

### 5.1 字典掃描與解說卡片

每次完成一批教材文字後，必須執行字典掃描，再逐筆做語意審查：

```plain text
npm run audit:glossary -- --lesson lesson-11
npm run audit:glossary -- --lesson lesson-12
npm run audit:glossary -- --lesson lesson-13
npm run audit:glossary -- --lesson lesson-14
npm run audit:glossary -- --lesson lesson-15
npm run audit:glossary:gaps
```

- 正文使用的概念若已有已發佈字典詞條，應在該課第一次具有教學意義的出現處加上 `%詞彙%`，讓頁面產生解說卡片。
- 同一段落或相鄰段落不必重複標記相同概念；提示卡用來協助第一次理解，不應把每次出現都變成互動元件。
- marker 內容必須能解析到已發佈詞條，且語意必須與該詞條一致；不能因掃描器命中字串就自動全量寫入。
- 若英文術語已有正式中文詞，先把正文改成中文，再使用中文 `termZh` 作 marker；只有介面對照、程式語法或固定格式需要時才保留英文。
- 掃描發現尚未收錄的詞彙時，先用白話中文改寫；只有它會跨課重複出現、確實需要獨立解釋時，才依字典流程新增詞條。
- 修改 marker 後必須執行 `npm run validate:content`、`npm run audit:glossary` 與相關測試，確認解說卡片能安全解析與渲染。

## 6. 題目與案例維護

第 11～15 課的題目應至少共同覆蓋：

- 正常格式。
- 多行與多筆資料。
- 缺尾標籤或必要子區塊缺失。
- 規則順序與資料相依。
- 完成品重跑後保持不變。
- Regex、HTML、CSS、互動程式與資料執行的責任邊界。

若新增 Affects 題目，優先檢查「目標是否真的位於 AI Response」。其他來源可作錯誤選項或導覽提示，不要讓 User Input、Slash Commands 或 World Info 成為本篇新的平行主線。

新增案例時，應同步確認：

- `content/exercises/lesson-11.ts`～`lesson-15.ts`
- `content/examples/index.ts`
- `content/cheatsheets/index.ts`
- `content/course/11~15課的模板速查表.md`
- 相關驗證腳本與題數／案例數斷言

## 7. 導覽與中繼資料

修改課程定位時，至少檢查：

- `content/lessons/index.json` 的 title、description、objectives、updatedAt。
- `app/learn/page.tsx` 的階段名稱、課程引導與直達入口。
- `app/page.tsx` 的首頁階段摘要。
- `content/course/前言：Regex簡介.md` 與 `content/course/課綱.md`。
- 第 15 課結尾與第 16 課開頭是否仍正確區分生成後與生成前流程。

保留既有 lesson slug，避免教材改名造成網址失效。第 11 課雖改為 AI 回覆優化入口，仍沿用 `/learn/hide-thinking-blocks`。

## 8. 驗收標準

內容完成時應符合：

- 第 11 課開頭明確區分一般 Regex 測試與 Regex Extension 自動處理。
- 第 11 課包含 AI Response 的資料流與第 11～15 課能力地圖。
- thinking 仍是第 11 課主要實作，不被完整設定教學沖淡。
- 第 12～15 課均能指出自身在 AI 回覆優化管線中的責任。
- 第 15 課能以來源、目的、讀取、產生與相依關係說明整套管線。
- 課程沒有重複完整的設定指南，也沒有把其他 Affects 來源擴張成主線。
- 課程索引、首頁、學習總覽、前言、課綱與速查表使用一致名稱。
- 內容驗證、內部連結、題庫驗證、typecheck、lint 與 build 通過。

## 9. 發布與版本紀錄

本調整會改變課程名稱、內容定位與導覽文字，屬於使用者可見的教材更新。若後續要求提交、push、發布或部署，必須依根目錄 `AGENTS.md` 檢查版本紀錄，並執行 `npm run prepush:release`。至少同步確認：

- `CHANGELOG.md`
- `content/releases/index.ts`
- `/about` 最新版本卡片
- `/changelog`
- `app/sitemap.ts` 與站內導覽
- `docs/release-checklist.md`
