# PROP-008 字典分類與跨領域詞彙：開發手冊

> - 狀態：進行中
> - 優先級：P2
> - 提案來源：`TODO.md` 的 `PROP-008`
> - 文件日期：2026-08-06
> - 目前進度：Phase 1～3 已完成；下一步為 Phase 4
> - 相關文件：`content/glossary/README.md`、`docs/PROP-008_Phase-2_缺詞掃描報告.md`

## 1. 文件目的

本手冊定義 `PROP-008` 的產品範圍、字典分類、詞彙選取規則、分階段開發順序、預計異動範圍與驗收標準。實作者應以本文件作為 Phase 3～4 的主要交接依據，不需再從 Phase 2 報告自行拼湊決策。

本提案延續 `PROP-007` 已完成的 inline 字典提示功能，但解決的是另一個問題：現有字典只有 15 個詞條，尚未分類，也缺少教材反覆使用的 Regex、程式／資料與 SillyTavern 概念。

核心流程為：

```text
穩定分類資料契約
  → 全文缺詞盤點
  → 編寫詞條與修正既有別名
  → 逐篇審查正文 marker
  → 字典分類 UI 與提示卡分類資訊
  → 自動化與人工驗收
```

## 2. 功能目標

### 2.1 主要目標

- 讓讀者能辨認一個詞彙屬於 Regex、通用程式／資料概念，或 SillyTavern 功能。
- 補齊教材中反覆使用、會阻礙初學者理解的跨領域詞彙。
- 維持單一字典資料來源，字典頁與課程提示卡不得各自複製定義。
- 新增詞彙後逐篇審查 marker，不依全文命中數自動大量插入。
- 在字典頁提供可理解、可操作且支援手機與鍵盤的分類瀏覽方式。
- 在 inline 提示卡顯示分類，協助讀者建立概念邊界。
- 將分類、別名衝突、關聯資料與 marker 完整性納入自動驗證。

### 2.2 非目標

- 不把字典改造成通用程式百科。
- 不因教材中出現英文就一律建立詞條。
- 不在 production runtime 或 CI 呼叫 LLM 判斷分類或自動寫入 marker。
- 不自動標記候選掃描器找到的全部 428 處文字。
- 不在本提案新增讀者自訂詞條、收藏、學習卡或閱讀紀錄。
- 不修改 Regex 執行器、練習評分、Playground 或進度資料格式。
- 不在 `programming-data` 尚未超過 15 個已發佈詞條前預先拆成更多分類。

## 3. 現況與已完成基礎

### 3.1 PROP-007 已提供的能力

目前專案已具備：

- `GlossaryItem` 集中資料。
- `termZh`、`termEn` 與 alias 正規化及唯一 lookup。
- Markdown `%術語%` marker。
- 只處理安全正文節點的 HAST transformer。
- 桌面提示卡與行動裝置底部卡片。
- 滑鼠、鍵盤、觸控、外部點擊及 `Escape` 操作。
- 指向 `/glossary#<id>` 的完整字典連結。
- glossary 候選掃描與 marker 驗證測試。

`PROP-008` 應擴充這套能力，不另建第二套字典或提示元件。

### 3.2 Phase 1 已完成內容

`GlossaryItem` 已新增穩定的 `category` 欄位，分類 ID 與介面名稱集中於 `lib/library/types.ts`：

| ID | 介面名稱 | 收錄範圍 | 現有 15 詞分布 |
| --- | --- | --- | ---: |
| `regex` | Regex 語法與觀念 | Regex 符號、匹配行為、斷言、分組與量詞 | 9 |
| `programming-data` | 程式與資料概念 | 通用程式、資料格式、HTML、Web 顯示與安全 | 1 |
| `sillytavern` | SillyTavern 功能與設定 | 介面欄位、規則範圍、腳本與設定 | 5 |

資料驗證已確認：

- 每個詞條使用有效分類 ID。
- 每個分類至少有一個已發佈詞條。
- schema、型別、內容驗證與單元測試使用相同分類契約。
- 分類規範已記錄於 `content/glossary/README.md`。

### 3.3 Phase 2 已完成內容

缺詞掃描已涵蓋 17 份正式文件：

