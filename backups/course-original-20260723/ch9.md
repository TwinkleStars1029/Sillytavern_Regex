# 第九課：Lookahead（附 Lookbehind）

## 讓 Regex「看到某個位置就停」，但不要把它吃掉

第九課會比第六、七、八課稍微抽象一點，但它在酒館裡非常實用。你可以先不用急著完全背語法，只要先理解它的用途：

**Lookahead / Lookbehind 是零寬斷言：讓 Regex 判斷前後有沒有某個東西，但不把那個東西一起吃掉。**

用比較簡單的說法：

> Regex 平常是「看到什麼，就吃掉什麼」。  
> Lookahead / Lookbehind 則是「我只看一眼，確認有沒有，但我不吃它」。

這在酒館裡最常用於一件事：

**設定「必須出現的邊界條件」。**

例如你想抓 `[metacognition]` 後面的內容，但只抓到 `<content>` 前面，不要把 `<content>` 本身抓走。這時候就很適合用 Lookahead。

* * *

# 一、先理解「吃掉」是什麼意思

假設原文是：

```plain text
[metacognition]
佐助現在壓著情緒。

<content>
佐助別開視線：「隨便妳。」
```

你想抓出：

```plain text
佐助現在壓著情緒。
```

但不要抓到：

```html
<content>
```

如果你寫：

```regex
\[metacognition\]\s*([\s\S]*?)<content>
```

它可以成功找到內容，但是 `<content>` 也被整條 Regex 吃掉了。

拆開來看：

```regex
\[metacognition\]
```

找到 `[metacognition]`（中括號是特殊符號，要跳脫成 `\[`、`\]`）。

```regex
\s*
```

吃掉後面的空白與換行。

```regex
([\s\S]*?)
```

抓中間內容，存成 `$1`。

```regex
<content>
```

找到 `<content>`，但是它也會被這條 Regex 包含進整體匹配裡。

如果 Replace 留空，可能會連 `<content>` 一起刪掉。  
如果後面還有另一條 Regex 想處理 `<content>`，也可能因為 `<content>` 已經被前一條吃掉而失效。

所以我們需要一種寫法：

```plain text
看到 <content> 就停，
但不要把 <content> 抓進來。
```

這就是 Lookahead。嚴格來說，Lookahead 本身不會讓 Regex 自動停止；是前面的 `*?` 以非貪婪方式擴張，再用 Lookahead 確認「現在正好停在 `<content>` 前」。

* * *

# 二、Lookahead 是什麼：`(?=...)`

Lookahead 的基本寫法是：

```regex
(?=目標)
```

意思是：

```plain text
確認後面是「目標」，但不要吃掉它。
```

例如：

```regex
(?=<content>)
```

意思是：

```plain text
確認目前位置後面是 <content>，但不要把 <content> 抓進來。
```

所以剛才的例子可以改成：

```regex
\[metacognition\]\s*([\s\S]*?)(?=<content>)
```

這條意思是：

```plain text
找到 [metacognition]
吃掉後面的空白
抓中間內容
抓到 <content> 前停下
但不要吃掉 <content>
```

原文：

```plain text
[metacognition]
佐助現在壓著情緒。

<content>
佐助別開視線：「隨便妳。」
```

抓到的 `$1` 是：

```plain text
佐助現在壓著情緒。
```

而 `<content>` 還留在原文裡，可以繼續被其他 Regex 處理。

* * *

# 三、Lookahead 的國中生比喻

你可以把 Regex 想成一支螢光筆。

普通寫法：

```regex
([\s\S]*?)<content>
```

像是你用螢光筆一路畫，畫到 `<content>` 的時候，連 `<content>` 也一起畫進去了。

Lookahead 寫法：

```regex
([\s\S]*?)(?=<content>)
```

像是你用螢光筆一路畫，看到 `<content>` 出現在前方，就在它前面停筆。

也就是：

```plain text
普通寫法：停在 <content> 後面，並且吃掉 <content>
Lookahead：停在 <content> 前面，不吃掉 <content>
```

