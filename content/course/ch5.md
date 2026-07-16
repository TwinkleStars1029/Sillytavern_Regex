# 第五課：酒館 Regex 的基本使用流程

## 這一課，我們第一次讓規則「真的動起來」

前面四課，你都是在紙上、在 regex101 上練 Regex：寫 Find、寫 Replace、看 `$1`。

但那些都還沒進酒館。這一課要做一件很有儀式感的事：

**第一次把一條規則掛進 SillyTavern，讓 AI 吐出來的文字，經過你的規則，變成玩家看到的漂亮樣子。**

這一課的重點不是學很多新語法，而是把「一條規則從寫好到生效」的完整流程，從頭到尾走一遍。

* * *

# 一、先看懂整個流程

酒館 Regex 的核心，其實只有三步：

```plain text
AI 輸出原始內容
→ Regex 偵測指定格式
→ Replace 替換成玩家真正看到的格式
```

用一張圖來記：

```plain text
AI 輸出原始內容        <story>佐助沒有回頭。</story>
        ↓
Regex 偵測指定格式     Find:    <story>([\s\S]*?)</story>
        ↓
Replace 替換成新格式   Replace: <div class="story-card">$1</div>
        ↓
玩家看到美化結果       一張漂亮的劇情卡片
```

你要記住一件事：**AI 只負責吐出乾淨的標籤，好不好看是 Regex 加 CSS 的事。**

這樣分工的好處是：AI 不用每次都寫一大堆 HTML，出錯機率低，你也可以隨時改樣式，不用重新調教 AI。

* * *

# 二、你的第一個完整酒館 Regex

我們的目標很簡單：讓 AI 輸出的 `<story>` 標籤，變成一張劇情卡片（也就是把 `<story>...</story>` 換成 `<div class="story-card">...</div>`）。

規則是：

```regex
Find:
<story>([\s\S]*?)</story>

Replace:
<div class="story-card">$1</div>
```

拆開來看，其實你在第四課都學過了：

- `<story>` 和 `</story>`：就是普通的標籤文字，直接寫。
- `(...)`：括號，把中間的內容抓起來，變成 `$1`。
- `$1`：在 Replace 裡，代表剛剛括號抓到的內容。

唯一一個新面孔，是括號裡的 `[\s\S]*?`。

* * *

# 三、`[\s\S]*?`：先背起來就好

第四課抓內容時，你用的是 `.*`。這一課開始，我們換成新寫法 `[\s\S]*?`。

它的意思，你現在只要先簡化理解成一句話：

> **抓取包含換行在內的任意內容，而且不要貪心。**

就這樣。這一課不用懂原理，先照抄、先會用。但我先誠實講清楚之後會在哪裡拆開：

- **為什麼它比 `.*` 穩？** 因為 `.` 預設不吃換行，酒館內容常常好幾行，用 `.*` 容易抓不到。這個原因，**第八課**會講。
- **為什麼要加那個 `?`？** 那個 `?` 是「不要貪心」，避免一次抓太多。這個原因，**第六課**會講。

現在你只要記住這個「萬用抓內容」的樣子：以後只要抓一對標籤中間的內容，就把它放進括號裡。

```regex
<標籤名>([\s\S]*?)</標籤名>
```

這一條，就是你未來處理酒館 60% 渲染需求的萬用模板。先背起來。

* * *

# 四、實際把它掛進酒館

規則寫好了，但只要沒掛進酒館，它就什麼都不會發生。

這一節，我們一步一步把上面那條 story 規則，第一次掛進 SillyTavern。

**第 1 步：找到 Regex 擴充**

右上角選單（Extensions / 擴充功能）→ 找到「Regex」→ 打開設定面板 → 點「新增 script」的按鈕。

**第 2 步：填三個最重要的欄位**

打開新增畫面後，會有很多欄位，但你現在只要填三個：

| 酒館欄位 | 填什麼 |
| --- | --- |
| Script Name（腳本名稱） | 隨便取個好認的名字，例如「story 正文卡」 |
| Find Regex（尋找） | `<story>([\s\S]*?)</story>` |
| Replace With（替換成） | `<div class="story-card">$1</div>` |

**第 3 步：勾 Affects → AI Response**

Affects 是「這條規則要作用在哪一種文字」。

我們要處理的 `<story>` 是 **AI 吐出來的**，所以勾 **AI Response**。舊版本或部分翻譯可能仍顯示 AI Output。

**第 4 步：勾 Ephemerality → Alter Chat Display**

Ephemerality 決定「只改顯示，還是連內容一起改」。

我們只是想把畫面變漂亮，不想動到存檔、也不想污染送給 AI 的內容，所以勾 **Alter Chat Display（只改顯示）**。