- 課程前言 1 份。
- 第 1～15 課。
- SillyTavern 附錄 1 份。

首次盤點記錄 25 個候選詞與 428 處可標記正文證據。這些數字是可重跑的內容盤點基準，不是 production 測試必須永久固定的 snapshot。

掃描結果保存在：

- 候選資料：`content/glossary/phase-2-candidates.ts`
- 文件集合：`lib/content/glossary-audit-documents.ts`
- 執行入口：`npm run audit:glossary:gaps`
- 人工決策：`docs/PROP-008_Phase-2_缺詞掃描報告.md`

## 4. 已鎖定的產品與內容決策

### 4.1 分類原則

詞條依「讀者需要理解的主要概念」分類，不依它在哪一課出現而改變類別。例如 HTML 雖用在 SillyTavern 卡片輸出，仍屬 `programming-data`；Regex script 是 SillyTavern 中的規則實體，屬 `sillytavern`。

`programming-data` 的已發佈詞條超過 15 個後，才評估拆為：

- 程式與資料格式。
- Web／HTML 顯示與安全。

目前 Phase 3 預計完成後，此類別為 11 個詞條，尚未達拆分門檻。

### 4.2 建立獨立詞條的判準

符合下列任一條件時，才建立獨立詞條：

- 在多課或多種情境重複出現。
- 是穩定的 Regex 或 SillyTavern 功能名稱。
- 逐字翻譯仍不足以理解技術意義。
- 不理解它會妨礙後續課程或造成安全、資料流、輸出結構上的誤判。

若概念只在局部出現，且可直接用日常中文解釋，優先改寫正文，不增加字典負擔。

### 4.3 Phase 3 首批正式範圍

Phase 2 原先選出的 11 個 high-priority 候選，需再合併讀者回饋後提升優先級的詞與新增概念。首批正式範圍共 22 個新詞條：

#### Regex 語法與觀念（8）

| ID | 正式詞彙 | 主要中文說法 | 來源 |
| --- | --- | --- | --- |
| `gl-regex` | Regex | 正規表示式 | 原 high |
| `gl-replace` | Replace | 替換內容 | 原 high |
| `gl-input` | Input | 測試原文 | 讀者回饋 |
| `gl-escaping` | 跳脫 | 跳脫 | 原 high |
| `gl-quantifier` | 量詞 | 量詞 | 原 high |
| `gl-wildcard` | 萬用字元 | 萬用字元 | medium 提升 |
| `gl-backtracking` | Backtracking | 回溯 | 讀者回饋 |
| `gl-dotall` | dotAll mode | 點號跨行模式 | 讀者回饋 |

#### 程式與資料概念（10）

| ID | 正式詞彙 | 主要中文說法 | 來源 |
| --- | --- | --- | --- |
| `gl-html` | HTML | 超文字標記語言 | 原 high |
| `gl-css` | CSS | 階層式樣式表 | 原 high |
| `gl-json` | JSON | JavaScript 物件表示法 | 原 high |
| `gl-output-contract` | 輸出契約 | 輸出契約 | 原 high |
| `gl-data-flow` | 資料流 | 資料流／處理管線 | 原 high |
| `gl-thinking-block` | thinking block | 思考區塊 | 讀者回饋 |
| `gl-nested-structure` | Nested structure | 巢狀結構 | 讀者回饋 |
| `gl-html-attribute` | HTML attribute | HTML 屬性 | medium 提升 |
| `gl-html-sanitization` | HTML sanitization | HTML 淨化 | 讀者回饋 |
| `gl-choice-block` | choice block | 選項區塊 | 讀者回饋 |

#### SillyTavern 功能與設定（4）

| ID | 正式詞彙 | 主要中文說法 | 來源 |
| --- | --- | --- | --- |
| `gl-reasoning` | Reasoning | 推理欄位 | 原 high＋讀者回饋 |
| `gl-regex-script` | Regex script | Regex 規則腳本 | 原 high |
| `gl-quick-replies` | Quick Replies | 快速回覆 | 讀者回饋 |
| `gl-test-mode` | Test Mode | 測試模式 | medium 提升 |

