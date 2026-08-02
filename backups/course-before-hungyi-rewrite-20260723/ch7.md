# 第七課：分組、或、可選內容

## 讓 Regex 從「只能找一種」變成「可以找很多種」

第七課的核心是：

**當你想讓 Regex 同時接受多種寫法，就需要用到分組、或、可選內容。**

第六課是在解決「不要抓太多」；第七課則是在解決「不要寫太死」。

在酒館裡，AI 的輸出格式有時候不會每次都一模一樣。例如你可能希望它輸出：

```html
<thinking>
角色內心推理
</thinking>
```

但有時它可能輸出：

```html
<reasoning>
角色內心推理
</reasoning>
```

或者你設計了兩種標籤：

```plain text
[metacognition]
[love_qkll]
```

如果每一種格式都寫一條 Regex，會變得很亂。第七課就是教你怎麼把多種可能合併成一條規則。

* * *

# 一、先理解「或」：`A|B`

`|` 的意思是「或者」。

例如：

```regex
佐助|鳴人
```

意思是：

```plain text
找到「佐助」或者「鳴人」
```

所以它可以匹配：

```plain text
佐助看著她。
```

也可以匹配：

```plain text
鳴人跑了過來。
```

但不會匹配：

```plain text
小櫻站在旁邊。
```

這個符號很好理解，但有一個很重要的問題：**它的範圍很容易超出你想像。**

例如你寫：

```regex
<佐助|鳴人>
```

你可能以為它代表：

```plain text
<佐助>
或
<鳴人>
```

但實際上它比較像：

```plain text
<佐助
或
鳴人>
```

因為 `|` 左右兩邊會直接分開判斷。

所以當你想限制「或」的範圍時，就需要用括號。

* * *

# 二、分組：用括號把東西包起來

括號 `()` 的意思是「把這一段視為一組」。

例如：

```regex
<(佐助|鳴人)>
```

這才是真的表示：

```plain text
<佐助>
或
<鳴人>
```

因為括號把：

```regex
佐助|鳴人
```

包成一組。

所以它可以匹配：

```html
<佐助>
```

也可以匹配：

```html
<鳴人>
```

但不會亂匹配：

```plain text
<佐助
鳴人>
```

在酒館裡，分組最常見的用途是讓一條 Regex 支援多種標籤。

例如：

```regex
<(story|content)>[\s\S]*?</(story|content)>
```

這條可以匹配：

```html
<story>劇情內容</story>
```

也可以匹配：

```html
<content>劇情內容</content>
```

不過這裡先注意一個小問題：這條雖然能用，但它允許一種不太合理的情況：

```html
<story>劇情內容</content>
```

因為第一組 `(story|content)` 和第二組 `(story|content)` 是各自獨立判斷的。

這個問題之後可以用「反向引用」解決，但第七課先不急著處理。你目前先理解：括號可以把多種可能收在一起。

* * *

# 三、捕捉分組與不捕捉分組

這裡是第七課最重要的地方。

一般括號 `()` 會把內容記起來，之後可以用 `$1`、`$2` 放到 Replace 裡。

例如：

```regex
<name>(佐助|鳴人)</name>
```

原文：

```html
<name>佐助</name>
```

這時 `$1` 會是：

```plain text
佐助
```

如果原文是：

```html
<name>鳴人</name>
```

那 `$1` 會是：

```plain text
鳴人
```

這種會產生 `$1` 的括號，叫做「捕捉分組」。

但是有時候你只是想用括號控制範圍，並不想產生 `$1`。這時候可以用：

```regex
(?:佐助|鳴人)
```

這叫做「不捕捉分組」。

意思是：

```plain text
這一組只是用來判斷，不要記到 $1 裡。
```

差別如下：

| 寫法 | 會不會產生 `$1` | 用途 |
| --- | --- | --- |
| `(佐助\|鳴人)` | 會 | 捕捉其中實際匹配到的名字 |
| `(?:佐助\|鳴人)` | 不會 | 只控制「或」的範圍 |