**第 5 步：儲存**

存檔之後，這條規則就生效了。

> 以上是最精簡的第一次上手版本。每個選項（Global / Scoped、flags、順序、Ephemerality 的其他模式……）的完整說明，見[附錄：在 SillyTavern 裡掛上你的 Regex 規則](附錄-在SillyTavern掛上規則.md)。

* * *

# 五、看到成果：替換前 vs 替換後

現在假設在對話裡，AI 這樣回覆：

```html
<story>
佐助沒有回頭，只是聲音低了下去。
千渟站在原地，沒有追上去。
</story>
```

**掛規則之前**，你在畫面上會直接看到一堆標籤：

```plain text
<story>
佐助沒有回頭，只是聲音低了下去。
千渟站在原地，沒有追上去。
</story>
```

很醜，`<story>` 這種標籤還大剌剌露在外面。

**掛規則之後**，酒館偵測到 `<story>...</story>`，把它替換成：

```html
<div class="story-card">
佐助沒有回頭，只是聲音低了下去。
千渟站在原地，沒有追上去。
</div>
```

標籤不見了，內容被包進一個 `story-card` 的容器裡。

**關於「美不美」這件事：**

你可能會發現，掛完之後畫面好像也沒真的變漂亮，只是標籤消失了。這是正常的。`<div class="story-card">` 只是「掛了一個名牌」，真正讓它變成有邊框、底色、圓角的卡片，是 **CSS** 的工作。

CSS 樣式（像是 `.story-card { ... }`）**不是寫在 Regex 這裡**，而是另外貼在酒館的「使用者介面設定 → 自訂 CSS」區。

這一課**先不管美不美**，只要確認 AI 的 `<story>` 標籤成功被換成了 `<div class="story-card">`，就代表整個流程通了。美化是之後的事。

* * *

# 六、沒作用時的三步排查

第一次掛規則，很常掛完發現「畫面完全沒變」。別慌，照這三步檢查，幾乎都能解決：

**第 1 步：Affects 勾了嗎？**

最常見的錯，就是忘了勾 **AI Response**。沒勾對象，規則等於對空氣生效。回去確認 Affects 有勾 AI Response。

**第 2 步：規則打錯了嗎？**