`Reasoning` 與 `Reasoning block` 不建立兩個詞條。兩者描述同一個獨立於 AI Response 的文字來源，統一以 `gl-reasoning` 為穩定詞條：`termEn` 為 `Reasoning`、`termZh` 為「推理欄位」，`Reasoning block` 與「推理區塊」收為經審查的 aliases。這可避免 lookup 衝突與讀者誤以為是兩種功能。

Phase 3 完成後預期共有 37 個已發佈詞條，分類分布為：

| 分類 | 原有 | 新增 | 預期合計 |
| --- | ---: | ---: | ---: |
| `regex` | 9 | 8 | 17 |
| `programming-data` | 1 | 10 | 11 |
| `sillytavern` | 5 | 4 | 9 |
| 合計 | 15 | 22 | 37 |

此數量是本輪明確 scope，可作 Phase 3 驗收基準；未來另行新增詞條時再同步調整測試，不應讓 UI 寫死數量。

### 4.4 既有詞條修正

Phase 3 新增詞條時，一併修正下列既有資料：

| 既有詞條 | 調整 |
| --- | --- |
| `Pattern` | 新增 `Find` alias，定義說明它是 Find／Find Regex 欄位使用的尋找規則。 |
| `Flags` | 補充 `g flag`／全域尋找的意義，避免和 Global script 混淆。 |
| `Ephemerality` | 新增 `Alter Outgoing Prompt`、`outgoing prompt`、`ephemeral` aliases，定義對照只改顯示與只改送出提示。 |
| `STscript` | 移除 `Quick Reply` alias；STscript 與 Quick Replies 是不同功能。 |

`replacement`、`Replace With` 與「替換語法」歸入新的 `Replace` 詞條，不另建重複詞條。

### 4.5 直接改寫正文、不建詞條

| 原寫法 | 正文處理 |
| --- | --- |
| `ASCII period` | 改為「半形句點 `.`」。 |
| `click event` | 第一次寫「點擊事件（click event）」，後續只用中文。 |
| `click handler` | 第一次寫「點擊事件處理器（click handler）」，後續只用中文。 |
| `tag-only rule` | 改為「只刪標籤、不刪內容的規則」。 |
| `display-only` | 改用官方設定名稱 `Alter Chat Display（只改顯示）`。 |
| 作為 flag 意義的 `global` | 改為「全域尋找（global）」，並連到 `Flags`，不得連到 `Global script`。 |

### 4.6 延後候選

下列原始候選不屬於本輪 22 詞，但保留在候選資料中，供日後依教材證據重新評估：

- `Character class`
- `Non-capturing group`
- `JavaScript`
- `data-* attribute`
- `Idempotency`
- `Fallback`
- `Macros`
- `Min Depth / Max Depth`
- `Markdown`
- `API`
- `Run On Edit`

延後不代表這些詞沒有價值，只表示目前可由正文或既有概念支撐，優先級低於本輪範圍。

## 5. 資料與內容規格

### 5.1 GlossaryItem

每個詞條必須完整提供：

```ts
interface GlossaryItem {
  id: string;
  termEn: string;
  termZh: string;
  aliases: string[];
  category: GlossaryCategory;
  definition: string;
  syntax: string;
  lessonIds: string[];
  exampleSlugs: string[];
  status: "published" | "draft";
}
```

維護規則：

- `id` 發佈後保持穩定，避免破壞 `/glossary#<id>` 深層連結。
- `termZh` 是主要中文詞彙，`termEn` 是主要英文詞彙或官方功能名稱；兩欄皆為必填。
- aliases 僅收縮寫、大小寫變體、介面舊稱或其他名稱，不得重複 `termZh` 或 `termEn`。
- `termZh`、`termEn` 與 alias 經 NFKC 與英文大小寫正規化後不得和其他詞條衝突。
- `definition` 使用一至兩句白話文字，先說用途，再補概念邊界。
- `syntax` 放代表性寫法或介面值；概念沒有單一語法時，放最能辨識的短例子。
- `lessonIds` 只列真正教學或使用該概念的已發佈課程。
- `exampleSlugs` 只列對理解有直接幫助的案例，不為填滿欄位硬加。
- 第一版新增詞條完成審查後直接設為 `published`；未完成定義或關聯時保持 `draft`，不得出現在 marker lookup。

