# 第八課：多行內容、換行、空白處理

## 為什麼酒館 Regex 常常「看起來對，卻抓不到」？

第八課的核心是：

**AI 輸出的格式不一定整齊，所以 Regex 不能寫得太死。**

在酒館裡，AI 很常多打一個空行、多一個縮排、少一個換行，或把標籤和內容分成不同列。  
所以你不能只寫「剛好符合某一種格式」的 Regex，而要讓它能容忍空白、換行、縮排。

例如你希望抓：

```html
<story>佐助看著她。</story>
```

但 AI 實際可能輸出：

```html
<story>
佐助看著她。
</story>
```

也可能輸出：

```html
<story>

    佐助看著她。

</story>
```

這三種對人類來說都差不多，但對 Regex 來說，如果寫法太死，它們可能是三種不同格式。

* * *

# 一、先認識空白相關符號

第八課最重要的是這幾個：

| 符號 | 意思 |
| --- | --- |
| `\s` | 任意空白，包含空格、換行、Tab |
| `\S` | 非空白 |
| `\n` | 換行 |
| `\t` | Tab 縮排 |
| `\s*` | 空白可有可無，可以是 0 個、1 個、很多個 |
| `\s+` | 至少要有 1 個空白 |
| `[\s\S]` | 任何字元，包含換行 |
| `[\s\S]*?` | 跨行抓任何內容，但不要貪心 |

這堂最常用的是：

```regex
\s*
```

以及：

```regex
[\s\S]*?
```

你可以先這樣記：

```regex
\s*
```

是用來處理「多出來的空白或換行」。

```regex
[\s\S]*?
```

是用來處理「中間有很多行內容」。

* * *

# 二、為什麼不用普通空格？

假設原文是：

```html
<story>佐助看著她。</story>
```

你寫：

```regex
<story>佐助看著她。</story>
```

這可以抓到。

可是如果 AI 改成：

```html
<story>
佐助看著她。
</story>
```

就抓不到了，因為你的 Regex 要求 `<story>` 後面馬上接「佐助」，但實際上 `<story>` 後面有一個換行。

所以應該寫得寬鬆一點：

```regex
<story>\s*佐助看著她。\s*</story>
```

這裡的 `\s*` 代表：

> `<story>` 後面可以沒有空白，也可以有空格、換行、空白行。  
> `</story>` 前面也可以沒有空白，也可以有空格、換行、空白行。

所以它可以同時匹配：

```html
<story>佐助看著她。</story>
```

也可以匹配：

```html
<story>
佐助看著她。
</story>
```

也可以匹配：

```html
<story>

佐助看著她。

</story>
```

這就是第八課的第一個重點：**不要假設 AI 會照你想的格式換行。**

* * *

# 三、`\s*` 和 `\s+` 的差別

這兩個很像，但意思不一樣。

```regex
\s*
```

代表：

> 空白可以有，也可以沒有。

```regex
\s+
```

代表：

> 一定要有至少一個空白。

例如原文有兩種：

```html
<name>佐助</name>
```

```html
<name> 佐助 </name>
```

如果你寫：

```regex
<name>\s*佐助\s*</name>
```

兩種都可以抓到。

但如果你寫：

```regex
<name>\s+佐助\s+</name>
```

那第一種抓不到，因為 `<name>` 和「佐助」之間沒有空白。

所以酒館裡比較常用的是：

```regex
\s*
```

因為 AI 有時候會換行，有時候不會；有時候會加空白，有時候不會。

* * *

# 四、為什麼酒館常用 `[\s\S]*?`

這是第八課最重要的模板。

你之前已經看過：

```regex
<story>\s*([\s\S]*?)\s*</story>
```

這條能抓：

```html
<story>
佐助站在窗邊。

窗外的雨聲很輕。
他沒有回頭。
</story>
```

中間即使有很多行，也能抓到。

很多初學者會寫：

```regex
<story>\s*(.*?)\s*</story>
```

看起來好像也對，但問題是：`.` 在很多情況下不包含換行。

所以如果內容是單行：

```html
<story>佐助站在窗邊。</story>
```

`(.*?)` 可能可以抓。

但如果內容是多行：

```html
<story>
佐助站在窗邊。
窗外的雨聲很輕。
</story>
```

`(.*?)` 很可能抓不完整，甚至抓不到。

所以在酒館處理段落時，推薦先用：

```regex
([\s\S]*?)
```

你可以把它背成：

> 把中間所有內容抓起來，包含換行，但不要貪心。

* * *

# 範例一：抓 `<story>` 正文，不管它是單行還是多行

## 原文 A：單行

```html
<story>佐助看著她。</story>
```

## 原文 B：多行

```html
<story>
佐助看著她。
她沒有立刻回答。
</story>
```