這就是最重要的差別。

* * *

# 四、正向 Lookahead：`(?=...)`

正向 Lookahead 的意思是：

```plain text
後面必須是某個東西。
```

格式：

```regex
(?=A)
```

意思是：

```plain text
我現在這個位置的後面，要看得到 A。
```

例如：

```regex
佐助(?=看著她)
```

可以匹配：

```plain text
佐助看著她。
```

但它只會匹配「佐助」，不會匹配「看著她」。

因為 `(?=看著她)` 只是檢查「佐助」後面是不是「看著她」，但不會吃掉「看著她」。

如果原文是：

```plain text
佐助轉身離開。
```

就不匹配，因為「佐助」後面不是「看著她」。

* * *

# 五、負向 Lookahead：`(?!...)`

負向 Lookahead 的意思是：

```plain text
後面不能是某個東西。
```

格式：

```regex
(?!A)
```

意思是：

```plain text
我現在這個位置的後面，不可以是 A。
```

例如：

```regex
佐助(?!君)
```

可以匹配：

```plain text
佐助看著她。
```

但不匹配：

```plain text
佐助君看著她。
```

因為第二句裡，「佐助」後面接著「君」，而 `(?!君)` 的意思就是「後面不能是君」。

在酒館裡，負向 Lookahead 常用於「不要跨過某些結束標籤」。

例如：

```regex
(?:(?!</thinking>|<content>)[\s\S])+
```

這看起來很可怕，但意思其實是：

```plain text
每抓一個字之前，都先確認：
接下來不是 </thinking>
也不是 <content>
如果不是，就抓一個字。
如果是，就停。
```

這種寫法常用於避免內容跨到不該跨的區塊。

* * *

# 六、Lookbehind 是什麼：`(?<=...)` 和 `(?<!...)`

Lookbehind 是往後看，不是看後面，而是看前面。

正向 Lookbehind：

```regex
(?<=A)
```

意思是：

```plain text
前面必須是 A。
```

負向 Lookbehind：

```regex
(?<!A)
```

意思是：

```plain text
前面不能是 A。
```

例如：

```regex
(?<=角色：)佐助
```

可以匹配：

```plain text
角色：佐助
```

但只會匹配「佐助」，不會匹配「角色：」。

如果原文是：

```plain text
姓名：佐助
```

就不匹配，因為「佐助」前面不是「角色：」。

不過在酒館實務上，你可以先把重點放在 Lookahead。  
因為酒館渲染最常見的需求是「抓到某個標籤前停下」，這通常用 Lookahead 就夠了。

* * *

# 七、範例一：抓 `[metacognition]` 到 `<content>` 前

這是你很可能會實際用到的酒館例子。

## 原文

```plain text
[metacognition]
佐助現在其實很在意千渟，但他不想承認。
他選擇用冷淡語氣掩飾。

<content>
佐助別開視線：「隨便妳。」
```

你想抓出 `[metacognition]` 後面的思考內容，但不能吃掉 `<content>`。

* * *

## 不建議寫法

```regex
\[metacognition\]\s*([\s\S]*?)<content>
```

這條會讓 `$1` 抓到：

```plain text
佐助現在其實很在意千渟，但他不想承認。
他選擇用冷淡語氣掩飾。
```

看起來好像成功了，但整體匹配範圍包含 `<content>`。

也就是 `<content>` 會被這條 Regex 吃掉。

如果 Replace 是：

```html
<div class="thinking-card">$1</div>
```

替換後可能變成：

```html
<div class="thinking-card">
佐助現在其實很在意千渟，但他不想承認。
他選擇用冷淡語氣掩飾。
</div>

佐助別開視線：「隨便妳。」
```

你會發現 `<content>` 不見了。  
如果你後面原本還想用另一條 Regex 把 `<content>` 轉成正文卡片，那就會失敗。

* * *

## 建議寫法

```regex
\[metacognition\]\s*([\s\S]*?)(?=<content>)
```