### 5.2 定義撰寫原則

- 對初學者說明「它在目前流程中做什麼」，不只翻譯英文。
- 明確區分容易混淆的相鄰概念，例如 Pattern／Input／Replace、thinking block／Reasoning、Quick Replies／STscript。
- HTML、CSS、JSON 等通用概念以本教材需要的範圍解釋，不展開成完整語言教學。
- SillyTavern 功能名稱保留官方英文，中文用來說明作用，不自行創造看似官方的翻譯。
- 安全相關詞條不可暗示 Regex 等同 HTML parser、sanitizer 或程式執行器。

### 5.3 Marker 規則

沿用 `%術語%` 語法與 `PROP-007` 的安全解析規則：

- 每段最多標一個新概念。
- 同一術語在同一小節通常只標第一次。
- 優先標記正式介紹或第一次需要它才能理解段落的位置。
- 標題、連結、inline code、fenced code、HTML 與被移除的靜態練習不標記。
- 不為達成數量而標記普通語意或每次重複出現。
- marker 顯示文字可使用 `termZh`、`termEn` 或已驗證 alias，但必須指向同一穩定詞條 ID。
- 原有 28 個 marker 原則上保留；若別名修正造成指向錯誤，才配合語意調整。

## 6. 分階段開發計畫

### Phase 1：分類模型與既有資料遷移

> 實作狀態：已完成（2026-08-05）。

目標：先建立穩定分類契約，確保後續擴充不靠 UI 字串或臨時條件判斷。

工作：

1. 定義 `regex`、`programming-data`、`sillytavern` 三個穩定 ID 與介面名稱。
2. 在 `GlossaryItem` 加入必要的 `category`。
3. 將既有 15 個詞條遷移為 9／1／5 個。
4. 更新 schema、內容 validation 與單元測試。
5. 建立分類維護規範與拆分門檻。

完成條件：

- 所有既有詞條都有合法分類。
- 型別、schema、runtime 資料與驗證規則一致。
- 不存在空分類或 UI 自行維護的第二份分類名稱。
- 完整測試與內容驗證通過。

### Phase 2：全文缺詞盤點與語彙決策

> 實作狀態：已完成（2026-08-05）。

目標：以可重跑的正文證據決定新詞範圍，再用教學判斷修正自動掃描結果。

工作：

1. 建立 17 份正式文件的共用 audit 清單。
2. 建立 25 個候選詞、分類、優先級與理由。
3. 以 Markdown AST 掃描可標記正文，排除標題、程式碼、連結、HTML、圖片及既有 marker。
4. 輸出詞頻、文件數、來源行號與上下文。
5. 依讀者回饋補做英文與專業用語審查。
6. 將候選分為新增詞條、併入既有詞條、正文白話改寫及延後四種處理。

完成條件：

- 掃描涵蓋課程前言、15 課及 SillyTavern 附錄。
- high-priority 候選都有至少一處可標記正文證據。
- 掃描器只輸出報告，不自動修改教材。
- Phase 3 的 22 個新詞與既有詞修正已明確鎖定。

### Phase 3：詞條擴充、正文整理與逐篇 marker 審查

> 實作狀態：已完成（2026-08-06）。新增 22 個詞條後共 37 詞，17 份文件均完成審查；原有 28 個 marker 加上本階段 49 個，共 77 個。

目標：完成 22 個新詞條、既有詞條修正與 17 份文件的語意標記，使內容本身先穩定，再進入分類 UI。

#### Phase 3A：建立校準批

先各選一個分類建立代表性詞條，建議為：

- `Regex`
- `HTML`
- `Reasoning`

校準內容：

1. 定義長度與語氣。
2. alias 粒度與大小寫策略。
3. `syntax` 的呈現方式。
4. 課程與案例關聯的收錄門檻。
5. marker 在前言、課程與附錄的密度。

校準批通過 validation 與人工閱讀後，才依相同標準擴充其餘詞條，避免 22 個詞完成後再大幅重寫。

#### Phase 3B：完成全部詞條與既有資料修正

