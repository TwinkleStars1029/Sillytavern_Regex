# PROP-007 字典詞彙即時解釋：功能開發手冊

> - 狀態：已完成（2026-08-05）
> - 優先級：P2
> - 提案來源：`TODO.md` 的 `PROP-007`
> - 文件日期：2026-08-04
> - 預估規模：中型，約 3.5～6 個工程日

## 1. 文件目的

本手冊用來定義 `PROP-007` 的產品規則、內容維護流程、技術方案、分階段實作順序與驗收標準。實作人員應能依本文件完成開發，而不需要再臨時決定主要互動或內容策略。

本功能的核心不是「網站自動猜每個詞是不是術語」，而是：

1. 以規則掃描全部教材，找出可能需要解釋的字典詞彙。
2. 逐篇依教學語意審查候選位置。
3. 只在確實需要解釋的位置加入明確 Markdown 標記。
4. 網站將已確認的標記渲染成可使用滑鼠、鍵盤與觸控查看的即時解釋。

## 2. 功能目標

### 2.1 主要目標

- 讀者遇到課程中的 Regex 或 SillyTavern 專有詞彙時，可在不離開當前閱讀位置的情況下快速理解。
- 詞彙標示必須由教材語意決定，不得因關鍵字相同就在所有位置自動加入。
- 標記語法應讓 Markdown 作者容易閱讀、容易新增，並可由建置工具驗證。
- 即時解釋必須支援滑鼠、鍵盤與行動裝置觸控。
- 所有詞彙定義繼續由既有字典資料集中維護，不在教材內複製定義。

### 2.2 非目標

- 不在 production runtime 使用 LLM 判斷詞彙語意。
- 不在 CI 或 production build 中呼叫外部 AI API。
- 不將所有字典名稱與 aliases 在全文每次出現時都自動標示。
- 不修改 Regex 練習題的評分、Playground 或 HTML 預覽邏輯。
- 第一版不提供讀者自訂詞彙、線上編輯字典或學習卡片功能。
- 第一版不把詞彙開啟紀錄寫入 localStorage 或學習進度。

## 3. 現況盤點

### 3.1 現有資料

字典資料位於 `content/glossary/index.ts`，目前有 15 個已發佈術語。每個 `GlossaryItem` 已包含：

- `id`：穩定錨點與資料識別字。
- `term`：正式術語名稱。
- `aliases`：中英文別名、翻譯或相關寫法。
- `definition`：簡短定義。
- `syntax`：語法或代表性範例。
- `lessonIds` 與 `exampleSlugs`：相關課程與案例。
- `status`：發佈狀態。

既有 `/glossary` 頁面已使用 `gl-*` ID 建立深層錨點，即時解釋可直接連到 `/glossary#gl-pattern` 這類完整條目。

### 3.2 現有 Markdown 渲染

15 課、課程前言與 SillyTavern 附錄都經過 `components/content/MarkdownLesson.tsx` 渲染。現有流程包含：

- `react-markdown`
- `remark-gfm`
- `rehype-raw`
- `rehype-sanitize`
- 自訂標題、連結、表格與 code block 元件
- `regex-rule` 與 `playground-test` 特殊 fenced block

因此本功能可在單一 Markdown AST／HAST 流程中接入，不需要為每篇課程建立不同渲染邏輯。

### 3.3 現有使用者入口

- `/glossary`：可搜尋字典條目。
- 課程互動練習底部：已顯示相關術語連結。
- 案例詳情：已顯示相關術語連結。

上述入口都需要讀者離開當前段落，尚無 inline 即時解釋。

### 3.4 初步內容量

以現有字典的 `term` 與 aliases 對 15 課正文做初步規則掃描，並排除 fenced code、inline code、HTML tag 與會被 loader 移除的舊靜態練習後：

- 所有候選出現位置約 272 處。
- 若以「每課每個術語只取第一處」粗略縮減，約 62 處。
- `Pattern` 的出現頻率特別高，不能在所有位置標示。
- 「或」、「模式」、「選擇」等 aliases 可能是普通語言，不能單靠字串命中就認定是術語。

這些數字只用於評估內容審查規模，不應被寫成會因教材正常變動就失敗的固定測試。

## 4. 產品與內容決策

### 4.1 採用「規則掃描＋分篇語意審查＋明確標記」

