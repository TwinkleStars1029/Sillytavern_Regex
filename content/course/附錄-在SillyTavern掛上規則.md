# 附錄：在 SillyTavern 裡掛上你的 Regex 規則

## 你已經會寫規則了，這篇教你「寫好之後貼哪裡」

前面十五課教的都是 Regex 本身：Find 怎麼寫、Replace 怎麼寫、`$1` 怎麼放。  
但只要你沒真的掛進酒館，規則寫得再好也不會有任何效果。

這篇附錄專門處理另一半的問題：

**你寫好的 Find / Replace，要貼在 SillyTavern 的哪個欄位、勾哪些設定，才會真的作用在畫面上。**

> 提醒：SillyTavern 更新很快，選項名稱和位置會隨版本略有不同。  
> 這篇描述的是「功能」，你在自己的版本裡照著功能找對應選項即可。

本附錄依 [SillyTavern 官方 Regex 文件](https://docs.sillytavern.app/extensions/regex/) 核對；英文欄位名稱以官方現行文件為準，中文介面翻譯可能隨版本調整。

* * *

# 一、先找到 Regex 擴充

Regex 是 SillyTavern 的內建擴充，通常在這裡：

```plain text
右上角選單（Extensions / 擴充功能）
→ 找到「Regex」
→ 打開它的設定面板
```

打開後，你會看到一個 %Regex script% 清單，以及一個「新增規則」的按鈕（通常是 `+` 或「New Scoped / Global Script」之類）。

每一條規則，酒館稱為一個 **Regex Script（正則腳本）**。  
你在前面課學的每一條 Find / Replace，掛進來就是一條 script。

* * *

# 二、新增一條規則：欄位對照

點新增之後，會出現一個編輯畫面。最重要的三個欄位，跟你課本學的東西是一對一對應的：

| 酒館欄位 | 對應課本 | 你要填什麼 |
| --- | --- | --- |
| Name（腳本名稱） | 沒有，自己取 | 好認的名字，例如「隱藏 thinking」「story 正文卡」 |
| Find Regex（尋找） | 課本的 **Find** | 你的 Regex 規則 |
| Replace With（替換成） | 課本的 **Replace** | 替換內容，用 `$1`、`$2` 取捕捉分組 |

例如第十二課的 story 卡，掛進來就是：

```plain text
Name：story 正文卡
Find Regex：/<story>\s*([\s\S]*?)\s*<\/story>/g
Replace With：<div class="story-card"><div class="story-content">$1</div></div>
```

Replace 留空的規則（例如第十一課隱藏 thinking），就是 Replace With 欄位什麼都不填。

編輯器上方的 **%Test Mode%** 會顯示 Input 與 Output 對照。先把代表性的 AI 輸出貼入 Input，確認結果正確，再把 script 用在正式聊天。它比只在外部 Regex 工具測試更接近 SillyTavern 的實際設定。

* * *

# 三、Flags 和「需全域」怎麼設定

第十課教過 flags（`g`、`i`、`s`、`m`）。在酒館裡，flags 直接寫在 Find Regex 欄位，用 `/規則/flags` 格式：

```regex
/<story>\s*([\s\S]*?)\s*<\/story>/g
```

前面課本一直提醒的「需全域」，具體就是這件事：**在 Find Regex 結尾加上 `g`。**

沒有 `g` 會怎樣？同一則回覆裡如果有兩段 `<story>`、兩顆 `<choice>`，酒館只會處理第一個，後面的原樣留著。這是「規則明明對、卻只作用一次」最常見的原因。

所以應用課（第十一～十五課）的規則，只要那種標籤可能一則裡出現多次，就記得加 `g`。

> 小提醒：用 `/.../` 把規則包起來時，裡面的 `/`（例如 `</story>`）要跳脫成 `<\/story>`，這是第十課講過的原因。

* * *

# 四、Affects：這條規則作用在「哪一種文字」

編輯畫面裡有一組 **Affects（作用對象）** 的勾選，常見有：

| 選項 | 意思 |
| --- | --- |
| AI Response（AI 回覆；舊版或部分翻譯可能稱 AI Output） | AI 回覆的訊息 |
| User Input（使用者輸入） | 你自己送出的訊息 |
| Slash Commands | 斜線指令產生的文字 |
| World Info | 世界書內容 |
| %Reasoning% | Chat Completion API 回傳的獨立 reasoning 內容 |

**本課程從第十一課到第十五課，主要處理 AI 的回覆**（thinking、story、UpdateVariable、choice 都是 AI 吐出來的）。所以一般渲染規則請先勾 **AI Response**。若模型把推理放在獨立 reasoning 欄位，而不是回覆文字內的 `<thinking>`，則要另外評估勾選 **Reasoning**。

`World Info` 只有在規則也會影響送出提示時才有意義；依官方說明，通常需要勾 `Alter Outgoing Prompt`，或使用會直接改寫聊天內容的非 ephemeral 模式。

如果你發現規則沒作用，第一件事就是檢查這裡是不是勾錯了對象。

* * *

# 五、Ephemerality：只改「顯示」，還是連「內容」一起改

這是整篇附錄最重要的一節，也是第十一課留下的那個問題的答案。

第十一課提過：把 thinking「畫面不顯示」和「從內容裡真的刪掉」，效果不一樣。差別就藏在酒館的 **Ephemerality（暫時性）** 這組選項。常見有兩個開關：

| 設定 | 效果 | 適合 |
| --- | --- | --- |
| 兩個都不勾（預設） | 規則永久改寫這則訊息，存進聊天記錄 | 你確定要永久改掉原文（較少用，會動到存檔） |
| Alter Chat Display（只改顯示） | 只改變你「看到」的樣子，原文仍完整留在聊天記錄，也照樣送給 AI | 渲染卡片、美化畫面 |
| Alter Outgoing Prompt（只改送出的內容） | 只改「送給 AI」的內容，畫面和存檔不變 | 想讓 AI 之後看不到某段，但你自己還想看到 |
| 兩個都勾 | 顯示與送給 AI 的內容都套用規則，但不寫回聊天檔案 | 想讓兩邊一致，又不想永久改寫原始聊天 |

用第十一課的三種需求對照就很清楚：

- **只是不想在畫面看到 thinking**（需求 A）→ 勾 **Alter Chat Display**，Replace 留空。畫面上不見了，但原文還在，AI 之後仍讀得到自己的推理。
- **把 story 渲染成漂亮卡片**（第十二課）→ 勾 **Alter Chat Display**。這樣畫面是卡片，但送給 AI 的仍是乾淨的 `<story>` 標籤，不會被你的 HTML 污染上下文。
- **連 AI 之後都不該再看到這段**→ 這時才需要動到 **Alter Outgoing Prompt**。

**一句話原則**：做美化、做渲染，優先用 **Alter Chat Display**。它最安全，因為它不會改到你的存檔和送給 AI 的內容，改壞了也只是顯示問題。

* * *

# 六、Global 還是 Scoped：這條規則跟著誰

新增規則時，通常要選這條規則的 **Scope（範圍）**：

| 範圍 | 意思 |
| --- | --- |
| %Global%（全域腳本） | 存在你的設定裡，套用到所有角色 |
| %Scoped%（角色腳本） | 綁在某張角色卡上，匯出角色卡時會一起帶走 |

判斷方式：

- 這套渲染是你**自己所有卡都想用**的通用美化 → 用 **Global**。
- 這套規則是**某張卡專屬**的格式，你想連卡一起分享給別人 → 用 **Scoped**，這樣別人下載你的卡就自帶渲染。

注意 Global 和 Scoped 是兩個不同的分頁/清單，找不到規則時記得兩邊都看一下。

* * *

# 七、規則的執行順序：由上而下

規則清單是**由上往下依序執行**的，通常可以用拖曳調整順序。這正是第十五課「順序很重要」的實際操作面。

例如第十五課的輸出契約中，若 `choice` 位於 `story` 內，而且另有缺尾 `thinking` 的 fallback，建議順序是：

```plain text
1. 處理完整 thinking       ← 邊界最明確的規則先跑
2. 處理 thinking fallback  ← 只在需要容錯時加入
3. 轉換內層 choice         ← 外層 story 還存在時先處理
4. 渲染外層 story/content
5. 驗證並渲染 UpdateVariable
```

為什麼順序有差？因為前一條規則改過的結果，會變成後一條規則的輸入。如果你把某個大區塊整段改掉，裡面本來要被後面規則處理的標籤就跟著不見了。

一個好記的原則：**先看完整／容錯關係，再看內層／外層關係。** 這個順序來自本例的相依關係，不是所有規則都必須照抄的固定答案。

* * *

# 八、其他偶爾會用到的選項

| 選項 | 作用 |
| --- | --- |
| Min Depth / Max Depth | 限制規則只作用在「最近幾則」訊息。留空就是全部套用 |
| Run On Edit | 你編輯訊息時，規則要不要重新跑一次 |
| Disabled（停用） | 暫時關掉這條規則，但不刪除。除錯時很好用 |
| Trim Out | 在替換前，先把符合的某些片段整個丟掉 |
| Macros in Find Regex | 決定 Find 中的 `{{user}}`、`{{char}}` 等巨集是否替換，以及如何替換 |

### Min Depth / Max Depth

- `Min Depth = 0` 代表最近一則訊息，`1` 代表倒數第二則，以此類推。
- `Max Depth` 必須大於 Min Depth，否則規則不會套用。
- 例如 Min 0、Max 2，只處理最近三則訊息。
- Unlimited／留空的實際行為包含 Continue 等特殊情境，請用 Test Mode 與目前版本確認。

### Macros in Find Regex

| 模式 | 效果 | 建議情境 |
|---|---|---|
| Don't Substitute | 不替換巨集，把 `{{user}}` 等文字當成字面內容 | 真的要搜尋巨集文字本身 |
| Raw | 直接放入巨集值；值中的 Regex 特殊符號可能改變規則 | 確定巨集值安全且需要 Regex 語法時 |
| Escaped | 先跳脫巨集值再放入 Pattern | 只想搜尋角色名、使用者名等實際文字時較安全 |

規則清單還提供 Import／Export，以及 Global、Scoped 互相移動的操作。分享 script 前應先 Export 備份；匯入別人的規則時，先查看 Find、Replace、Affects 與 Ephemerality，不要直接啟用未知規則。

這些初學階段大多用不到，先知道有這些東西、之後遇到再回來查即可。

* * *

# 九、本課程的建議預設

如果你只想快點把課本的規則掛上去看效果，用這組設定最不會出錯：

| 設定 | 建議值 |
| --- | --- |
| Affects | 一般回覆渲染只勾 **AI Response**；獨立推理欄位才考慮 Reasoning |
| Ephemerality | 勾 **Alter Chat Display**（只改顯示） |
| Scope | 先用 **Global**，之後要分享卡再改 Scoped |
| Find Regex | 課本規則，可能出現多次的記得加 `/.../g` |
| Replace With | 課本的 Replace 內容 |

CSS 樣式（`.story-card` 這類）不是寫在這裡，而是另外貼在使用者介面設定的自訂 CSS 區。Regex 只負責把標籤轉成帶 class 的 HTML，長相交給 CSS。

若 Replace 會產生 HTML，官方文件另提醒需要在 User Settings 關閉 **Show `<tags>` in responses**，否則平台可能把標籤當文字顯示。選項位置與翻譯依版本而異，請先用測試訊息確認。

* * *

# 十、規則沒作用時的檢查清單

照這個順序檢查，幾乎能解決九成問題：

1. **Affects 有沒有勾 AI Response？** 若內容在獨立推理欄位，是否應改勾 Reasoning？
2. **可能出現多次的標籤，Find Regex 有沒有加 `g`？** 沒加只會處理第一個。
3. **這條規則是不是被 Disabled 了？**
4. **Global 和 Scoped 兩個清單都看過了嗎？** 規則可能存錯地方。
5. **Replace 裡的 `$1`、`$2` 位置對不對？** 多開了捕捉分組，正文可能跑到 `$2`（第七課、第十二課）。
6. **順序對不對？** 是不是被前面某條規則先把內容改掉了（第十五課、本篇第七節）。
7. **SillyTavern 的 Test Mode 結果對嗎？** 先在內建 Input／Output 對照測試；需要拆解 Regex 時，再搭配本站 Playground 或外部工具。
8. **HTML 被當成文字顯示嗎？** 檢查 User Settings 的 Show `<tags>` in responses，以及目前介面的 HTML／Markdown 顯示設定。

* * *

掛規則的部分就到這裡。規則的**寫法**回去看第一～十五課，規則的**掛法**看這篇，兩邊搭起來，你就能把 AI 的原始輸出真正變成畫面上的完整介面了。