1. 依 4.3 的三個分類批次新增 22 個詞條。
2. 合併 `Reasoning`／`Reasoning block` 為單一詞條。
3. 修正 Pattern、Flags、Ephemerality 與 STscript。
4. 檢查每個新詞的 lesson／example 關聯。
5. 將正式名稱遷移為 `termZh`／`termEn`，aliases 只保留其他名稱。
6. 執行雙語正式詞／alias collision、分類、關聯 ID 與必填欄位驗證。

#### Phase 3C：正文白話化

依 4.5 修正不需要建立詞條的局部英文，並特別檢查：

- `thinking block` 與 SillyTavern `Reasoning` 沒有混寫。
- flag 的 global 與 Global script 沒有共用錯誤 marker。
- Quick Replies 與 STscript 沒有再被當成同義詞。
- HTML sanitization 沒有被描述成 Regex 自動提供的能力。

正文改寫不得更動可執行 Regex 範例、練習答案或輸出契約，除非另有測試證明原內容錯誤。

#### Phase 3D：17 份文件逐篇 marker 審查

建議依下列批次進行，每批完成 validation 與渲染抽查後再進下一批：

1. 課程前言、第 1～4 課：Pattern／Input／Replace 與基礎 Regex 概念。
2. 第 5～8 課：SillyTavern 規則、跳脫、量詞、回溯與資料概念。
3. 第 9～12 課：lookaround、flags、Reasoning、HTML／CSS 與顯示安全。
4. 第 13～15 課：JSON、輸出契約、資料流、choice block 與 Quick Replies。
5. SillyTavern 附錄：Regex script、Affects、Ephemerality、Test Mode 與設定名稱。

每份文件都要記錄「已審查」，即使最後新增 0 個 marker 也算完成；0 個時應留下簡短原因，不以最低數量作為驗收標準。

實際審查結果：

| 文件 | marker 數 | 本階段重點 |
| --- | ---: | --- |
| 課程前言 | 5 | Regex、HTML／CSS、HTML 淨化、Test Mode |
| 第 1 課 | 7 | Regex、Input、Replace、g flag 與 Global script 分流 |
| 第 2 課 | 2 | 跳脫 |
| 第 3 課 | 5 | 萬用字元、量詞 |
| 第 4 課 | 2 | Replace 與捕捉組 |
| 第 5 課 | 10 | Regex script、Test Mode、CSS、HTML 屬性、淨化、資料流 |
| 第 6 課 | 4 | thinking block、Backtracking |
| 第 7 課 | 3 | 資料流、HTML 淨化 |
| 第 8 課 | 4 | JSON 與 JSONPatch 邊界 |
| 第 9 課 | 4 | Test Mode、HTML 淨化 |
| 第 10 課 | 3 | dotAll、g flag 與 Global script 分流 |
| 第 11 課 | 5 | thinking block／Reasoning、Test Mode、白話用語 |
| 第 12 課 | 6 | HTML、輸出契約、HTML 屬性、CSS |
| 第 13 課 | 3 | 巢狀結構、輸出契約、JSON |
| 第 14 課 | 4 | choice block、Quick Replies／STscript、HTML 屬性 |
| 第 15 課 | 5 | 資料流、輸出契約、巢狀結構 |
| SillyTavern 附錄 | 5 | Regex script、Test Mode、Reasoning、Global／Scoped |

Phase 3 完成條件：

- [x] 22 個新詞均為完整、可發佈的 `GlossaryItem`。
- [x] 字典總數為 37，分類為 17／11／9。
- [x] 37 個正式詞條均具備獨立 `termZh`／`termEn`，字典頁以中文／English 兩欄呈現。
- [x] `Reasoning`、Quick Replies、global 等已知歧義已解除。
- [x] 17 份文件均完成語意審查。
- [x] 所有 marker 都能解析到已發佈詞條。
- [x] 沒有在標題、code、連結或 HTML 中加入 marker。
- [x] 內容 validation、format、lint、typecheck、單元測試與 production build 通過（98／98）。

### Phase 4：分類 UI、提示卡整合與完整驗收

> 實作狀態：已完成（2026-08-06）。

目標：讓分類資料真正改善字典瀏覽與閱讀當下的理解，並完成正式回歸驗收。

#### Phase 4A：字典頁分類瀏覽

`/glossary` 至少提供：