* * *

# 四、為什麼酒館常用 `(?:A|B)`

酒館 Regex 裡很常看到這種寫法：

```regex
\[(?:metacognition|love_qkll)\]
```

這條的意思是：

```plain text
找 [metacognition] 或 [love_qkll]
```

拆開看：

```regex
\[
```

代表找左中括號 `[`。中括號是 Regex 的特殊符號（字元集合），要照第二課的方式加 `\` 跳脫，寫成 `\[`。

```regex
(?:metacognition|love_qkll)
```

代表中間可以是 `metacognition` 或 `love_qkll`。

```regex
\]
```

代表找右中括號 `]`，同樣要跳脫成 `\]`。

所以整條就是：

```plain text
[metacognition]
或
[love_qkll]
```

這裡用 `(?: )` 而不是 `( )`，是因為你通常不需要把 `metacognition` 或 `love_qkll` 存成 `$1`。你只是要判斷它是哪一種標籤而已。

* * *

# 五、可選內容：`?`

`?` 有兩種常見意思。這一課先學第一種：**前面的東西可有可無。**

例如：

```regex
佐助君?
```

這代表：

```plain text
佐助
或
佐助君
```

因為 `?` 只作用在它前面那一個字，也就是「君」。

所以它可以匹配：

```plain text
佐助
```

也可以匹配：

```plain text
佐助君
```

再看 HTML 標籤常見例子：

```regex
<\/?thinking>
```

這條可以匹配：

```html
<thinking>
```

也可以匹配：

```html
</thinking>
```

拆開來看：

```regex
<
```

找 `<`。

```regex
\/?
```

找 `/`，但 `/` 可有可無。

```regex
thinking>
```

找 `thinking>`。

所以：

```regex
<\/?thinking>
```

意思就是：

```plain text
<thinking> 或 </thinking>
```

這在你想同時找開始標籤與結束標籤時很方便。

* * *

# 範例一：同時匹配 `[metacognition]` 和 `[love_qkll]`

這個範例非常接近你之前用過的酒館格式。

## 原文

```plain text
[metacognition]
佐助現在其實很在意她，只是不想承認。

<content>
佐助別開視線：「隨便妳。」
```

或者：

```plain text
[love_qkll]
他對她的靠近有明顯反應，但仍然壓著情緒。