Replace：

```html
<div class="thinking-card">$1</div>
```

這樣 `<content>` 仍然留在原文中。

替換後概念會是：

```html
<div class="thinking-card">
佐助現在其實很在意千渟，但他不想承認。
他選擇用冷淡語氣掩飾。
</div>

<content>
佐助別開視線：「隨便妳。」
```

接下來你仍然可以用另一條 Regex 處理：

```regex
<content>\s*([\s\S]*)
```

或是：

```regex
<content>\s*([\s\S]*?)$
```

把正文轉成你要的樣式。

* * *

# 八、範例二：同時抓 `[metacognition]` 或 `[love_qkll]`，遇到 `<content>` 停

這個例子會把第七課和第九課合起來。

## 原文 A

```plain text
[metacognition]
佐助判斷千渟現在不是在開玩笑，而是在試探他的反應。

<content>
佐助沉默了一下。
```

## 原文 B

```plain text
[love_qkll]
他其實很想靠近她，但還是把情緒壓回去。

<content>
他只是低聲說：「別靠太近。」
```

你希望兩種開頭都能抓，並且都停在 `<content>` 前。

* * *

## 寫法

```regex
\[(?:metacognition|love_qkll)\]\s*([\s\S]*?)(?=<content>)
```

拆解如下：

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

吃掉標籤後面的空白與換行。

```regex
([\s\S]*?)
```

抓中間內容，存成 `$1`。

```regex
(?=<content>)
```

看到 `<content>` 就停，但不吃掉 `<content>`。

* * *

## Replace

如果你想顯示成可折疊的思考區，可以先簡單寫：

```html
<details class="thinking-box">
  <summary>角色內部狀態</summary>
  <div>$1</div>
</details>
```

如果你不想讓玩家看到，Replace 可以留空。

這條的價值是：它可以刪除或包裝思考段，同時保留 `<content>` 給正文規則繼續處理。

* * *

# 九、範例三：避免抓到 `</thinking>` 或 `<content>`

這個範例比較進階，但很接近酒館實務。

假設 AI 有時候輸出：

```html
<thinking>
[metacognition]
佐助其實很想留下。
</thinking>

<content>
他最後還是停下腳步。
</content>
```

但有時候 AI 會漏掉 `</thinking>`，變成：

```html
<thinking>
[metacognition]
佐助其實很想留下。

<content>
他最後還是停下腳步。
</content>
```

你希望抓 `[metacognition]` 後面的內容時，只要遇到：

```html
</thinking>
```

或：

```html
<content>
```

其中任一個，就停下。

* * *

## 較進階寫法

```regex
\[(?:metacognition|love_qkll)\]\s*((?:(?!</thinking>|<content>)[\s\S])*)
```

這條看起來很複雜，但可以慢慢拆。

* * *

## 第一段

```regex
\[(?:metacognition|love_qkll)\]\s*
```

這部分你已經懂了。

它就是找：

```plain text
[metacognition]
```

或：

```plain text
[love_qkll]
```

後面可以接空白或換行。

* * *

## 第二段

```regex
((?:(?!</thinking>|<content>)[\s\S])+)
```

這段才是重點。

先看最裡面：

```regex
(?!</thinking>|<content>)
```

意思是：

```plain text
接下來不能是 </thinking>
也不能是 <content>
```

再看：

```regex
[\s\S]
```

意思是：

```plain text
抓任意一個字元，包含換行。
```

合起來：

```regex
(?!</thinking>|<content>)[\s\S]
```

意思就是：

```plain text
在抓下一個字之前，先檢查：
如果接下來不是 </thinking> 或 <content>，
那就抓一個字。
```

外面再加：

```regex
+
```

代表重複一次以上。

所以整段：

```regex
(?:(?!</thinking>|<content>)[\s\S])+
```

意思就是：

```plain text
一直抓字，
但每次抓之前都檢查：
不能碰到 </thinking> 或 <content>。
碰到就停。
```