## 原文 C：多空白版本

```html
<story>


    佐助看著她。
    她沒有立刻回答。


</story>
```

你希望三種都抓得到，而且只取中間正文。

* * *

## 太死的寫法

```regex
<story>(.*)</story>
```

這個寫法的問題有兩個。

第一，`.*` 很貪心，容易抓太多。

第二，`.` 很可能不吃換行，所以多行內容會出問題。

如果原文是：

```html
<story>
佐助看著她。
她沒有立刻回答。
</story>
```

它不一定能正確抓到中間內容。

* * *

## 較穩定的寫法

```regex
<story>\s*([\s\S]*?)\s*</story>
```

拆解如下：

```regex
<story>
```

找開始標籤。

```regex
\s*
```

吃掉開始標籤後面可能多出來的空白、換行、空白行。

```regex
([\s\S]*?)
```

抓中間真正的正文內容，包含換行，並存成 `$1`。

```regex
\s*
```

吃掉結束標籤前面多出來的空白、換行、空白行。

```regex
</story>
```

找結束標籤。

Replace：

```html
<div class="story-card">$1</div>
```

結果會變成：

```html
<div class="story-card">佐助看著她。
她沒有立刻回答。</div>
```

這條就是酒館正文渲染最實用的基礎模板。

* * *

# 範例二：抓 `<mafia_affair>`，內容裡有很多欄位

你之前有做過類似「事務卡」的東西。這種格式很常跨很多行。

## 原文

```html
<mafia_affair>
[basic_info]
地點：南街
事件：收帳

[qimo_action]
歧墨派人封住巷口。

[user_status]
玩家被安排在車內等待。
</mafia_affair>
```

你想把整個 `<mafia_affair>` 內容抓出來，包成一張漂亮卡片。

* * *

## 錯誤寫法

```regex
<mafia_affair>(.*)</mafia_affair>
```

這條很可能抓不到完整內容，因為中間有很多換行。

而且如果同一則回覆裡有兩張事務卡，它也可能因為貪婪問題抓太多。

* * *

## 正確寫法

```regex
<mafia_affair>\s*([\s\S]*?)\s*</mafia_affair>
```

Replace：

```html
<div class="mafia-card">
  <div class="mafia-title">事務卡</div>
  <div class="mafia-body">$1</div>
</div>
```

這樣中間不管是幾行，都會被收進 `$1`。

* * *

## 如果內容前後多空白

原文如果變成：

```html
<mafia_affair>


[basic_info]
地點：南街
事件：收帳


</mafia_affair>
```

這條仍然可以抓到：

```regex
<mafia_affair>\s*([\s\S]*?)\s*</mafia_affair>
```

因為前後的 `\s*` 會幫你把多餘空白吃掉。

* * *

# 範例三：抓 `<Analysis>` 和 `<JSONPatch>` 兩個區塊

這是比較實用的進階例子，適合處理你的變數更新格式。

## 原文

```html
<UpdateVariable>
<Analysis>
- 歧墨的克制值增加。
- 外界恐慌度上升。
</Analysis>

<JSONPatch>
[
  { "op": "delta", "path": "/歧墨/克制值", "value": 1 },
  { "op": "delta", "path": "/歧墨/外界恐慌度", "value": 5 }
]
</JSONPatch>
</UpdateVariable>
```

你希望分別抓出：

```plain text
$1 = Analysis 內容
$2 = JSONPatch 內容
```

* * *

## 寫法

```regex
<UpdateVariable>\s*<Analysis>\s*([\s\S]*?)\s*</Analysis>\s*<JSONPatch>\s*([\s\S]*?)\s*</JSONPatch>\s*</UpdateVariable>
```

這條看起來很長，但拆開其實不難。

* * *

## 拆解

```regex
<UpdateVariable>\s*
```

找到 `<UpdateVariable>`，後面可以有空白或換行。

```regex
<Analysis>\s*
```

找到 `<Analysis>`，後面可以有空白或換行。

```regex
([\s\S]*?)
```

抓 Analysis 內容，存成 `$1`。

```regex
\s*</Analysis>\s*
```

允許 Analysis 內容後面有空白，然後找到 `</Analysis>`，再允許後面有空白或換行。

```regex
<JSONPatch>\s*
```

找到 `<JSONPatch>`。

```regex
([\s\S]*?)
```

抓 JSONPatch 內容，存成 `$2`。

```regex
\s*</JSONPatch>\s*</UpdateVariable>
```

找到結尾。

* * *

## Replace

```html
<div class="update-card">
  <div class="update-title">狀態更新</div>
  <div class="update-analysis">$1</div>
  <pre class="update-json">$2</pre>
</div>
```

結果概念：