<content>
佐助沉默了一下。
```

你希望同一條 Regex 可以處理這兩種開頭。

* * *

## 寫法一：分開寫，較笨但好懂

你可以寫兩條：

```regex
\[metacognition\]\s*([\s\S]*?)(?=<content>)
```

以及：

```regex
\[love_qkll\]\s*([\s\S]*?)(?=<content>)
```

這樣當然可以，但缺點是規則變多，維護麻煩。

* * *

## 寫法二：用 `|` 合併

```regex
\[(?:metacognition|love_qkll)\]\s*([\s\S]*?)(?=<content>)
```

這條的意思是：

```plain text
先找 [metacognition] 或 [love_qkll]
接著吃掉後面的空白
再把後面的內容抓起來
直到遇到 <content> 為止
```

拆開看：

```regex
\[
```

找 `[`（記得跳脫）。

```regex
(?:metacognition|love_qkll)
```

中間可以是 `metacognition` 或 `love_qkll`。

```regex
\]
```

找 `]`（記得跳脫）。

```regex
\s*
```

標籤後面可能有空白或換行，把它吃掉。

```regex
([\s\S]*?)
```

抓中間內容，並存成 `$1`。

```regex
(?=<content>)
```

看到 `<content>` 就停，但不吃掉 `<content>`。

* * *

## Replace 範例

如果你想把這段思考包成隱藏區塊，可以這樣：

```html
<div class="hidden-thinking">$1</div>
```

如果你想直接移除，就讓 Replace 留空。

這條 Regex 的重點是：

```regex
(?:metacognition|love_qkll)
```

它讓一條規則同時支援兩種標籤。

* * *

# 範例二：同時處理 `<story>` 和 `<content>`

有時候你可能會讓 AI 輸出正文，但標籤名稱不固定。

可能是：

```html
<story>
佐助站在窗邊。
</story>
```

也可能是：

```html
<content>
佐助站在窗邊。
</content>
```

你希望兩種都渲染成同一種卡片。

* * *

## 建議寫法：開閉標籤必須同名

```regex
<(story|content)>\s*([\s\S]*?)\s*</\1>
```

這條可以匹配：

```html
<story>
佐助站在窗邊。
</story>
```

也可以匹配：

```html
<content>
佐助站在窗邊。
</content>
```

Replace：

```html
<div class="story-card">$2</div>
```

結果：

```html
<div class="story-card">佐助站在窗邊。</div>
```

* * *

## 拆解說明

```regex
<
```

找開始的 `<`。

```regex
(story|content)
```

標籤名稱可以是 `story` 或 `content`。

```regex
>
```

找 `>`。

```regex
\s*
```

忽略標籤後面的空白與換行。

```regex
([\s\S]*?)
```

抓正文內容，存成 `$2`。

```regex
\s*
```

忽略正文結尾的空白與換行。

```regex
<\/\1>
```

找與開始標籤同名的結束標籤；`\1` 會引用第一組捕捉到的 `story` 或 `content`。

* * *

## 為什麼要檢查開閉標籤

如果開頭與結尾分開寫成兩組選項，就可能匹配到錯誤混搭。

例如：

```html
<story>
佐助站在窗邊。
</content>
```

因此本課預設使用這個嚴謹寫法：

```regex
<(story|content)>\s*([\s\S]*?)\s*</\1>
```

這裡的 `\1` 代表「跟第一組捕捉到的內容一樣」。

如果開頭是：

```html
<story>
```

那結尾就必須是：

```html
</story>
```

如果開頭是：

```html
<content>
```

那結尾就必須是：

```html
</content>
```

注意：為了讓 `\1` 記住標籤名稱，正文會從 `$1` 改成 `$2`。

```regex
<(story|content)>\s*([\s\S]*?)\s*</\1>
```

其中：

```plain text
$1 = story 或 content
$2 = 中間正文內容
```

所以 Replace 要寫：

```html
<div class="story-card">$2</div>
```

這個例子也讓你看到「捕捉分組」和「不捕捉分組」的差異：

```regex
(?:story|content)
```

只是判斷，不產生 `$1`。

```regex
(story|content)
```

會記住內容，產生 `$1`，可以給後面的 `\1` 使用。

* * *

# 範例三：讓 `/` 可有可無，同時找開始與結束標籤

這個範例用來理解 `?`。

假設你想找出所有 thinking 標籤，不管是開始還是結束。

原文：

```html
<thinking>
佐助現在壓著情緒。
</thinking>