* * *

## 這條 Regex 的效果

原文：

```html
<thinking>
[metacognition]
佐助其實很想留下。
</thinking>

<content>
他最後還是停下腳步。
</content>
```

`$1` 會抓到：

```plain text
佐助其實很想留下。
```

不會抓到 `</thinking>`。

另一種原文：

```html
<thinking>
[metacognition]
佐助其實很想留下。

<content>
他最後還是停下腳步。
</content>
```

`$1` 也會抓到：

```plain text
佐助其實很想留下。
```

不會抓到 `<content>`。

這種寫法的好處是，它比單純的：

```regex
([\s\S]*?)(?=<content>)
```

更有防呆能力，因為它可以設定多個停止點。

* * *

# 十、範例四：只匹配「後面接冒號」的角色名

這個例子比較生活化，可以幫你理解 Lookahead 不是只能用在標籤。

## 原文

```plain text
佐助：妳到底想說什麼？
佐助站在窗邊，沒有回頭。
千渟：我只是想知道你的答案。
```

你只想匹配「作為說話者名稱的佐助」，也就是後面接著 `：` 的佐助。

* * *

## 寫法

```regex
佐助(?=：)
```

它會匹配第一句的「佐助」：

```plain text
佐助：妳到底想說什麼？
```

但不匹配第二句的「佐助」：

```plain text
佐助站在窗邊，沒有回頭。
```

因為第二句的「佐助」後面不是 `：`。

* * *

## 如果要把說話者名稱包起來

Find：

```regex
佐助(?=：)
```

Replace：

```html
<span class="speaker-sasuke">佐助</span>
```

結果：

```html
<span class="speaker-sasuke">佐助</span>：妳到底想說什麼？
佐助站在窗邊，沒有回頭。
千渟：我只是想知道你的答案。
```

注意，冒號還在。  
因為 `(?=：)` 只是看見冒號，沒有吃掉冒號。

* * *

# 十一、範例五：只匹配「前面是角色：」後面的名字

這個例子用 Lookbehind。

## 原文

```plain text
角色：佐助
地點：教室
狀態：沉默
```

你只想抓「角色：」後面的名字，不想抓到「角色：」本身。

* * *

## 寫法

```regex
(?<=角色：)佐助
```

這條意思是：

```plain text
只匹配前面剛好是「角色：」的佐助。
```

它會匹配：

```plain text
角色：佐助
```

裡面的「佐助」。

但不匹配：

```plain text
佐助站在教室裡。
```

因為這個「佐助」前面不是「角色：」。

* * *

## 注意事項

Lookbehind 在不同 Regex 引擎裡支援度不完全一致。  
所以酒館實務上，如果 Lookbehind 不穩，可以改用捕捉分組。

例如不用：

```regex
(?<=角色：)([^\n]+)
```

可以改成：

```regex
角色：([^\n]+)
```

然後用 `$1` 取出名字。

這種寫法比較保守，也比較容易理解。

* * *

# 十二、第九課常見錯誤

## 錯誤一：忘記 Lookahead 不會吃掉內容

例如：

```regex
佐助(?=：)
```

它只會匹配「佐助」，不會匹配冒號。

如果 Replace 寫：

```html
<b>{{match}}</b>
```

結果是：

```html
<b>佐助</b>：妳到底想說什麼？
```

不是：

```html
<b>佐助：</b>妳到底想說什麼？
```

如果你想連冒號一起替換，就不要用 Lookahead，直接寫：

```regex
佐助：
```

* * *

## 錯誤二：把 Lookahead 當成捕捉內容

例如：

```regex
佐助(?=：)
```

這裡的 `(?=：)` 不會變成 `$1`。

如果你 Replace 寫：

```html
$1
```

可能會拿不到東西。

Lookahead 只是條件，不是捕捉分組。

如果你真的要捕捉冒號，應該寫：

```regex
佐助(：)
```

這樣 `$1` 才是：

```plain text
：
```

* * *