全文掃描只產生候選清單，不自動改寫 Markdown。候選位置經人工或一次性 AI 語意審查後，再將確實需要解釋的位置寫成明確標記。

語意審查是內容製作流程，不是 production runtime 的一部分。審查完成後，決策必須保存在 Markdown 中，使建置結果可重現、可 code review，也可隨 Git 追蹤。

### 4.2 Markdown 標記語法

第一版採用：

```markdown
在不同 %Pattern% 中，可以配合角色模式變化。
```

渲染後只顯示「Pattern」，外層 `%` 不出現於畫面。

解析規則：

1. `%...%` 內容必須完整對應某個已發佈字典條目的 `term` 或 alias。
2. 查找前對文字執行 Unicode NFKC normalization 與英文大小寫正規化。
3. 畫面保留作者在 `%...%` 中使用的文字。例如 `%前瞻%` 可指向 `Lookahead` 條目，畫面仍顯示「前瞻」。
4. 不跨行解析標記。
5. code block 與 inline code 中的 `%Pattern%` 保持原樣。
6. 標題與已有連結內不允許詞彙標記，驗證時應報錯或至少提供明確警告。
7. 一般百分比，例如 `50%` 或 `50%～80%`，必須保持原文。只有中間文字可完整命中字典條目時才會轉換。

`%...%` 與普通百分號共用字元，因此 parser 必須對「可辨識字典名稱」採取白名單轉換，不得將任意一對 `%` 都當成語法。

### 4.3 詞彙選取原則

語意審查時依下列原則選擇標記位置：

- 本課第一次把該詞當作正式概念使用時，優先標記。
- 如果同一句或相鄰句子已經完整定義該詞，可不標記，避免重複說明。
- 同一課中相同術語通常只標一次。若間隔很長、進入新章節或用法發生重大變化，才考慮第二次標記。
- 單篇建議維持 2～6 個詞彙提示，不把密度當作硬性失敗條件。
- 只是普通語意的「或」、「模式」、「選擇」不標記。
- 轉折詞、內文中的範例輸入、HTML tag 與 Regex 寫法本身不標記；它們應繼續用 code 語意呈現。
- 標題不標記，避免影響 TOC、錨點與視覺層級。
- 若某個詞彙與本課的學習目標無關，即使規則命中也不標記。

### 4.4 顯示與互動規則

詞彙 trigger 應使用輕量底線與 accent 色表示「可查看解釋」，不使用粗體作為主要標記，避免改變正文視覺重量。

桌面互動：

- 滑鼠 hover 顯示即時解釋。
- 鍵盤 focus 顯示同一份內容。
- 點擊 trigger 可固定開啟狀態，避免滑鼠移向「查看完整字典」連結時提示消失。
- 按 `Escape` 關閉，並將焦點送回 trigger。
- 點擊提示卡外部時關閉。
- 同一時間只開啟一個即時解釋。

行動裝置互動：

- 點一下 trigger 顯示解釋，不應第一次點擊就立即離開課程。
- 窄螢幕優先使用貼近畫面底部的固定卡片，避免 anchored popover 超出 viewport。
- 點擊外部、關閉按鈕或 `Escape` 都可關閉。

即時解釋內容：

- 正式術語名稱。
- 字典的簡短 `definition`。
- `syntax` 語法範例。
- 指向 `/glossary#<id>` 的「查看完整字典」連結。

即時解釋不顯示全部 aliases、相關課程與所有案例，這些資訊留在完整字典頁。

## 5. 技術方法

### 5.1 總體架構

```text
content/glossary/index.ts
        │
        ├── 候選掃描器 → 逐篇語意審查 → Markdown %術語% 標記
        │
        └── Markdown transformer → SSR trigger → 單一互動提示層
```

掃描器與 runtime transformer 使用同一個經正規化的 glossary lookup，避免候選掃描認得某個 alias，但渲染器不認得的不一致。

### 5.2 字典 lookup

新增純函式建立：

- normalized term／alias → `GlossaryItem`
- `GlossaryItem.id` → `GlossaryItem`

規則：

- 只納入 `status: "published"` 項目。
- term 與 alias 使用 Unicode NFKC 與不區分英文大小寫的鍵值。
- 若兩個字典條目產生相同 normalized key，驗證必須失敗，不得用陣列順序暗中決定。
- lookup 輸出不得包含可執行 HTML；definition 與 syntax 以 React text node 渲染。