回到 [regex101.com](https://regex101.com)，把你的 Find 規則和 AI 的原文貼上去，確認它真的抓得到 `<story>...</story>`。如果在 regex101 上就抓不到，那問題在規則本身，不是酒館。

**第 3 步：標籤名對得上 AI 實際輸出嗎？**

你寫的是 `<story>`，但 AI 實際吐的可能是 `<Story>`（大寫）、`<story >`（多空格），或根本是別的字。去看 AI 真正輸出的原文，確認標籤名一字不差地對得上。

> 排查清單的完整版（包含 `g` flag、Disabled、Global/Scoped、執行順序等）見[附錄](附錄-在SillyTavern掛上規則.md)第十節。

* * *

# 七、這一課你學會了什麼

用一句話總結第五課：

**你已經能完成第一個可用的酒館 Regex，把指定標籤變成 HTML 卡片，並且知道怎麼把它掛進酒館、怎麼檢查它有沒有生效。**

要記住的模板只有一條：

```regex
Find:    <標籤名>([\s\S]*?)</標籤名>
Replace: <div class="你的卡片class">$1</div>
```

以及掛規則的三個關鍵：Find / Replace 填對、Affects 勾 **AI Response**、Ephemerality 勾 **Alter Chat Display**。

* * *

## 第 5 課練習：把規則掛進流程

這一課的練習，重點在「照著萬用模板，把不同標籤套進去」，順便熟悉掛規則的設定。

* * *

## 題目 1：把 `<story>` 變成劇情卡片

原文：

```html
<story>
千渟低下頭，沒有回答佐助。
</story>
```

目標：把它變成 `<div class="story-card">內容</div>`。

請寫出 Find 和 Replace。

* * *

## 題目 2：把 `<thinking>` 隱藏起來（初版）

原文：

```html
<thinking>
佐助其實很想追上去，但他停住了。
</thinking>
```

目標：讓玩家在畫面上看不到這段 `<thinking>`。

提示：Replace 留空，就等於「把抓到的東西換成空的」，也就是刪掉。

請寫出 Find 和 Replace，並說明 Affects 和 Ephemerality 各要勾什麼。

* * *

## 題目 3：把 `<name>` 變成粗體

原文：

```html
<name>佐助</name>
```

目標：變成 `<b>佐助</b>`。

請寫出 Find 和 Replace。

* * *

## 題目 4：判斷這條規則會不會生效

小明寫了一條規則：

```regex
Find:
<story>([\s\S]*?)</story>

Replace:
<div class="story-card">$1</div>
```

他掛進酒館後，發現畫面完全沒變。檢查發現：Affects 只勾了 **User Input**。

請問為什麼沒生效？該怎麼改？

* * *

## 題目 5：標籤名對不上

小美的規則是：

```regex
<story>([\s\S]*?)</story>
```

但她的 AI 實際輸出的是：

```html
<STORY>
佐助轉過身。
</STORY>
```

規則抓不到。請說出原因，並提出至少一種解決方向。

* * *

## 題目 6：自己設計一個標籤（開放題）

想像你想讓 AI 輸出「角色心情」，然後你用 Regex 把它變成一張心情卡片。

請你：

1. 自己設計一個標籤名（例如 `<mood>`）。
2. 寫出配套的 Find 和 Replace（Replace 要包成一個帶 class 的 `<div>`）。
3. 說明這條規則的 Affects 和 Ephemerality 要怎麼勾。

* * *

## 題目 7：完整流程口述

不用寫 Regex。請你用自己的話，把「AI 輸出 → Regex 偵測 → Replace 替換 → 玩家看到」這四步，套在 `<story>` 的例子上講一遍。

* * *

## 第 5 課參考答案

**題目 1：**

```regex
Find:
<story>([\s\S]*?)</story>

Replace:
<div class="story-card">$1</div>
```

* * *

**題目 2：**

```regex
Find:
<thinking>([\s\S]*?)</thinking>

Replace:
（留空）
```

- Affects：勾 **AI Response**（因為 thinking 是 AI 吐出來的）。
- Ephemerality：勾 **Alter Chat Display**（只改顯示，原文還在，AI 之後仍讀得到自己的推理）。

Replace 留空，抓到的整段 `<thinking>...</thinking>` 就被換成空字串，畫面上就看不到了。

* * *

**題目 3：**

```regex
Find:
<name>([\s\S]*?)</name>

Replace:
<b>$1</b>
```

`$1` 抓到的是 `佐助`，所以結果是 `<b>佐助</b>`。

* * *

**題目 4：**

因為 `<story>` 是 **AI 輸出的**內容，但小明的 Affects 只勾了 **User Input（使用者輸入）**，等於規則只會去處理「玩家自己打的字」，完全碰不到 AI 的回覆。

**改法**：把 Affects 改成勾 **AI Response**。

* * *

**題目 5：**

原因：Regex 預設**區分大小寫**。小美寫的是小寫 `<story>`，但 AI 輸出的是大寫 `<STORY>`，標籤名對不上，所以抓不到。

解決方向（任一即可）：

1. 把規則改成大寫，對上 AI 的輸出：`<STORY>([\s\S]*?)</STORY>`。
2. 讓規則不分大小寫（加上 `i` flag，這在第十課會學）。
3. 或者回頭調 AI 的輸出格式，讓它固定吐小寫 `<story>`。

（重點觀念：規則要跟 AI 的**實際輸出**一字不差地對上。）

* * *

**題目 6：**（參考答案，設計不唯一）

假設標籤設計成 `<mood>`：

```regex
Find:
<mood>([\s\S]*?)</mood>

Replace:
<div class="mood-card">$1</div>
```

- Affects：勾 **AI Response**。
- Ephemerality：勾 **Alter Chat Display**。

只要 AI 之後固定輸出 `<mood>佐助此刻很煩躁。</mood>`，這條規則就會把它變成一張 `mood-card`。

（你也可以設計成 `<emotion>`、`<feeling>` 等等，重點是：先決定標籤名，再把它套進萬用模板 `<標籤名>([\s\S]*?)</標籤名>`。）

* * *

**題目 7：**（參考答案，講法不唯一）

1. **AI 輸出**：AI 在回覆裡吐出 `<story>佐助轉過身。</story>` 這種帶標籤的原始內容。
2. **Regex 偵測**：我掛的規則用 `<story>([\s\S]*?)</story>` 去偵測，抓到 `<story>` 和 `</story>` 之間的內容。
3. **Replace 替換**：把抓到的內容放進 `<div class="story-card">$1</div>`，`$1` 就是剛剛抓到的那句話。
4. **玩家看到**：畫面上不再是裸露的 `<story>` 標籤，而是一個 `story-card` 容器包住的正文（再配上 CSS 就是漂亮卡片）。

* * *

上一課：[第四課](ch4.md)｜下一課：[第六課](ch6.md)｜更多練習：[第 1～5 課練習題](1~5課的練習題.md)｜掛規則完整版：[附錄](附錄-在SillyTavern掛上規則.md)