## 錯誤三：停止點太少，導致內容仍然抓過頭

例如：

```regex
\[metacognition\]\s*([\s\S]*?)(?=<content>)
```

這條只會遇到 `<content>` 才停。

如果 AI 輸出中沒有 `<content>`，它可能就找不到，或者抓不到你想要的結果。

如果你的格式有多種可能結束點，可以寫：

```regex
\[metacognition\]\s*([\s\S]*?)(?=</thinking>|<content>|$)
```

這裡：

```regex
(?=</thinking>|<content>|$)
```

意思是：

```plain text
遇到 </thinking> 停，
或遇到 <content> 停，
或遇到文字結尾也停。
```

`$` 代表文字結尾。

這在酒館裡很實用，因為 AI 有時候會漏掉某個標籤。

* * *

# 十三、第九課酒館實用模板

## 模板一：抓到某標籤前停，但不吃掉該標籤

```regex
<開始標籤>\s*([\s\S]*?)(?=<停止標籤>)
```

例子：

```regex
\[metacognition\]\s*([\s\S]*?)(?=<content>)
```

意思是：

```plain text
抓 [metacognition] 後面的內容，
直到 <content> 前停下，
但不吃掉 <content>。
```

* * *

## 模板二：多個停止點

```regex
<開始標籤>\s*([\s\S]*?)(?=<停止A>|<停止B>|$)
```

例子：

```regex
\[metacognition\]\s*([\s\S]*?)(?=</thinking>|<content>|$)
```

意思是：

```plain text
抓 [metacognition] 後面的內容，
遇到 </thinking>、<content> 或全文結尾就停。
```

* * *

## 模板三：防止跨過停止標籤

```regex
((?:(?!停止A|停止B)[\s\S])+)
```

例子：

```regex
\[(?:metacognition|love_qkll)\]\s*((?:(?!</thinking>|<content>)[\s\S])*)
```

意思是：

```plain text
抓 [metacognition] 或 [love_qkll] 後面的內容，
但每抓一個字之前都檢查：
不能遇到 </thinking> 或 <content>。
```

這條比較難，而且每個字都要重複檢查停止條件；初學時請先優先使用前一個「非貪婪 + 多個 Lookahead 停止點」模板。只有在確實需要防止跨越多種標籤時，再把它當作進階選項。這裡使用 `*`，所以空內容也能正確匹配。

* * *

# 十四、Lookahead 和第六課的非貪婪有什麼差別？

第六課的非貪婪：

```regex
[\s\S]*?
```

意思是：

```plain text
不要貪心，能少抓就少抓。
```

但它需要後面有一個明確的東西讓它知道在哪裡停。

例如：

```regex
<story>\s*([\s\S]*?)\s*</story>
```

這裡的停止點是：

```html
</story>
```

第九課的 Lookahead：

```regex
(?=<content>)
```

意思是：

```plain text
用 <content> 當停止點，
但不要把 <content> 吃掉。
```

所以兩者通常會一起用：

```regex
([\s\S]*?)(?=<content>)
```

意思是：

```plain text
用非貪婪方式抓內容，
抓到 <content> 前停下，
但保留 <content>。
```

* * *

# 十五、第九課總結

第九課你先記住四個符號就好。

| 寫法 | 名稱 | 意思 |
| --- | --- | --- |
| `(?=A)` | 正向 Lookahead | 後面必須是 A，但不吃掉 A |
| `(?!A)` | 負向 Lookahead | 後面不能是 A |
| `(?<=A)` | 正向 Lookbehind | 前面必須是 A，但不吃掉 A |
| `(?<!A)` | 負向 Lookbehind | 前面不能是 A |

酒館最常用的是：

```regex
(?=<content>)
```

也就是：

```plain text
看到 <content> 就停，但不要吃掉它。
```

你可以先把這條模板背起來：

```regex
\[(?:metacognition|love_qkll)\]\s*([\s\S]*?)(?=<content>)
```

它的意思是：