### 5.3 候選掃描器

建議新增 `scripts/audit-glossary-coverage.ts`，並提供：

```bash
npm run audit:glossary
```

掃描器必須解析 Markdown 結構，不得對整份原始字串做無差別 replace。它應排除：

- fenced code 與 inline code
- HTML tag 與 attribute
- 已有連結
- 標題
- 已經寫成 `%術語%` 的位置
- 不會出現於正式頁面的靜態練習區段

掃描結果至少包含：

```text
檔案：content/course/ch9.md
行號：42
字典 ID：gl-lookahead
正式術語：Lookahead
命中文字：前瞻
上下文：…這裡可以使用前瞻，保留後方的 content 標籤…
風險：high（別名可能是普通語言）
```

候選風險可以先用規則分級：

- `low`：正式英文術語、SillyTavern 專有欄位名稱。
- `medium`：常用中文 Regex 術語，但仍可能出現於普通文句。
- `high`：「或」、「模式」、「選擇」等高歧義別名。

掃描器預設只輸出報告，不寫回 Markdown。若未來新增 `--fix`，也只能處理人工明確選取的候選 ID，不可依風險等級全自動改寫教材。

### 5.4 分篇語意審查

以課程為單位審查，不以單一詞彙橫跨全站逐個修改。這樣才能看到該課已教過什麼、當前學習目標與詞彙密度。

每篇審查流程：

1. 閱讀該課的標題、學習目標與完整正文。
2. 查看掃描器對該課產生的候選。
3. 依 4.3 的原則選取真正需要的位置。
4. 在 Markdown 加入 `%術語%`。
5. 執行 glossary validation。
6. 渲染該課，以桌面與手機畫面檢查密度與文意。
7. 記錄該課已審查，再進入下一課。

可以由 AI 產生建議，但最終 patch 必須以逐篇可 review 的 Markdown 變更保存。

### 5.5 Markdown transformer

新增一個可單獨測試的 Markdown AST 或 HAST transformer，負責：

1. 只在一般正文 text node 找 `%...%` 候選。
2. 用共用 lookup 解析中間的術語。
3. 將已辨識的標記切成普通文字與 glossary trigger node。
4. 在 node properties 只放置字典 ID 與必要的識別資訊。
5. 完整 definition 由受信任的 `glossaryItems` 依 ID 取得，不從 Markdown data attribute 接受任意 HTML。
6. transformer 生成的 element 與 data attributes 必須經現有 sanitize schema 明確允許。

不建議在原始 Markdown 字串上先執行全域 Regex replace，因為這會誤改 code、連結、HTML attribute 或特殊 fenced block。

### 5.6 互動元件

建議以「每篇 article 一個互動控制層」管理，而不是每個詞彙都建立一個 document-level 事件監聽器。

推薦責任分工：

- Server render：輸出 trigger 的顯示文字、字典 ID 與基本語意。
- Client interaction layer：管理目前開啟的字典 ID、hover／focus／click、Escape、外部點擊與提示定位。
- 單一 popover：依當前 ID 從字典取出內容，避免在 DOM 預先複製所有定義。

焦點與 ARIA 細節應以互動原型測試後定案。如果提示內只有純文字，可採 tooltip 語意；因本規格包含「查看完整字典」連結，實作時應使用允許互動內容的非 modal popover／dialog 語意，不得在 `role="tooltip"` 中放可點擊連結。

### 5.7 樣式

樣式至少需要處理：

- 一般、hover、focus-visible 與開啟狀態。
- light、dark 與 system theme。
- small、default 與 large 字級。
- 長中英文術語斷行。
- viewport 左右邊界。
- sticky site header 與其他 stacking context。
- 320px 起的行動裝置。
- `prefers-reduced-motion`。

現有全域 `button` 設定最小 44px 高度。如果 glossary trigger 使用 inline button，必須專門處理行高與觸控區，不得簡單將 trigger 縮成無法點擊的小目標，也不得讓 44px 元件撐開每行正文。

### 5.8 安全與靜態匯出