```html
<div class="update-card">
  <div class="update-title">狀態更新</div>
  <div class="update-analysis">
- 歧墨的克制值增加。
- 外界恐慌度上升。
  </div>
  <pre class="update-json">
[
  { "op": "delta", "path": "/歧墨/克制值", "value": 1 },
  { "op": "delta", "path": "/歧墨/外界恐慌度", "value": 5 }
]
  </pre>
</div>
```

這裡最重要的是：每一段標籤之間都加上 `\s*`，讓 AI 多換幾行也不會失敗。

* * *

# 五、什麼時候用 `\n`，什麼時候用 `\s*`

很多初學者會想用 `\n` 指定換行，例如：

```regex
<story>\n([\s\S]*?)\n</story>
```

這條代表 `<story>` 後面必須剛好有換行，`</story>` 前面也必須剛好有換行。

它可以匹配：

```html
<story>
佐助看著她。
</story>
```

但抓不到：

```html
<story>佐助看著她。</story>
```

因為單行版本沒有換行。

所以除非你真的要強制格式，否則酒館裡通常不要優先用 `\n`，而是用：

```regex
\s*
```

也就是：

```regex
<story>\s*([\s\S]*?)\s*</story>
```

它可以同時接受有換行、沒換行、多個空白、多個空行。

簡單判斷如下：

| 需求 | 建議寫法 |
| --- | --- |
| 必須剛好是換行 | `\n` |
| 空白或換行可有可無 | `\s*` |
| 至少要有一個空白或換行 | `\s+` |
| 中間內容可能很多行 | `[\s\S]*?` |

酒館裡最常用的是 `\s*` 和 `[\s\S]*?`。

* * *

# 六、空白處理會不會把內容吃掉？

會，所以要知道你把 `\s*` 放在哪裡。

看這條：

```regex
<story>\s*([\s\S]*?)\s*</story>
```

它會把 `<story>` 後面、`</story>` 前面的空白吃掉。

例如：

```html
<story>

佐助看著她。

</story>
```

`$1` 會比較乾淨：

```plain text
佐助看著她。
```

這通常是好事。

但如果你真的想保留正文開頭和結尾的空白，就不要把 `\s*` 放在括號外。

可以改成：

```regex
<story>([\s\S]*?)</story>
```

這樣 `$1` 會包含原本的換行與空白。

不過在酒館渲染卡片時，通常希望內容乾淨，所以較推薦：

```regex
<story>\s*([\s\S]*?)\s*</story>
```

## `\s*` 只放在「結構邊界」

`\s*` 很方便，但不是越多越好。它適合放在標籤與內容的交界，例如 `<story>` 後面、`</story>` 前面；這樣可以容忍 AI 多打的換行，又不會把正文中真正需要保留的空白結構模糊掉。

例如下列寫法過度寬鬆，會連欄位內容之間原本應該存在的空白也一起模糊處理：

```regex
<name>\s*([\s\S]*?)\s*</name>\s*<value>\s*([\s\S]*?)\s*</value>
```

只有在兩個標籤之間本來就允許任意空白時，才應這樣寫。若提示詞要求它們相鄰，請把 `\s*` 拿掉，讓 Regex 幫你及早發現格式跑掉。

* * *

# 七、第八課常見錯誤

## 錯誤一：以為 `.` 一定能抓換行

錯誤寫法：

```regex
<story>(.*?)</story>
```

這在單行時可能成功，但多行時可能失敗。

酒館推薦寫法：

```regex
<story>\s*([\s\S]*?)\s*</story>
```

* * *

## 錯誤二：把格式寫得太精準

錯誤寫法：

```regex
<story>
([\s\S]*?)
</story>
```

這要求 `<story>` 後面一定要換行，`</story>` 前面也要換行。

如果 AI 輸出：

```html
<story>佐助看著她。</story>
```

就可能抓不到。

較穩定寫法：

```regex
<story>\s*([\s\S]*?)\s*</story>
```

* * *

## 錯誤三：忘記標籤之間可能有空白

例如你寫：

```regex
</Analysis><JSONPatch>
```

但 AI 實際輸出：

```html
</Analysis>

<JSONPatch>
```

中間多了一行空白，這樣就抓不到。

所以要寫：

```regex
</Analysis>\s*<JSONPatch>
```

這樣中間不管有沒有換行都可以。

* * *

# 八、第八課酒館實用模板

## 模板一：抓單一標籤內容

```regex
<標籤>\s*([\s\S]*?)\s*</標籤>
```

例子：

```regex
<story>\s*([\s\S]*?)\s*</story>
```

Replace：

```html
<div class="story-card">$1</div>
```

* * *

## 模板二：抓多段結構

```regex
<外層>\s*<內層A>\s*([\s\S]*?)\s*</內層A>\s*<內層B>\s*([\s\S]*?)\s*</內層B>\s*</外層>
```

