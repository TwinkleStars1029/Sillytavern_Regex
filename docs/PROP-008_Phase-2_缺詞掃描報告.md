# PROP-008 Phase 2 缺詞掃描報告

> - 狀態：已完成（2026-08-05）
> - 範圍：15 課、課程前言與 SillyTavern 附錄
> - 產出：Phase 3 候選詞清單，不包含新詞條或正文 marker

## 結論

全文掃描 17 份文件，共盤點 25 個尚未收錄的候選詞，在可標記正文中找到 428 處。建議 Phase 3 先處理 11 個高優先詞，其餘 11 個中優先與 3 個低優先候選留待後續批次。

2026-08-05 另依讀者回饋複查教材中的英文與專業用語。這次複查不把所有英文各自建成詞條，而是依「是否會重複出現」、「是否代表穩定的技術概念或 SillyTavern 功能」及「白話改寫是否已足夠」決定處理方式。結果記錄於下方「讀者回饋後的語彙決策」；原始 25 個候選與 428 處證據數仍保留為首次可重跑掃描的基準。

### 首批建議

| 詞彙英文 | 詞彙中文 | 分類 | 出現 | 理由 |
| --- | --- | --- | ---: | --- |
| `Regex` | 正規表示式 | Regex 語法與觀念 | 144 處／17 份 | 課程主題本身尚無獨立字典定義。 |
| `Replace` | 替換 | Regex 語法與觀念 | 74 處／15 份 | 與 Pattern 並列的核心操作，新手容易混淆尋找與替換。 |
| `Escaping` | 跳脫 | Regex 語法與觀念 | 18 處／10 份 | 特殊字元教學的核心概念。 |
| `Quantifier` | 量詞 | Regex 語法與觀念 | 7 處／3 份 | 貫穿星號、加號、問號與貪婪行為。 |
| `HTML` | 超文字標記語言 | 程式與資料概念 | 61 處／13 份 | 從輸出資料到卡片顯示的關鍵分層概念。 |
| `CSS` | 階層式樣式表 | 程式與資料概念 | 27 處／10 份 | 課程反覆區分結構與外觀責任。 |
| `JSON` | JavaScript 物件表示法 | 程式與資料概念 | 6 處／2 份 | JSONPatch 的資料基礎，也用於解釋 Regex 的處理邊界。 |
| `Output contract` | 輸出契約 | 程式與資料概念 | 3 處／3 份 | 後五課用來判定結構完整性的核心方法。 |
| `Data flow` | 資料流 | 程式與資料概念 | 8 處／3 份 | 用來追蹤多條規則的輸入、輸出與除錯順序。 |
| `Reasoning` | 推理欄位 | SillyTavern 功能與設定 | 16 處／5 份 | SillyTavern 中與 AI Response 不同的文字來源。 |
| `Regex script` | Regex 規則腳本 | SillyTavern 功能與設定 | 4 處／4 份 | 連結教材 Regex 與 SillyTavern 規則實體。 |

### 第二批候選

| 詞彙英文 | 詞彙中文 | 分類 | 出現 | 理由 |
| --- | --- | --- | ---: | --- |
| `Wildcard` | 萬用字元 | Regex 語法與觀念 | 1 處／1 份 | 用來解釋點號的匹配角色。 |
| `Character class` | 字元類別 | Regex 語法與觀念 | 1 處／1 份 | 讀懂方括號與空白類別時需要。 |
| `Non-capturing group` | 非捕獲組 | Regex 語法與觀念 | 5 處／2 份 | 與捕獲組責任不同，課程已明確對照。 |
| `JavaScript` | JavaScript 程式語言 | 程式與資料概念 | 11 處／7 份 | 說明網頁互動、Regex 引擎與執行行為的來源。 |
| `HTML attribute` | HTML 屬性 | 程式與資料概念 | 2 處／2 份 | 將資料放入標籤屬性時需要單獨解釋安全邊界。 |
| `data-* attribute` | `data-*` 資料屬性 | 程式與資料概念 | 0 處／0 份 | 詞彙出現在標題或行內程式碼，掃描器依 marker 規則排除；仍保留作為人工候選。 |
| `Idempotency` | 冪等性 | 程式與資料概念 | 3 處／2 份 | 解釋同一條規則重複執行時的穩定性。 |
| `Fallback` | 備援處理 | 程式與資料概念 | 14 處／5 份 | 用來處理輸入結構不完整或較舊格式。 |
| `Test Mode` | 測試模式 | SillyTavern 功能與設定 | 8 處／6 份 | 用於驗證規則是否在目前設定中生效。 |
| `Macros` | 巨集 | SillyTavern 功能與設定 | 7 處／1 份 | 影響 Find Regex 是否先展開 SillyTavern 變數。 |
| `Min Depth / Max Depth` | 最小／最大訊息深度 | SillyTavern 功能與設定 | 2 處／1 份 | 控制規則套用的訊息深度範圍。 |