- 「全部」與三個分類選項。
- 每個選項的即時計數，從已發佈資料計算，不寫死數字。
- 分類與搜尋條件的交集篩選。
- 結果數與清楚的無結果狀態。
- 每個詞條可辨識的分類標籤。
- 保留既有 `/glossary#<id>` 深層連結與搜尋能力。

互動規則：

- 初始狀態顯示全部分類。
- 切換分類不得改變詞條 ID 或錨點。
- 搜尋範圍包含 `termZh`、`termEn`、aliases、definition 與 syntax；分類名稱可納入，但不得因 UI label 改動破壞詞條資料。
- 清除搜尋不應偷偷重設使用者已選分類；無結果狀態應分別提供清除搜尋或顯示全部的動作。
- 分類控制需有明確 selected state、鍵盤焦點與螢幕閱讀器名稱。

第一版不要求將分類寫入 URL query。若實作 query state，必須驗證 GitHub Pages base path、重新整理與上一頁／下一頁行為；不得只完成半套同步。

實作結果：

- 初始顯示「全部 37」，另提供 Regex 17、程式與資料 11、SillyTavern 9 三個由已發佈資料即時計算的選項。
- 分類控制使用原生 button 與 `aria-pressed`；`fieldset`／`legend` 提供群組名稱，結果數透過 `aria-live="polite"` 更新。
- 搜尋與分類是兩個獨立 state：搜尋會和目前分類取交集；「清除搜尋」保留分類，「顯示全部分類」保留搜尋文字。
- 搜尋涵蓋 `termZh`、`termEn`、aliases、definition、syntax 與分類 label。
- 無結果狀態依目前條件分別顯示「清除搜尋」及「顯示全部分類」，不以單一重設動作抹除全部選擇。
- 每個條目保留原 `id`，增加 `data-glossary-category` 與可見分類 badge；`:target` 樣式加強深層連結定位。
- 第一版不將分類與搜尋寫入 URL，避免 GitHub Pages base path、history 與 hash 狀態出現半套同步。

#### Phase 4B：Inline 提示卡分類資訊

既有 glossary popover／行動底部卡片加入目前詞條的分類 label：

- label 從 `glossaryCategories` lookup 取得，不在元件另寫 mapping。
- 分類作為輔助資訊，視覺權重低於詞彙名稱與 definition。
- 桌面、640px 以下底部卡片、深色模式與大字級均不能溢位。
- 無 JavaScript 時，原有字典連結仍可使用。
- 不複製或改寫既有 focus、Escape、外部點擊與單一提示層邏輯。

實作結果：

- `lib/library/types.ts` 匯出由 `glossaryCategories` 建立的 `glossaryCategoryLabels`，字典頁與提示卡共用同一 lookup。
- 提示卡在中英文詞名下方顯示低視覺權重分類 badge，並補上可換行與 `min-width: 0`，避免長詞或大字級溢位。
- 既有 hover、focus、Enter／Space、click／tap、外部點擊、`Escape`、焦點回復與完整字典連結流程保持不變。

#### Phase 4C：自動化驗收

至少覆蓋：

1. 所有已發佈詞條使用合法分類。
2. 三個分類都有已發佈詞條，計數由資料導出。
3. 22 個新詞與既有 aliases 不產生 normalized collision。
4. Quick Reply 不再解析到 STscript。
5. Reasoning block 解析到唯一的 Reasoning 詞條。
6. Find 解析到 Pattern；replacement 解析到 Replace。
7. 全部 marker 可解析，且不轉換 code、標題、連結與一般百分比。
8. 字典搜尋、分類、交集、清除與無結果狀態正確。
9. SSR／rendered HTML 包含分類資訊、穩定詞條 ID 與可用連結。
10. production build、內部連結、無障礙 audit、E2E 與 production audit 通過。

新增或擴充的驗收涵蓋 `filterGlossary()` 雙語搜尋與分類交集、17／11／9 動態計數、獨立清除狀態、共享分類 lookup、popover 分類來源、SSR 分類控制／badge／穩定 ID，以及 E2E 字典路由分類資訊。完整主測試為 101／101。