- 字典 definition 與 syntax 以 React text node 輸出，不使用 `dangerouslySetInnerHTML`。
- 不將 Markdown 中的 `%...%` 內容當作 HTML、CSS selector 或任意 URL。
- 字典連結由穩定 ID 組合，並使用現有 base path 工具支援 GitHub Pages。
- server render 時應輸出可理解的 trigger 文字，不可在 hydration 前留下 `%Pattern%` 或空白占位。
- production build、GitHub Pages export 與 Cloudflare worker 路徑都必須維持可用。

## 6. 分階段開發計畫

### Phase 0：規格鎖定與基礎資料驗證

目標：在改教材或 UI 前，先將標記語法與字典 lookup 行為固定下來。

工作：

1. 確認 `%術語%` 為第一版正式語法。
2. 實作 normalized glossary lookup。
3. 新增 term／alias 衝突驗證。
4. 定義未知、不完整與不允許位置的錯誤／警告政策。

完成條件：

- 字典名稱正規化行為有單元測試。
- 同一 normalized key 不可無聲地對應兩個條目。
- 百分比與不是字典名稱的 `%...%` 處理方式已由測試記錄。

預估：0.5 日。

### Phase 1：全文候選掃描

> 實作狀態：已完成（2026-08-04）。實際掃描 15 課得到 332 個候選，low 236、medium 0、high 96；數量只用於本次內容審查，不作為固定測試 snapshot。

目標：產生可審查、有來源位置與上下文的候選報告。

工作：

1. 實作 `audit-glossary-coverage.ts`。
2. 依 Markdown 結構排除 code、連結、標題、HTML 與舊靜態練習。
3. 輸出檔案、行號、字典 ID、命中文字、上下文與風險等級。
4. 提供依課程與字典 ID 篩選的參數。
5. 將 `npm run audit:glossary` 加入 `package.json`。

完成條件：

- 15 課皆可產生報告。
- 報告不將 code 與標題列為候選。
- 報告本身不修改教材。
- 掃描結果可用來逐課審查，不需要再手動搜尋全文。

預估：0.5～1 日。

### Phase 2：逐篇語意審查與內容標記

> 實作狀態：已完成（2026-08-04）。15 課均已逐篇審查，共加入 28 個可對應已發佈字典的明確 marker。第 13 課經審查後保留 0 個：`Pattern` 已是重複基礎詞，`JSONPatch` 則位於契約／程式語意的 inline code，不適合改成詞彙提示。15 課的渲染檢查已於 Phase 3 完成。

目標：將自動候選轉成經過教學判斷的明確 `%術語%` 標記。

工作：

1. 依課程順序審查第 1～15 課。
2. 每課依 4.3 的原則決定保留位置。
3. 加入 `%術語%` 標記，不改變原本教學語意。
4. 每批建議處理 3～5 課，以便 review 與回滾。
5. 審查課程前言是否納入第一版。SillyTavern 附錄預設不納入首波，待 15 課穩定後再評估。

完成條件：

- 15 課均有明確審查狀態。
- 所有標記都可對應已發佈字典條目。
- 沒有為達成數量目標而標示普通語言。
- 相同詞彙在同課的重複標記都有合理原因。

預估：0.5～1.5 日。

### Phase 3：Markdown 轉換與 SSR

> 實作狀態：已完成（2026-08-04）。已建立共用 glossary lookup 與 HAST transformer，接入 `MarkdownLesson` 的 sanitize 流程，並以穩定字典 ID、GitHub Pages 相容連結及基本點狀底線樣式輸出 trigger。單元、SSR、production build，以及 1280px、390px、深色模式的本機瀏覽器檢查均通過。

目標：讓已標記詞彙在 server-rendered HTML 中轉成安全、可辨識的 trigger。

工作：

1. 實作 Markdown AST／HAST transformer。
2. 在 `MarkdownLesson` 接入。
3. 擴充 sanitize schema。
4. 處理 GitHub Pages base path 與字典錨點連結。
5. 先建立無複雜互動的基本樣式，確認文字與版面正常。

完成條件：

- production SSR HTML 中有詞彙 trigger 與穩定字典 ID。
- 畫面不顯示外層 `%`。
- code、標題、連結與百分比保持原樣。
- 沒有降低現有 Markdown HTML sanitization。
- 靜態匯出與 production build 通過。

預估：0.5～1 日。

### Phase 4：即時解釋互動