### 低優先候選

| 詞彙英文 | 詞彙中文 | 分類 | 出現 | 理由 |
| --- | --- | --- | ---: | --- |
| `Markdown` | Markdown 標記語言 | 程式與資料概念 | 2 處／2 份 | 課程內容與顯示格式會提及，但不是主線。 |
| `API` | 應用程式介面 | 程式與資料概念 | 3 處／2 份 | 僅在輸出與外部系統邊界中出現。 |
| `Run On Edit` | 編輯時執行 | SillyTavern 功能與設定 | 1 處／1 份 | 只在特定編輯流程中需要，非課程預設。 |

## 讀者回饋後的語彙決策

### 新增獨立詞條

下列概念會重複使用，或具有穩定且不能只靠逐字翻譯理解的技術意義，應於 Phase 3 建立正式詞條。

| 詞彙英文 | 詞彙中文 | 分類 | 處理理由 |
| --- | --- | --- | --- |
| `Replace` | 替換內容 | Regex 語法與觀念 | 與 Pattern、Input 並列，是整門課的核心操作。 |
| `Input` | 測試原文 | Regex 語法與觀念 | 從第一課開始反覆使用，需與 Pattern、match 及 Replace 區分。 |
| `thinking block` | 思考區塊 | 程式與資料概念 | 是教材重複使用的輸出格式；定義必須明確說明它不等於 SillyTavern 的獨立 Reasoning 欄位。 |
| `Nested structure` | 巢狀結構 | 程式與資料概念 | 用較廣的詞條同時解釋物件裡還有物件、HTML 標籤及卡片的巢狀關係。 |
| `Quick Replies` | 快速回覆 | SillyTavern 功能與設定 | 是 SillyTavern 的功能，不應與 STscript 視為同義詞。 |
| `HTML attribute` | HTML 屬性 | 程式與資料概念 | 多課反覆出現，並與輸出安全直接相關；保留 `attribute`、`HTML attribute` 為別名。 |
| `Wildcard` | 萬用字元 | Regex 語法與觀念 | 是標準 Regex 用語，用來解釋點號的匹配角色。 |
| `Backtracking` | 回溯 | Regex 語法與觀念 | 是說明貪婪匹配與 Regex 引擎行為的標準概念。 |
| `dotAll mode` | 點號跨行模式 | Regex 語法與觀念 | 說明 `s` flag 為什麼能讓點號匹配換行；單靠通用 Flags 詞條不足以解釋。 |
| `Reasoning block` | 推理區塊／推理欄位 | SillyTavern 功能與設定 | 是與 AI Response 不同的獨立資料來源；將 `reasoning block` 列為別名。 |
| `Test Mode` | 測試模式 | SillyTavern 功能與設定 | 多課與附錄都使用，是實際驗證規則的介面功能。 |
| `HTML sanitization` | HTML 淨化 | 程式與資料概念 | 重複出現於第 5、7～9、12～14 課與前言，是輸出安全邊界的核心概念。 |
| `choice block` | 選項區塊 | 程式與資料概念 | 是第 14～15 課的核心輸出格式；必須說明 choice 資料本身不會產生點擊互動。 |

`Quick Reply` 目前是 `STscript` 的別名，但兩者不是同一概念。Phase 3 建立 `Quick Replies` 詞條時，應從 `STscript` 移除 `Quick Reply` 別名。

### 併入既有詞條或作為別名