<story>
他只是冷淡地看了她一眼。
</story>
```

你想同時找到：

```html
<thinking>
```

和：

```html
</thinking>
```

* * *

## 寫法

```regex
<\/?thinking>
```

它可以匹配：

```html
<thinking>
```

也可以匹配：

```html
</thinking>
```

* * *

## 拆解

```regex
<
```

找 `<`。

```regex
\/?
```

找 `/`，但 `/` 可以有，也可以沒有。

```regex
thinking>
```

找 `thinking>`。

所以這條等於：

```plain text
<thinking>
或
</thinking>
```

* * *

## 實際用途

這種寫法通常不是拿來抓完整內容，而是拿來「清掉標籤本身」。

例如你想保留 thinking 文字，但不要顯示 `<thinking>` 和 `</thinking>` 標籤，可以這樣：

Find：

```regex
<\/?thinking>
```

Replace 留空。

原文：

```html
<thinking>
佐助現在壓著情緒。
</thinking>
```

會變成：

```plain text
佐助現在壓著情緒。
```

但是要注意：如果你想整段 thinking 都刪掉，不能用這條。

因為這條只會刪掉標籤，不會刪掉中間內容。

如果要整段刪掉，應該用第六課的寫法：

```regex
<thinking>[\s\S]*?</thinking>\s*
```

這是兩種不同用途：

| 需求 | 寫法 |
| --- | --- |
| 只刪掉 `<thinking>` 和 `</thinking>` 標籤 | `<\/?thinking>` |
| 刪掉整段 thinking 內容 | `<thinking>[\s\S]*?</thinking>\s*` |

* * *

# 第七課常見錯誤

## 錯誤一：沒有用括號限制 `|` 的範圍

你可能會寫：

```regex
<story|content>
```

你以為它是：

```plain text
<story>
或
<content>
```

但它其實比較像：

```plain text
<story
或
content>
```

正確寫法應該是：

```regex
<(?:story|content)>
```

也就是把 `story|content` 包起來。

* * *

## 錯誤二：用了普通括號，導致 `$1` 位置跑掉

例如你原本寫：

```regex
<story>\s*([\s\S]*?)\s*</story>
```

這裡：

```plain text
$1 = 正文內容
```

後來你改成：

```regex
<(story|content)>\s*([\s\S]*?)\s*</(story|content)>
```

這時候：

```plain text
$1 = story 或 content
$2 = 正文內容
$3 = story 或 content
```

如果 Replace 還寫：

```html
<div class="story-card">$1</div>
```

結果就會變成：

```html
<div class="story-card">story</div>
```

而不是正文。

所以如果你只是要讓標籤名稱有多種選項，通常建議用不捕捉分組：

```regex
<(?:story|content)>\s*([\s\S]*?)\s*</(?:story|content)>
```

這樣：

```plain text
$1 = 正文內容
```

比較不容易搞錯。

* * *

## 錯誤三：以為 `?` 永遠是非貪婪

`?` 的意思要看它放在哪裡。

如果它放在一個字元後面：

```regex
君?
```

意思是：

```plain text
「君」可有可無
```

如果它放在 `*` 後面：

```regex
*?
```

意思是：

```plain text
不要貪心
```

所以：

```regex
.*?
```

不是「點星號可有可無」，而是「任意內容，非貪婪」。

這點很容易混淆，但你可以先這樣記：

| 寫法 | 意思 |
| --- | --- |
| `A?` | A 可有可無 |
| `A*?` | A 出現 0 次以上，但不要貪心 |
| `A+?` | A 出現 1 次以上，但不要貪心 |

* * *

# 第七課的酒館實用模板

## 模板一：多種中括號標籤

```regex
\[(?:標籤A|標籤B|標籤C)\]\s*([\s\S]*?)(?=<停止標籤>)
```

例子：

```regex
\[(?:metacognition|love_qkll)\]\s*([\s\S]*?)(?=<content>)
```

用途：抓 `[metacognition]` 或 `[love_qkll]` 後面的內容，直到 `<content>` 前停下。

* * *

## 模板二：多種 HTML 標籤轉同一種卡片

```regex
<(?:story|content)>\s*([\s\S]*?)\s*</(?:story|content)>
```

Replace：

```html
<div class="story-card">$1</div>
```

用途：不管 AI 用 `<story>` 還是 `<content>`，都轉成同一種正文卡片。

* * *

## 模板三：開始與結束標籤都找

```regex
<\/?thinking>
```

用途：只移除 `<thinking>` 和 `</thinking>` 標籤本身，不移除中間內容。

* * *

# 第七課總結

第七課你需要記住三個符號：

```regex
|
```

代表「或」。

```regex
(...)
```

代表「分組，並且會記住成 $1、$2」。

```regex
(?:...)
```

代表「分組，但不記住」。

再加上一個可選符號：

```regex
?
```

代表「前面的東西可有可無」。

在酒館 Regex 裡，最常用、也最安全的習慣是：

```regex
(?:A|B)
```

因為它可以讓你支援多種格式，又不會打亂 `$1` 的位置。

所以你可以先把這條背起來：

```regex
<(?:story|content)>\s*([\s\S]*?)\s*</(?:story|content)>
```

它的意思就是：

**找 `<story>...</story>` 或 `<content>...</content>`，並把中間正文內容存成 `$1`。**

* * *

# 第 7 課練習：分組、或、可選內容

這一課練習 `|`、`()`、`(?:...)`、`?`。

* * *

## 題目 1：同時匹配兩種中括號標籤

原文可能是：

```plain text
[metacognition]
佐助正在分析局勢。
```

也可能是：

```plain text
[love_qkll]
他其實很在意千渟。
```

目標：同一條 Regex 可以找出 `[metacognition]` 或 `[love_qkll]`。

請寫 Find。

* * *

## 題目 2：同時處理 `<story>` 和 `<content>`

原文可能是：

```html
<story>
佐助站在窗邊。
</story>
```

也可能是：

```html
<content>
佐助站在窗邊。
</content>
```

目標：兩種標籤都抓中間內容，並讓正文內容成為 `$1`。

請寫 Find。

* * *

## 題目 3：只刪掉 `<thinking>` 和 `</thinking>` 標籤本身

原文：

```html
<thinking>
佐助其實想留下。
</thinking>
```

目標結果：

```plain text
佐助其實想留下。
```

也就是只刪標籤，不刪中間內容。

請寫 Find 和 Replace。

* * *

## 題目 4：判斷 `$1` 是什麼

原文：

```html
<story>
佐助沒有回頭。
</story>
```

Find：

```regex
<(story|content)>\s*([\s\S]*?)\s*</(story|content)>
```

請問：

```plain text
$1 = ?
$2 = ?
$3 = ?
```

* * *

## 題目 5：修正錯誤的 `|` 寫法

錯誤寫法：

```regex
<story|content>
```

目標：正確匹配 `<story>` 或 `<content>`。

請寫正確 Find。

* * *

## 第 7 課參考答案

題目 1：

```regex
\[(?:metacognition|love_qkll)\]
```

如果還要抓後面的內容，可以寫：

```regex
\[(?:metacognition|love_qkll)\]\s*([\s\S]+)
```

注意結尾不要寫 `([\s\S]*?)`：非貪婪放在整條規則的最後、後面又沒有任何停止條件時，它會選擇抓 0 個字，`$1` 會是空的。想在某個標籤前停下，要用第九課的停止線寫法，例如加上 `(?=<content>)`。

* * *

題目 2：

```regex
<(?:story|content)>\s*([\s\S]*?)\s*</(?:story|content)>
```

這條會讓：

```plain text
$1 = 中間正文內容
```

補充：這條不檢查開始標籤和結束標籤是否同名。更嚴謹可寫：

```regex
<(story|content)>\s*([\s\S]*?)\s*</\1>
```

但這時候：

```plain text
$1 = story 或 content
$2 = 中間正文內容
```

Replace 要用 `$2`。

* * *

題目 3：

```regex
Find:
<\/?thinking>

Replace:
```

`\/?` 代表 `/` 可有可無，所以可以匹配 `<thinking>` 和 `</thinking>`。

* * *

題目 4：

```plain text
$1 = story
$2 = 佐助沒有回頭。
$3 = story
```

因為三組普通括號都會產生捕捉結果。

如果不想讓標籤名稱佔用 `$1`，可以改用：

```regex
<(?:story|content)>\s*([\s\S]*?)\s*</(?:story|content)>
```

* * *

題目 5：

```regex
<(?:story|content)>
```

錯誤寫法：

```regex
<story|content>
```

會被理解成 `<story` 或 `content>`，不是你想要的完整標籤。