```plain text
找 [metacognition] 或 [love_qkll]，
抓後面的多行內容，
直到 <content> 前停下，
但不要吃掉 <content>。
```

如果你想要更防呆，可以用：

```regex
\[(?:metacognition|love_qkll)\]\s*([\s\S]*?)(?=</thinking>|<content>|$)
```

這條的意思是：

```plain text
遇到 </thinking>、<content> 或全文結尾就停。
```

第九課真正要掌握的觀念不是背所有 Lookaround，而是理解這句話：

**Lookahead 是 Regex 的「停止線」，它可以讓你停在某個標籤前面，卻不破壞那個標籤。**
* * *

# 第 9 課練習：Lookahead / Lookbehind

這一課練習「看到某個停止點就停，但不要吃掉它」。

* * *

## 題目 1：抓 `[metacognition]` 到 `<content>` 前

原文：

```plain text
[metacognition]
佐助現在其實很在意她。

<content>
佐助別開視線：「隨便妳。」
```

目標：抓出 `[metacognition]` 後面的內容，存成 `$1`，但不要吃掉 `<content>`。

請寫 Find。

* * *

## 題目 2：同時支援 `[metacognition]` 和 `[love_qkll]`

原文可能是：

```plain text
[metacognition]
佐助正在分析千渟的反應。

<content>
正文
```

也可能是：

```plain text
[love_qkll]
他其實想靠近她。

<content>
正文
```

目標：同一條 Regex 支援兩種標籤，抓內容為 `$1`，遇到 `<content>` 前停下。

請寫 Find。

* * *

## 題目 3：多個停止點

原文可能是：

```html
[metacognition]
佐助其實很想留下。
</thinking>

<content>
正文
```

也可能是：

```html
[metacognition]
佐助其實很想留下。

<content>
正文
```

目標：遇到 `</thinking>`、`<content>` 或全文結尾 `$` 都可以停。

請寫 Find。

* * *

## 題目 4：只匹配後面接冒號的角色名

原文：

```plain text
佐助：妳到底想說什麼？
佐助站在窗邊，沒有回頭。
千渟：我只是想知道答案。
```

目標：只匹配第一行作為說話者的「佐助」，不要匹配第二行敘事裡的「佐助」。

請寫 Find。

* * *

## 題目 5：判斷哪一條會吃掉 `<content>`

原文：

```plain text
[metacognition]
角色思考內容

<content>
正文內容
```

A：

```regex
\[metacognition\]\s*([\s\S]*?)<content>
```

B：

```regex
\[metacognition\]\s*([\s\S]*?)(?=<content>)
```

哪一條會吃掉 `<content>`？哪一條只停在 `<content>` 前面？

* * *

## 第 9 課參考答案

題目 1：

```regex
\[metacognition\]\s*([\s\S]*?)(?=<content>)
```

`(?=<content>)` 是 Lookahead，代表看到 `<content>` 就停，但不吃掉它。

* * *

題目 2：

```regex
\[(?:metacognition|love_qkll)\]\s*([\s\S]*?)(?=<content>)
```

這裡結合了第 7 課的 `(?:A|B)` 和第 9 課的 Lookahead。

* * *

題目 3：

```regex
\[metacognition\]\s*([\s\S]*?)(?=</thinking>|<content>|$)
```

如果也要支援 `[love_qkll]`：

```regex
\[(?:metacognition|love_qkll)\]\s*([\s\S]*?)(?=</thinking>|<content>|$)
```

* * *

題目 4：

```regex
佐助(?=：)
```

`(?=：)` 代表後面必須是冒號，但不吃掉冒號。

* * *

題目 5：

A 會吃掉 `<content>`：

```regex
\[metacognition\]\s*([\s\S]*?)<content>
```

因為 `<content>` 是整條匹配的一部分。

B 不會吃掉 `<content>`：

```regex
\[metacognition\]\s*([\s\S]*?)(?=<content>)
```

因為 `(?=<content>)` 只是檢查，不會把 `<content>` 包進匹配結果。