> 實作狀態：已完成（2026-08-04）。每篇文章使用單一 client interaction layer 與單一非 modal dialog，支援 mouse hover、focus、Enter／Space、click／tap、外部點擊與 Escape。桌面提示卡會依 trigger 與 viewport 定位，640px 以下改為底部卡片；內容直接取自受信任字典資料，並提供完整字典錨點連結。已驗證同時只開一張、鍵盤啟用後焦點進入卡片、Escape 關閉並回到 trigger，以及 320px 深色／大字級無水平溢位。

目標：完成桌面、鍵盤與行動裝置互動。

工作：

1. 新增每篇 article 共用的 client interaction layer。
2. 實作 hover、focus、click／ tap、Escape 與外部點擊。
3. 實作同時只開啟一個提示。
4. 實作桌面定位與行動裝置底部卡片。
5. 加入完整字典連結。
6. 完成 light／dark／font scale／reduced motion 樣式。

完成條件：

- 滑鼠、鍵盤與觸控均可取得相同資訊。
- 不需 hover 才能使用。
- `Escape` 可關閉並恢復合理焦點。
- 提示內的連結可用鍵盤與觸控開啟。
- 320px 螢幕無水平溢出，提示不被 viewport 裁切。

預估：1～1.5 日。

### Phase 5：驗收、回歸與文件

> 實作狀態：已完成（2026-08-05）。功能已通過 format、lint、typecheck、accessibility audit、production build、91 項完整測試及本機瀏覽器互動驗收；`PROP-007` 已移至完成紀錄。後續字典分類與跨領域詞彙擴充由 `PROP-008` 獨立追蹤。

目標：將功能納入正式品質流程，並完成跨設備與內容 QA。

工作：

1. 完成第 8 節的自動測試。
2. 完成第 9 節的手動驗收。
3. 將 glossary validation 加入 `npm test` 或 `quality` 中合適的階段。
4. 更新網站開發手冊的 Markdown 特殊語法與新增字典流程。
5. 更新 `TODO.md`，將 `PROP-007` 移到完成紀錄並寫入完成日期與驗證摘要。

完成條件：

- 所有自動驗收通過。
- 所有必要手動驗收完成。
- 沒有已知 P0／P1 回歸或無障礙阻擋。
- 維護文件與 TODO 狀態同步。

預估：1～1.5 日。

## 7. 預計異動範圍

實際檔名可在開發時依現有結構微調，但責任範圍應維持如下。

### 7.1 預計新增

- `lib/content/glossary-lookup.ts`：字典正規化與唯一 lookup。
- `lib/content/glossary-markup.ts` 或同等模組：Markdown／HAST 標記轉換。
- `components/content/GlossaryInteractions.tsx`：client interaction layer 與提示卡。
- `scripts/audit-glossary-coverage.ts`：內容候選掃描。
- `scripts/validate-glossary-markup.ts`：標記與字典完整性驗證；若邏輯足夠簡單，可與既有 `validate-examples.ts` 或新增 scanner 共用核心。
- `tests/unit/glossary-markup.test.ts`：解析與排除規則。
- 必要時新增互動 E2E 測試檔案。

### 7.2 預計修改

- `components/content/MarkdownLesson.tsx`
- `content/course/ch1.md`～`ch15.md`
- `content/glossary/index.ts`（若語意審查發現字典缺詞或別名不適合）
- `app/globals.css`
- `package.json`
- `scripts/validate-examples.ts` 或對應的內容 validation 入口
- `tests/rendered-html.test.mjs`
- `tests/e2e/learning-flow.test.mjs`
- `scripts/audit-accessibility.ts`
- `docs/網站開發手冊.md`
- `TODO.md`（只在功能真正完成時更新）

### 7.3 原則上不需要修改

- Regex worker 與執行核心
- 練習評分器
- 學習進度 schema
- 資料庫 schema
- HTML preview sanitizer 的 iframe 邊界
- 速查表與案例資料結構

## 8. 自動驗收

### 8.1 Glossary lookup 單元測試

- 正式 `term` 可取得正確條目。
- alias 可取得同一條目。
- 英文大小寫不影響查找。
- Unicode NFKC 差異不影響查找。
- draft 條目不能在課程標記中使用。
- normalized term／alias 衝突會使驗證失敗。

### 8.2 Markup transformer 單元測試

至少覆蓋：