最終回歸結果：format、lint、typecheck、內容／題庫／字典 validation、93 個內部 Markdown 連結、accessibility audit、production build、101／101 主測試、7／7 安全測試、7／7 smoke、8／8 E2E、bundle budget 與 38 路由 production audit 全數通過。

#### Phase 4D：人工驗收

桌面至少檢查：

- 1280px light／dark。
- 滑鼠與完整鍵盤流程。
- 搜尋後切換分類、分類後搜尋與無結果回復。
- 直接開啟數個 `/glossary#<id>` 深層連結。
- 提示卡中的分類、完整字典連結與 `Escape` 焦點回復。

行動裝置至少檢查：

- 390px 一般字級。
- 320px 大字級。
- light／dark。
- 分類控制換行或橫向呈現不造成整頁溢位。
- 底部卡片可讀、可關閉，完整字典連結可觸控。

實測結果：

- 1280px 淺色／深色均完成版型抽查；搜尋、分類切換、無結果與兩種獨立回復流程正常。
- `/glossary#gl-reasoning` 可定位至穩定條目 ID，`:target` 有非純色彩的 outline；初始「全部」不會把 hash 目標移出 DOM。
- 課程內 `Pattern` marker 可用滑鼠與鍵盤開啟提示卡；提示卡顯示「Regex 語法與觀念」、完整字典連結 `/glossary#gl-pattern`，`Escape` 關閉後焦點回到原 marker。
- 390px 一般字級完成 light／dark 抽查，分類控制以兩欄換行；文件 `scrollWidth` 小於 viewport，沒有整頁水平溢位。
- 320px 大字級 dark 完成抽查；底部卡片寬度維持 viewport 內，分類 badge、定義、syntax、關閉鈕與完整字典連結均可讀及操作。

Phase 4 完成條件：

- 使用者可依全部或任一分類瀏覽字典，並和搜尋組合使用。
- 字典頁與 inline 提示顯示相同分類資料。
- 鍵盤、觸控、深色、大字級與 320px 版型可用。
- 無已知 P0／P1 回歸或無障礙阻擋。
- 自動與人工驗收完成，網站開發手冊及 `TODO.md` 同步更新。

## 7. 預計異動範圍

### 7.1 Phase 1～2 已新增或修改

- `lib/library/types.ts`
- `lib/content/schemas.ts`
- `content/glossary/index.ts`
- `content/glossary/README.md`
- `content/glossary/phase-2-candidates.ts`
- `lib/content/glossary-audit.ts`
- `lib/content/glossary-audit-documents.ts`
- `scripts/audit-glossary-gaps.ts`
- `scripts/validate-examples.ts`
- `tests/unit/library-content.test.ts`
- `tests/unit/glossary-gap-audit.test.ts`
- `package.json`
- `TODO.md`
- `docs/PROP-008_Phase-2_缺詞掃描報告.md`

### 7.2 Phase 3 預計修改

- `content/glossary/index.ts`
- `content/course/前言：Regex簡介.md`
- `content/course/ch1.md`～`content/course/ch15.md`
- `content/course/附錄-在SillyTavern掛上規則.md`
- glossary lookup、markup 與內容 validation 的相關測試
- 必要時修正 `phase-2-candidates.ts` 的決策註記，但保留首次掃描基準

### 7.3 Phase 4 已修改

- `app/glossary/page.tsx`
- `components/library/GlossaryLibrary.tsx`
- `components/content/GlossaryInteraction.tsx`
- `lib/library/filter-items.ts`
- `lib/library/types.ts`
- `app/globals.css`
- `scripts/audit-accessibility.ts`
- rendered HTML、library filter、popover、accessibility 與 E2E 測試
- `docs/網站開發手冊.md`
- `TODO.md`（只在全部完成後移至完成紀錄）

### 7.4 原則上不需修改

- Regex worker 與執行核心
- 練習題評分器與題庫 schema
- Playground share state
- 學習進度與 localStorage migration
- HTML preview sanitizer 的安全規則
- 網站主要導覽與路由結構

若實作過程發現需要修改上述範圍，應先確認不是把詞彙或分類需求擴張成無關功能。

## 8. 驗證指令

開發期間依修改範圍執行專項檢查，Phase 3 與 Phase 4 完成前至少執行：