例子：

```regex
<UpdateVariable>\s*<Analysis>\s*([\s\S]*?)\s*</Analysis>\s*<JSONPatch>\s*([\s\S]*?)\s*</JSONPatch>\s*</UpdateVariable>
```

這個模板假設 `<Analysis>` 一定在前、`<JSONPatch>` 一定在後，而且兩段都存在。若 AI 可能漏段、改順序，與其把 Regex 無限放寬，更穩定的做法是先在提示詞固定輸出格式，並在 SillyTavern Test Mode 以「單行、多行、空白行、缺少區塊」四種輸入逐一測試。

Replace：

```html
<div class="update-card">
  <div class="update-analysis">$1</div>
  <pre class="update-json">$2</pre>
</div>
```

* * *

## 模板三：標籤之間允許空白

```regex
</標籤A>\s*<標籤B>
```

例子：

```regex
</Analysis>\s*<JSONPatch>
```

可以匹配：

```html
</Analysis><JSONPatch>
```

也可以匹配：

```html
</Analysis>

<JSONPatch>
```

* * *

# 第八課總結

第八課要記住四件事。

第一，酒館 AI 輸出格式不穩定，所以 Regex 要容忍空白與換行。

第二，處理標籤時，常用：

```regex
\s*
```

讓空白、換行、空白行都變成可有可無。

第三，處理多行內容時，常用：

```regex
[\s\S]*?
```

不要只依賴：

```regex
.*?
```

第四，酒館最實用的模板是：

```regex
<標籤>\s*([\s\S]*?)\s*</標籤>
```

這條可以理解成：

**找到一組標籤，把中間多行內容抓出來，前後多餘空白自動忽略。**

* * *

# 第 8 課練習：多行內容、換行、空白處理

這一課練習 `\s*`、`\s+`、`[\s\S]*?`。

* * *

## 題目 1：抓單行與多行 `<story>`

原文 A：

```html
<story>佐助看著她。</story>
```

原文 B：

```html
<story>
佐助看著她。
她沒有回答。
</story>
```

目標：同一條 Regex 可以抓兩種格式，且正文內容為 `$1`。

請寫 Find。

* * *

## 題目 2：標籤之間允許空白

原文可能是：

```html
</Analysis><JSONPatch>
```

也可能是：

```html
</Analysis>

<JSONPatch>
```

目標：同一條 Regex 可以匹配這兩種情況。

請寫 Find。

* * *

## 題目 3：抓 `<UpdateVariable>` 裡的 `<Analysis>` 和 `<JSONPatch>`

原文：

```html
<UpdateVariable>
<Analysis>
- 克制值增加
</Analysis>

<JSONPatch>
[
  { "op": "delta", "path": "/歧墨/克制值", "value": 1 }
]
</JSONPatch>
</UpdateVariable>
```

目標：

```plain text
$1 = Analysis 內容
$2 = JSONPatch 內容
```

請寫 Find。

* * *

## 題目 4：判斷 `\s*` 和 `\s+`

原文 A：

```html
<name>佐助</name>
```

原文 B：

```html
<name> 佐助 </name>
```

哪一條可以同時匹配 A 和 B？

A：

```regex
<name>\s*佐助\s*</name>
```

B：

```regex
<name>\s+佐助\s+</name>
```

請說明原因。

* * *

## 題目 5：避免使用太死的換行

錯誤寫法：

```regex
<story>
([\s\S]*?)
</story>
```

這條可能抓不到：

```html
<story>佐助看著她。</story>
```

請改成更穩定的寫法。
* * *

## 第 8 課參考答案

題目 1：

```regex
<story>\s*([\s\S]*?)\s*</story>
```

這條能接受單行、多行、多空白版本。

* * *

題目 2：

```regex
</Analysis>\s*<JSONPatch>
```

`\s*` 可以匹配沒有空白，也可以匹配換行、空白行、Tab。

* * *

題目 3：

```regex
<UpdateVariable>\s*<Analysis>\s*([\s\S]*?)\s*</Analysis>\s*<JSONPatch>\s*([\s\S]*?)\s*</JSONPatch>\s*</UpdateVariable>
```

這裡每個標籤之間都加 `\s*`，可以容忍 AI 多換行。

* * *

題目 4：

A 可以同時匹配 A 和 B。

```regex
<name>\s*佐助\s*</name>
```

因為 `\s*` 代表空白可有可無。

B：

```regex
<name>\s+佐助\s+</name>
```

要求至少要有一個空白，所以抓不到：

```html
<name>佐助</name>
```

* * *

題目 5：

```regex
<story>\s*([\s\S]*?)\s*</story>
```

這條不要求 `<story>` 後面一定要換行，因此更適合酒館輸出。