- `%Pattern%` 轉成 `gl-pattern` trigger。
- `%前瞻%` 顯示「前瞻」但對應 `gl-lookahead`。
- 同一段落有多個不同術語。
- 同一術語在不同位置可正確渲染。
- fenced code 中的 `%Pattern%` 不轉換。
- inline code 中的 `%Pattern%` 不轉換。
- 標題中的標記被 validation 阻擋或明確忽略。
- 連結文字中的標記被 validation 阻擋或明確忽略。
- `50%`、`50%～80%` 與單獨 `%` 保持原文。
- 不跨行配對 `%`。
- 正文中的 HTML tag 與 attribute 不被修改。
- `regex-rule` 與 `playground-test` fenced block 不回歸。
- 內部字典連結有正確 base path 與 hash。

### 8.3 掃描器測試

- 能掃描所有已發佈課程。
- 報告有檔案、行號、字典 ID、命中文字與上下文。
- 已標記位置不再列為未審查候選。
- code、連結、標題與 HTML attribute 不列入候選。
- 高歧義 alias 可被標記為 high risk。
- 掃描器預設執行後 Git working tree 無變更。

### 8.4 內容驗證

- 所有已辨識 `%術語%` 都對應已發佈條目。
- 不存在重複 normalized glossary key。
- 不存在禁止位置的 glossary marker。
- 若 scanner 發現可能拼寫錯誤或近似字典名稱的 `%...%`，至少輸出警告。
- 候選數量與已標記數量可在 audit 報告中看到，但不固定成會阻擋正常內容調整的 snapshot。

### 8.5 Rendered HTML／SSR 測試

- 至少一個課程路由 server render 出 glossary trigger。
- SSR HTML 中沒有原始 `%Pattern%`。
- trigger 的顯示文字、字典 ID 與可存取名稱正確。
- 字典連結指向正確 hash。
- 原有 heading anchors、表格、details、code block、regex-rule 與 playground-test 仍正常。
- 沒有未清理的任意 HTML 進入即時解釋。

### 8.6 互動 E2E 測試

- hover trigger 後顯示正確定義。
- Tab 移入 trigger 後顯示正確定義。
- 點擊／tap trigger 後提示保持開啟。
- 開啟第二個詞彙時，第一個關閉。
- `Escape` 關閉並恢復焦點。
- 點擊卡片外部時關閉。
- 提示卡內的「查看完整字典」可到達正確錨點。
- 390px viewport 使用行動版型且無水平溢出。
- JavaScript console 無 hydration mismatch 或 event listener 錯誤。

### 8.7 完整品質指令

功能完成前至少執行：

```bash
npm run format:check
npm run lint
npm run typecheck
npm run validate:content
npm run validate:examples
npm run validate:glossary
npm run audit:glossary
npm run audit:a11y
npm run check:links
npm run build
npm run test
npm run test:security
npm run audit:production
npm run test:e2e
```

若實作時將 glossary validation 併入既有指令，應在開發手冊記錄最終指令名稱，不必為了符合上列範例而重複執行同一組驗證。

## 9. 手動驗收

### 9.1 內容與語意

- [ ] 逐課閱讀第 1～15 課，確認所有標記都真的有助於當前學習。
- [ ] 確認「或」、「模式」、「選擇」等普通語言未被誤標。
- [ ] 確認術語提示沒有重複同一句已經說清楚的定義。
- [ ] 確認同一課的重複標記均有教學上的理由。
- [ ] 確認提示中的定義在當前語境正確，沒有一詞多義造成的錯誤說明。
- [ ] 確認字典條目若需更新，已在集中資料源修正，不是只在 UI 寫特例。

### 9.2 桌面視覺

使用至少 1280px 寬度檢查：

- [ ] light theme 的底線、文字與提示卡對比清楚。
- [ ] dark theme 沒有低對比、暗底黑字或過亮光暈。
- [ ] small、default、large 字級下的正文行高不被 inline trigger 撐開。
- [ ] 提示位於視窗左右邊界時不被裁切。
- [ ] 提示不被 sticky header、TOC 或其他 stacking context 蓋住。
- [ ] 很長的 definition 與 syntax 可斷行，不撐破寬度。
- [ ] 一個畫面有多個詞彙時，視覺仍以教材正文為主。

### 9.3 行動裝置視覺與觸控

使用至少 320px 與 390px 寬度檢查：