```bash
npm run audit:glossary:gaps
npm run validate:examples
npm run format:check
npm run lint
npm run typecheck
npm test
npm run audit:a11y
npm run build
npm run test:e2e
npm run audit:production
```

若 `package.json` 的實際 script 名稱不同，應使用現有等價入口並同步修正本節，不新增只為文件好看的空指令。

## 9. 風險與對策

### 9.1 字典擴充後正文提示過密

風險：從 15 詞增加到 37 詞後，若按字串全量標記，正文會變成滿版底線與提示。

對策：掃描器只提供候選；17 份文件逐篇審查，每段最多一個新概念，同小節通常只標首次。

### 9.2 aliases 過寬造成誤判

風險：`global`、`模式`、`選擇`、`Input` 等字詞可能出現在普通語意中。

對策：alias 可用於 lookup 不代表每次出現都要標記；marker 仍由作者明確寫入。normalized collision 必須阻擋發佈。

### 9.3 通用程式詞彙搶走課程主線

風險：HTML、CSS、JSON 等詞條寫得過廣，讀者反而需要先學另一門課。

對策：定義限於理解 SillyTavern Regex 教材所需的最小範圍，並提供相鄰概念邊界。

### 9.4 SillyTavern 名稱隨版本變動

風險：Reasoning、Test Mode、Ephemerality 等介面名稱或行為可能更新。

對策：保留官方英文，中文說明避免綁死單一翻譯；發佈前對照目前專案採用的 SillyTavern 版本與官方文件。

### 9.5 分類 UI 破壞深層連結

風險：篩選後目標詞條不在 DOM，`/glossary#<id>` 無法定位。

對策：初始狀態顯示全部；保留穩定 ID；若導入 URL filter，為 hash 與 filter 的衝突建立明確行為及測試。

### 9.6 分類名稱散落

風險：字典頁與提示卡各自硬寫 label，日後更名產生不一致。

對策：所有 UI 從 `glossaryCategories` 取得 ID 與 label，資料只儲存穩定 ID。

## 10. 回滾策略

本提案不涉及資料庫或使用者資料 migration，可依層次回滾：

1. 分類 UI 異常：先回退分類控制與 badge，保留 `GlossaryItem.category` 及新詞條；原有搜尋與深層連結繼續可用。
2. 提示卡分類異常：只移除分類 label，不回退既有 glossary popover 互動。
3. 個別詞條品質不足：將該詞條改為 `draft`，並同步移除或改寫指向它的 marker。
4. marker 密度或語意不佳：依文件批次回退 marker，不需刪除已驗證詞條。
5. 分類契約需重做：必須同時更新型別、全部詞條、UI lookup、schema 與測試，不得只改 label 或部分資料。

本輪資料、正文 marker、分類 UI 與提示卡維持分層實作，使詞條內容與介面可個別 review 和回滾。

## 11. 完成定義

只有下列條件全部成立，`PROP-008` 才能移至完成紀錄：

- [x] Phase 1 的三分類資料契約維持有效。
- [x] Phase 2 的 17 份文件盤點可重跑。
- [x] 22 個首批新詞條完成，總數達本輪預期 37 個。
- [x] 既有 aliases 與已知歧義完成修正。
- [x] 17 份文件完成正文白話化與 marker 語意審查。
- [x] 字典頁可依三分類瀏覽並與搜尋組合。
- [x] Inline 提示卡顯示一致的分類資訊。
- [x] 自動化驗證全部通過。
- [x] 桌面、行動、鍵盤、觸控、深色與大字級人工驗收完成。
- [x] `docs/網站開發手冊.md` 記錄分類與新增詞彙維護流程。
- [x] `TODO.md` 寫入完成日期、內容摘要與驗證結果。

## 12. 本輪之外的後續方向

- 依教材新增情況重新評估 11 個延後候選。
- `programming-data` 超過 15 個已發佈詞條後評估拆分類別。
- 視使用者需求決定分類狀態是否同步到 URL。
- 將分類導覽延伸至相關課程或案例，但不在本輪重做全站資訊架構。
- 建立詞條內容審查清單或貢獻模板，降低日後 definition 與 aliases 品質落差。