| 詞彙英文 | 詞彙中文 | 歸屬詞條 | 調整方式 |
| --- | --- | --- | --- |
| `Find` | 尋找規則 | Pattern／模式 | 將 `Find` 加入別名，並將詞條說明改為「Find／Find Regex 欄位使用的尋找規則」。 |
| `replacement` | 替換結果／替換語法 | Replace／替換 | 作為新 `Replace` 詞條的別名；正文依語境優先改成「替換結果」或「替換語法」。 |
| `Alter Chat Display` | 只變更聊天顯示 | Ephemerality／暫時性 | 已是別名，保留。 |
| `Alter Outgoing Prompt` | 只變更送出提示 | Ephemerality／暫時性 | 新增為別名，並在定義中與 Alter Chat Display 對照。 |
| `outgoing prompt` | 送給模型的提示 | Ephemerality／暫時性 | 新增為別名；正文第一次出現先寫「送給模型的提示（outgoing prompt）」。 |
| `display-only` | 僅改顯示 | Ephemerality／暫時性 | 不保留為獨立詞，正文改用官方設定名稱 `Alter Chat Display（只改顯示）`。 |
| `ephemeral` | 暫時性的 | Ephemerality／暫時性 | 新增英文形容詞別名；正文先寫「暫時性（ephemeral）設定」。 |

### 不建詞條，直接改寫正文

下列詞只在局部描述中出現，並有更清楚的日常中文可用；新增字典詞條反而會增加讀者的學習負擔。

| 詞彙英文 | 詞彙中文 | 正文建議 |
| --- | --- | --- |
| `ASCII period` | 半形句點 | 正文使用「半形句點 `.`」；這裡不需要讀者先理解 ASCII。 |
| `click event` | 點擊事件 | 第一次寫成「點擊事件（click event）」，後續只用「點擊事件」。 |
| `click handler` | 點擊事件處理器 | 第一次寫成「點擊事件處理器（click handler）」，後續只用中文。 |
| `tag-only rule` | 只刪標籤、不刪內容的規則 | 直接使用白話中文；`tag-only` 不是本課需要記憶的通行術語。 |

### `global` 的歧義

教材中的 `global` 同時指兩個不同概念，不應建立一個模糊的 `global` 詞條：

| 詞彙英文 | 詞彙中文 | 處理方式 |
| --- | --- | --- |
| `g` flag／`global` | 全域尋找 | 代表完成一筆後繼續尋找下一筆。正文改寫為「全域尋找（global）」，並併入 `Flags`／`g flag` 的說明。 |
| `Global script` | 全域規則腳本 | 指 SillyTavern 中套用所有角色的規則範圍，沿用現有 `Global script` 詞條。 |

## 掃描方法

- 候選詞與優先級維護在 `content/glossary/phase-2-candidates.ts`。
- `npm run audit:glossary:gaps` 會掃描 17 份正式文件，並可用 `--category`、`--priority` 及 `--format` 篩選。
- 掃描使用 Markdown AST，排除標題、程式碼、連結、HTML、圖片與已存在的 `%term%` marker，因為這些位置不應自動成為新 marker。
- 掃描器只驗證「候選詞是否真的出現在可標記正文」；候選詞的教學價值與分類仍是人工判斷。

## Phase 3 交接

> Phase 3 已於 2026-08-06 完成。最終依原 high-priority 候選、提升優先級候選與讀者回饋新增 22 個詞條；字典共 37 詞，17 份文件共保留 77 個經審查 marker。正式詞與本報告的 25 個候選均已拆成 `termZh`／`termEn`，aliases 僅保存其他名稱。實作與驗收紀錄見 `docs/PROP-008_開發手冊.md`。

Phase 3 先依「首批建議」完成原有 11 個高優先詞，再將本次讀者回饋確認的獨立詞條納入分批排程。實作時應同時進行三種工作：

1. 新詞條：完成定義、別名、範例、關聯課程與案例。
2. 既有詞條：補齊 Find、replacement、Alter Outgoing Prompt、outgoing prompt 與 ephemeral 等別名，並修正 `Quick Reply` 與 STscript 的錯誤關聯。
3. 正文改寫：將 ASCII 句點、click event、click handler、tag-only、display-only 及作為 flag 名稱的 global 改成白話中文。

完成詞條後再逐篇審查 marker。不應依 428 個命中點批次自動插入；繼續遵守每段最多一個新概念、同小節通常只標首次的原則。