- [ ] 點一下詞彙可開啟解釋，不會直接離開課程。
- [ ] 觸控目標容易點擊，且不遮蓋相鄰文字。
- [ ] 底部卡片不超出螢幕，不被瀏覽器底部 UI 過度遮擋。
- [ ] 提示卡內容太長時可捲動，但不會將整頁鎖死。
- [ ] 關閉按鈕、外部點擊與字典連結均可操作。
- [ ] 橫向檢查不得產生非預期的整頁水平捲軸。

### 9.4 鍵盤

- [ ] 只用 Tab／Shift+Tab 可移入與移出 trigger。
- [ ] focus-visible 輪廓清楚。
- [ ] Enter 與 Space 可依選定的 trigger 語意開啟提示。
- [ ] `Escape` 關閉提示後，焦點回到原 trigger。
- [ ] 鍵盤可到達「查看完整字典」連結。
- [ ] 關閉或切換提示時沒有焦點遺失到 `body`。

### 9.5 輔助科技

至少使用 Windows NVDA／Narrator 或同等 screen reader 完成一次主要流程：

- [ ] trigger 有可理解的名稱與狀態，不只宣告「按鈕」。
- [ ] 開啟後能感知術語名稱與定義。
- [ ] 不使用無法取得焦點的 hover-only 內容。
- [ ] 提示內有連結時，不誤用 `role="tooltip"`。
- [ ] 詞彙提示不會使每段落被重複、冗長宣告。
- [ ] 關閉後焦點位置可預測。

### 9.6 瀏覽器與 production

- [ ] Chromium-based desktop browser 通過。
- [ ] Firefox desktop 通過。
- [ ] WebKit／Safari 或對應的 Playwright WebKit 檢查通過。
- [ ] GitHub Pages base path 下的字典連結正確。
- [ ] 直接開啟含詞彙的深層課程路由仍可使用。
- [ ] production build 無 hydration warning、console error 或 404 asset。

## 10. 內容審查追蹤表

本表在 Phase 2 使用。「已審查」不代表一定需要加入詞彙標記；若該課沒有合適位置，可記錄 0 個並說明原因。

| 內容 | 掃描完成 | 語意審查 | 標記數 | 渲染檢查 | 備註 |
| --- | --- | --- | ---: | --- | --- |
| 第 1 課 | [x] | [x] | 3 | [x] | Pattern、Flags、Ephemerality |
| 第 2 課 | [x] | [x] | 1 | [x] | Pattern |
| 第 3 課 | [x] | [x] | 3 | [x] | greedy、非貪婪、flags |
| 第 4 課 | [x] | [x] | 1 | [x] | 捕捉分組；同步補入字典 alias |
| 第 5 課 | [x] | [x] | 4 | [x] | Global、Scoped、Affects、Ephemerality |
| 第 6 課 | [x] | [x] | 2 | [x] | Greedy、lazy |
| 第 7 課 | [x] | [x] | 1 | [x] | 「或」為明確 `|` 概念，不是普通連接詞 |
| 第 8 課 | [x] | [x] | 3 | [x] | 捕捉組、JSONPatch、Lookahead |
| 第 9 課 | [x] | [x] | 2 | [x] | Lookahead、Lookbehind |
| 第 10 課 | [x] | [x] | 1 | [x] | Flags；`g` 的 global 不誤標為 Global script |
| 第 11 課 | [x] | [x] | 2 | [x] | Affects、Ephemerality |
| 第 12 課 | [x] | [x] | 2 | [x] | Ephemerality、JSONPatch |
| 第 13 課 | [x] | [x] | 0 | [x] | 無合適新概念；契約內名稱維持 inline code |
| 第 14 課 | [x] | [x] | 1 | [x] | STscript |
| 第 15 課 | [x] | [x] | 2 | [x] | Affects、Ephemerality，用於結業除錯清單 |
| 課程前言（待確認） | [ ] | [ ] | 0 | [ ] | |
| SillyTavern 附錄（首波不納入） | [ ] | [ ] | 0 | [ ] | |

## 11. 完整驗收條件

`PROP-007` 只有在下列條件全部滿足時才可移至 TODO 完成紀錄：

