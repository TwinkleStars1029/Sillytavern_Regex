# 附錄：在 SillyTavern 裡掛上你的 Regex 規則

前面課程教的是 Regex 本身；這篇附錄處理另一半：把寫好的「尋找正規表示式(Find Regex)」與「取代為(Replace With)」放進 SillyTavern，設定正確的作用範圍與執行方式，並在正式聊天前完成測試。

# 開始前

本附錄的介面圖片以 **SillyTavern 1.18.0、繁體中文、深色主題**為基準。SillyTavern 更新很快，位置與翻譯可能改變；正文會同時保留官方英文名稱，請優先依功能判斷，不要只比對單一翻譯。

開始前先做兩件事：

1. 匯出或備份現有 script。未知來源的規則應先檢查「尋找正規表示式(Find Regex)」、「取代為(Replace With)」、「影響條目(Affects)」與「暫時性(Ephemerality)」，不要直接啟用。
2. 準備一段不含私人資料的測試文字。正式套用前先用內建「測試模式(Test Mode)」驗證，尤其不要直接用「永久改寫聊天內容」測試重要存檔。

本附錄依 [SillyTavern 官方 Regex 文件](https://docs.sillytavern.app/extensions/regex/) 與 [推理(Reasoning) 文件](https://docs.sillytavern.app/usage/prompts/reasoning/) 核對。這是非官方繁體中文教學，中文欄位名稱仍可能隨版本調整。

* * *

```sillytavern-ui-guide
```

* * *

# 五分鐘建立第一條規則

如果你只想先把課本規則掛上去看效果，先使用這組安全的起始設定：

| 設定 | 建議值 |
| --- | --- |
| 規則保存範圍 | 先用**全域腳本(Global scripts)**；角色專用規則才選**區域腳本(Scoped scripts)** |
| 影響條目(Affects) | 一般回覆渲染只勾**AI 輸出(AI Response)** |
| 暫時性(Ephemerality) | 勾**僅修改聊天顯示(Alter Chat Display)** |
| 尋找正規表示式(Find Regex) | 貼入課本規則；可能出現多次時加 `g` |
| 取代為(Replace With) | 貼入課本的取代(Replace)；要刪除匹配內容時留空 |

## 步驟 1：選擇 script 的範圍

從「擴充功能(Extensions)」展開「正規表示式(Regex)」，如[圖 1](#find-regex-area)所示。第一次練習先在[圖 2](#regex-panel-overview)點選 `+ 全域`，建立**全域腳本(Global script)**：它適用所有角色，也最容易找到。

- 所有角色都要使用的通用美化：選**全域腳本(Global scripts)**。
- 只屬於目前角色、希望跟角色卡一起分享：選**區域腳本(Scoped scripts)**。
- 需要隨**正規表示式預設組(Regex Presets)**切換整組規則：才考慮**預設腳本(Preset scripts)**。

## 步驟 2：填入核心欄位

開啟編輯器後，對照[圖 3](#regex-editor-overview)填入三個欄位：

| 酒館欄位 | 對應課本 | 要填什麼 |
| --- | --- | --- |
| 腳本名稱(Name) | 自己命名 | 能辨識用途的名稱，例如「story 正文卡」 |
| 尋找正規表示式(Find Regex) | 尋找(Find) | `/pattern/flags` 格式的規則 |
| 取代為(Replace With) | 取代(Replace) | 要輸出的內容，可用 `$1`、`$2` 取出捕捉分組 |

例如第十二課的 story 卡：

```plain text
腳本名稱(Name)：story 正文卡
尋找正規表示式(Find Regex)：/<story>\s*([\s\S]*?)\s*<\/story>/g
取代為(Replace With)：<div class="story-card"><div class="story-content">$1</div></div>
```

「取代為(Replace With)」留空代表刪除匹配內容。編輯器灰色提示文字只是 placeholder，不是已填入的「取代為」內容；按一下欄位後仍沒有內容，才是真正的空白替換。

每一組尋找(Find)／取代(Replace) 在 SillyTavern 中稱為一條 **Regex 規則腳本(Regex script)**。

## 步驟 3：確認 flags

旗標(flags) 直接寫在「尋找正規表示式(Find Regex)」結尾：

```regex
/<story>\s*([\s\S]*?)\s*<\/story>/g
```

`g` 代表處理所有匹配。沒有 `g` 時，同一則回覆若有兩段 `<story>` 或兩顆 `<choice>`，通常只會處理第一個。用 `/.../` 包住 pattern 時，標籤中的 `/` 要寫成 `<\/story>`。

## 步驟 4：設定影響條目(Affects) 與暫時性(Ephemerality)

課程中的渲染規則主要處理 AI 回覆，因此「**影響條目(Affects)**」先只勾「**AI 輸出(AI Response)**」。若模型把推理放在獨立欄位，而不是回覆裡的 `<thinking>`，才改用「**推理(%Reasoning%)**」。

美化卡片或只隱藏畫面內容時，在「**暫時性(Ephemerality)**」勾選「**僅修改聊天顯示(Alter Chat Display)**」。這樣原始聊天與送給 AI 的內容不變，測試失敗也不會直接改寫存檔。

## 步驟 5：使用測試模式(Test Mode)

點編輯器上方的「**測試模式(%Test Mode%)**」，把代表性的 AI 回覆貼進「輸入(Input)」，再比較「輸出(Output)」。下圖示範刪除 `<thinking>...</thinking>` 內容：「輸入(Input)」有標籤與思考內容，「輸出(Output)」只留下標籤外的 `[思考鏈]`，表示規則按預期生效。

```sillytavern-shot
{"src":"/images/sillytavern/04-test-mode.webp","alt":"SillyTavern Regex 測試模式(Test Mode)，以包含 thinking 標籤的輸入(Input) 測試隱藏規則，輸出(Output) 只留下思考鏈標記","caption":"圖 4：正式啟用前，使用測試模式(Test Mode) 比對輸入(Input) 與輸出(Output)，確認 thinking 內容已被移除。","width":798,"height":1231}
```

「測試模式(Test Mode)」比外部 Regex 工具更接近這條 script 在 SillyTavern 裡的實際設定。若結果不符，先修正這裡，不要急著回到正式聊天反覆試錯。

## 步驟 6：儲存、啟用與排序

1. 按「儲存(Save)」保存規則，再按「關閉(Close)」離開編輯器。
2. 回到圖 2 的對應清單，確認該 script 的總開關已啟用。
3. 多條規則可用左側拖曳把手調整順序；前一條的輸出會成為下一條的輸入。
4. 送出一段測試訊息，確認畫面結果和「測試模式(Test Mode)」一致。

若「取代為(Replace With)」會產生 HTML，官方文件另提醒要在「使用者設定(User Settings)」關閉「在回覆中顯示 `<tags>`(Show `<tags>` in responses)」，否則平台可能把標籤當文字顯示。`.story-card` 等 CSS 樣式不寫在「正規表示式(Regex)」編輯器，而是放在使用者介面設定的自訂 CSS。

* * *

# 重要設定為什麼這樣選

## 影響條目(Affects)：規則作用在哪一種文字

| 選項 | 意思 |
| --- | --- |
| AI 輸出(AI Response) | AI 回覆訊息；本課程一般渲染規則的主要選項 |
| 使用者輸入(User Input) | 使用者送出的訊息 |
| 斜線命令(Slash Commands) | 斜線指令產生的文字 |
| 世界資訊(World Info) | 世界書內容 |
| 推理(Reasoning) | Chat Completion API 回傳的獨立推理內容 |

若規則沒有作用，先確認內容真正位於「AI 輸出(AI Response)」還是獨立的「推理(Reasoning)」。「世界資訊(World Info)」通常還需要「僅修改系統提示詞(Alter Outgoing Prompt)」，或使用會直接改寫聊天內容的非暫時性模式。

## 暫時性(Ephemerality)：只改顯示，還是連內容一起改

| 設定 | 效果 | 適合情境 |
| --- | --- | --- |
| 兩個都不勾 | 永久改寫訊息並寫回聊天記錄 | 確定要改動原文時；測試階段不建議 |
| 僅修改聊天顯示(Alter Chat Display) | 只改畫面，原文與送給 AI 的內容不變 | 隱藏畫面內容、渲染卡片 |
| 僅修改系統提示詞(Alter Outgoing Prompt) | 只改送給 AI 的內容，畫面和存檔不變 | 不想讓 AI 之後再看到某段 |
| 兩個都勾 | 畫面與送出內容都套用規則，但不寫回聊天檔案 | 兩邊要一致、又要保留原始記錄 |

圖片中的「僅修改系統提示詞(Alter Outgoing Prompt)」會處理送出的 prompt，不應只照中文字面理解為 system prompt。

一句話原則：**美化與顯示用「僅修改聊天顯示(Alter Chat Display)」；只有在明確需要改變模型後續看到的內容時，才使用「僅修改系統提示詞(Alter Outgoing Prompt)」。**

## 全域、預設與區域腳本(Global, Preset, and Scoped scripts)

| 範圍 | 儲存與適用方式 |
| --- | --- |
| **全域腳本(%Global%)** | 儲存在本機設定，套用所有角色 |
| **預設腳本(Preset scripts)** | 儲存在目前「正規表示式預設組(Regex Presets)」，只在該預設組可用 |
| **區域腳本(%Scoped%)** | 儲存在目前角色卡，只適用該角色，匯出角色卡時可一起帶走 |

官方 Regex 說明目前對新版「預設腳本(Preset scripts)」的細節仍有限。找不到規則時，檢查「全域腳本(Global scripts)」、「預設腳本(Preset scripts)」、「區域腳本(Scoped scripts)」三個清單，以及目前選取的「正規表示式預設組(Regex Presets)」。

## 執行順序：先明確邊界，再處理內外層

規則由上往下執行，前一條的結果會成為下一條的輸入。以第十五課的輸出契約為例：

```plain text
1. 處理完整 thinking       ← 邊界最明確的規則先跑
2. 處理 thinking fallback  ← 只在需要容錯時加入
3. 轉換內層 choice         ← 外層 story 還存在時先處理
4. 渲染外層 story/content
5. 驗證並渲染 UpdateVariable
```

這個順序來自規則之間的相依關係，不是所有規則都要照抄的固定答案。好記的原則是：**先看完整／容錯關係，再看內層／外層關係。**

* * *

# 進階選項

初次建立 script 不必改動以下選項；遇到特定需求再回來查。

| 選項 | 作用 |
| --- | --- |
| 最小深度(Min Depth)、最大深度(Max Depth) | 限制只處理距離目前訊息特定深度的內容 |
| 編輯時執行(Run On Edit) | 編輯訊息時重新執行規則 |
| 停用(Disabled) | 阻止一般聊天流程自動執行，但保留部分手動觸發用途 |
| 修剪掉(Trim Out) | 取代前先移除匹配中的指定片段 |
| 巨集替換模式(Macros in Find Regex) | 決定「尋找正規表示式(Find Regex)」裡的 `{{user}}`、`{{char}}` 等巨集如何替換 |

## 訊息深度

- 「最小深度(Min Depth)」設為 `0` 代表最近一則訊息，`1` 代表倒數第二則。
- 「最大深度(Max Depth)」必須大於「最小深度(Min Depth)」，否則規則不會套用。
- 最小深度為 `0`、最大深度為 `2`，代表只處理最近三則訊息。
- 「無限制(Unlimited)」或留空，在「繼續(Continue)」等特殊情境可能有不同結果，請用目前版本的「測試模式(Test Mode)」確認。

## 巨集替換模式

| 模式 | 效果 | 建議情境 |
| --- | --- | --- |
| 不替換（純文字匹配）(Don't Substitute) | 不替換巨集，把 `{{user}}` 當成字面文字 | 真的要搜尋巨集本身 |
| 原始模式(Raw) | 直接插入巨集值；值中的特殊符號可能改變 Regex | 確定巨集值安全且需要 Regex 語法 |
| 跳脫模式(Escaped) | 跳脫巨集值後再放入 pattern | 只想搜尋角色名、使用者名等實際文字時較安全 |

## 兩種停用狀態

編輯器裡的「停用(Disabled)」會阻止一般聊天流程自動執行，但 script 仍可能由「斜線命令(Slash Commands)」或 STscript 觸發。主清單的總開關關閉後，連這些觸發方式也不可用。除錯時兩處都要檢查。

主面板也提供「匯入(Import)」、「匯出(Export)」、「批次編輯(Bulk Edit)」、「除錯器(Debugger)」，以及在「全域腳本(Global scripts)」與「區域腳本(Scoped scripts)」之間移動規則的工具。分享或大量修改前先匯出備份；匯入未知 script 時先閱讀設定與「取代為(Replace With)」的內容。

* * *

# 規則沒作用時的檢查清單

請依建立流程的順序檢查：

1. **規則保存範圍正確嗎？** 「全域腳本(Global scripts)」、「預設腳本(Preset scripts)」、「區域腳本(Scoped scripts)」三個清單都看過了嗎？目前選到正確的「正規表示式預設組(Regex Presets)」嗎？
2. **核心欄位完整嗎？** 「尋找正規表示式(Find Regex)」是否採 `/pattern/flags` 格式？「取代為(Replace With)」留空是有意刪除，還是誤把 placeholder 當成內容？
3. **可能出現多次的規則有 `g` 嗎？** 沒有 `g` 通常只處理第一個匹配。
4. **影響條目(Affects) 選對來源嗎？** 一般回覆用「AI 輸出(AI Response)」；獨立推理內容才用「推理(Reasoning)」。
5. **兩種停用狀態都檢查了嗎？** 編輯器的「停用(Disabled)」和主清單總開關的行為不同。
6. **測試模式(Test Mode) 的輸入(Input)、輸出(Output) 正確嗎？** 先在圖 4 的內建測試確認，再用本站 Playground 拆解複雜 Regex。
7. **捕捉分組編號正確嗎？** 多一組括號可能讓正文從 `$1` 變成 `$2`。
8. **執行順序正確嗎？** 前一條是否先改掉了後面規則需要的標籤？
9. **HTML 被當成文字嗎？** 檢查「在回覆中顯示 `<tags>`(Show `<tags>` in responses)」、自訂 CSS 與目前介面的 HTML／Markdown 顯示設定。
10. **深度或巨集設定限制了匹配嗎？** 暫時恢復「無限制(Unlimited)」，並用「跳脫模式(Escaped)」或「不替換（純文字匹配）(Don't Substitute)」再測一次。

規則的**寫法**回到課程正文，規則的**掛法**使用這篇附錄。只要依序完成「找到面板 → 建立 script → 填欄位 → 選擇規則保存範圍 → 測試模式(Test Mode) → 儲存排序」，就能把 AI 的原始輸出安全地轉成需要的畫面。