1. 字典候選掃描可重複執行，且預設不修改原始教材。
2. 15 課已依語意逐篇審查，不是以全自動字串命中決定標記。
3. 所有正式標記保存在 Markdown 中，可 code review 與追蹤。
4. `%術語%` 可由已發佈的 term 或 alias 穩定解析。
5. code、連結、標題、HTML 與一般百分比沒有被誤轉換。
6. 桌面 hover、鍵盤 focus 與行動裝置 tap 均可查看同一定義。
7. 提示卡可關閉，同時只開啟一個，且焦點行為可預測。
8. 每個即時解釋都可前往完整字典錨點。
9. light、dark、small／default／large 字級與 320px 起的行動版型皆完成視覺檢查。
10. 鍵盤與至少一種 screen reader 主要流程完成手動驗收。
11. 內容、型別、lint、建置、單元、安全、rendered HTML、production audit 與 E2E 驗證全數通過。
12. 網站開發手冊已記錄標記語法、新增字典條目與執行掃描器的方法。

## 12. 風險與對策

### 12.1 `%` 與百分比共用字元

風險：無差別配對任意 `%...%` 會將百分比之間的文字當成詞彙。

對策：只轉換可完整命中已發佈 term／alias 的內容，其他百分號保持原文。對疑似拼寫錯誤的 marker 輸出警告。

### 12.2 alias 歧義

風險：規則掃描器將普通「或」、「模式」誤當成 Regex 概念。

對策：掃描只產生候選，並標示風險；最終必須逐篇語意審查並明確寫入 marker。

### 12.3 提示過多干擾閱讀

風險：教材出現大量底線與可聚焦元件，改變閱讀節奏與 Tab 順序。

對策：以本課首次重要出現為主，建議每課 2～6 個。人工視覺與鍵盤 QA 必須檢查密度。

### 12.4 inline trigger 影響行高與觸控

風險：使用標準 button 可撐高文字行；縮小後又可能不符合觸控使用性。

對策：在原型階段比較 inline button、帶擴張觸控區的 trigger 與行動底部卡片，並用 320px／390px 實際驗收決定最終 CSS。

### 12.5 焦點與 popover 語意錯誤

風險：在 tooltip role 中放連結、關閉後焦點遺失，或 hover 能看但鍵盤無法使用。

對策：使用可包含互動內容的 popover／dialog 語意，建立 Escape、恢復焦點、Tab 與 screen reader 手動驗收。

### 12.6 為即時解釋降低 Markdown 安全邊界

風險：為方便輸出提示而跳過 sanitize，或把 definition 當成任意 HTML。

對策：transformer 輸出受控元素與 ID，definition 以 React text node 渲染，所有元素與 attributes 經 schema 明確允許。

## 13. 回滾策略

本功能不涉及使用者資料遷移或資料庫變更，可分層回滾：

1. UI 異常但 markup 正常：關閉 client interaction，先退回有字典連結的靜態標示。
2. transformer 異常：從 `MarkdownLesson` 移除 plugin，原始 `%術語%` 會再次顯示，因此 production 回滾應與內容 marker patch 一起回退。
3. 內容標記品質不佳：依課程批次移除 marker，不必刪除掃描器或字典資料。
4. 掃描器報告不準：修正掃描規則，不影響 production runtime。

為降低風險，Phase 2 的內容變更應以 3～5 課為一批，並在 Phase 3 有基本 SSR 後才將大量 marker 合併到主要開發流程。

## 14. 未來擴充（不屬於第一版驗收）

- 將課程前言與 SillyTavern 附錄納入語意審查。
- 在速查表或案例頁使用相同 marker。
- 為內容編輯者產生可點選的 HTML／JSON 候選報告。
- 提供每章最大建議密度或重複提示 audit。
- 記錄讀者已理解的術語或建立個人詞彙複習卡。
- 在不影響 deterministic build 的前提下，使用離線 AI 審查輔助產生內容建議。

## 15. 開發前檢查

開始 Phase 0 前確認：

- [ ] 產品上接受 `%術語%` 為第一版標記語法。
- [ ] 首波範圍為第 1～15 課正文。
- [ ] 接受「掃描器只提候選，不自動改教材」。
- [ ] 接受「同一課同一術語通常只標一次」的內容原則。
- [ ] 接受桌面 hover／focus／click 與行動 tap 的完整互動範圍。
- [ ] 確認逐篇語意審查的最終 patch 需由人工 review。
