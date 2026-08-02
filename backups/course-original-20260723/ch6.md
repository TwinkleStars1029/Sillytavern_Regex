# 第六課：貪婪與非貪婪

## 為什麼 Regex 會「抓太多」？

第六課的核心只有一句話：

**Regex 預設很貪心，它會盡可能抓到最多內容。**

這件事在酒館裡非常重要，因為酒館常常會讓 AI 輸出很多段標籤，例如：

```html
<story>第一段劇情</story>
<story>第二段劇情</story>
```

你原本可能只是想抓第一段 `<story>`，結果 Regex 一不小心會從第一個 `<story>` 抓到最後一個 `</story>`，導致兩段內容全部被包在一起。

這就是「貪婪」造成的問題。

* * *

# 一、先理解什麼叫「貪婪」

先看這個例子。

原文：

```html
<story>佐助看著她。</story>
<story>千渟沒有說話。</story>
```

你寫的 Find 是：

```regex
<story>[\s\S]*</story>
```

這裡的：

```regex
[\s\S]*
```

可以先理解成：

> 抓任何東西，而且能抓多少就抓多少。

所以它會這樣看：

```html
<story>佐助看著她。</story>
<story>千渟沒有說話。</story>
```

它不是抓第一段：

```html
<story>佐助看著她。</story>
```

而是會抓到最後一個 `</story>`：

```html
<story>佐助看著她。</story>
<story>千渟沒有說話。</story>
```

因為 `*` 的本性是「我可以繼續抓，那我就繼續抓」。

這就是貪婪。

* * *

# 二、什麼叫「非貪婪」

如果你不想讓它抓太多，就要把：

```regex
*
```

改成：

```regex
*?
```

也就是：

```regex
[\s\S]*?
```

這個 `?` 放在 `*` 後面時，意思不是「可有可無」，而是：

> 不要貪心，抓到第一個符合條件的地方就停。

所以改成：

```regex
<story>[\s\S]*?</story>
```

它就會從第一個 `<story>` 開始，抓到第一個 `</story>` 就停。

原文：

```html
<story>佐助看著她。</story>
<story>千渟沒有說話。</story>
```

會先抓到：

```html
<story>佐助看著她。</story>
```

不會一路抓到第二段。

* * *

# 三、用國中生能理解的比喻

你可以把 Regex 想成一個人在吃東西。

貪婪寫法：

```regex
.*
```

像是看到桌上有很多糖果，就一直吃，吃到最後一顆才停。

非貪婪寫法：

```regex
.*?
```

像是看到第一顆符合條件的糖果，就停下來。

所以差別是：

| 寫法 | 個性 | 行為 |
| --- | --- | --- |
| `*` | 貪婪 | 盡可能抓最多 |
| `*?` | 非貪婪 | 抓到第一個符合就停 |
| `+` | 貪婪 | 至少抓一個，然後盡可能抓最多 |
| `+?` | 非貪婪 | 至少抓一個，抓到可以停就停 |

酒館處理標籤時，最常用的是：

```regex
[\s\S]*?
```

也就是「跨行抓內容，但不要貪心」。

* * *

# 範例一：抓 `<story>` 劇情段落

## 原文

```html
<story>佐助看著她。</story>
<story>千渟沒有說話。</story>
```

## 錯誤寫法：貪婪

```regex
<story>[\s\S]*</story>
```

這會抓到：

```html
<story>佐助看著她。</story>
<story>千渟沒有說話。</story>
```

因為它從第一個 `<story>` 開始，一直抓到最後一個 `</story>`。

如果 Replace 是：

```html
<div class="story-card">{{match}}</div>
```

結果就會變成兩段故事被包在同一張卡裡。

這通常不是你想要的。

## 正確寫法：非貪婪

```regex
<story>[\s\S]*?</story>
```

這會先抓到：

```html
<story>佐助看著她。</story>
```

如果有全域匹配，它再繼續抓第二段：

```html
<story>千渟沒有說話。</story>
```

這樣每一段 `<story>` 都可以分開處理。

## 更常用的酒館寫法

通常我們不只想抓整個 `<story>`，而是想保留中間內容。所以會寫成：

```regex
<story>\s*([\s\S]*?)\s*</story>
```

Replace：

```html
<div class="story-card">$1</div>
```

這樣：

```html
<story>佐助看著她。</story>
```

會變成：

```html
<div class="story-card">佐助看著她。</div>
```

這裡的 `$1` 就是：

```plain text
佐助看著她。
```

* * *

# 範例二：抓 `<thinking>` 並隱藏

酒館裡很常見一種需求：AI 輸出思考段，但玩家畫面不要顯示。

## 原文

```html
<thinking>
佐助現在其實很在意千渟，但他不想承認。
</thinking>

<story>
佐助別開視線：「隨便妳。」
</story>

<thinking>
千渟察覺到他的逃避。
</thinking>

<story>
千渟輕輕笑了。
</story>
```

你想把兩段 `<thinking>` 都隱藏。

## 錯誤寫法：貪婪

```regex
<thinking>[\s\S]*</thinking>
```

它會從第一個 `<thinking>` 抓到最後一個 `</thinking>`。

也就是整段會變成：

```html
<thinking>
佐助現在其實很在意千渟，但他不想承認。
</thinking>

<story>
佐助別開視線：「隨便妳。」
</story>

<thinking>
千渟察覺到他的逃避。
</thinking>
```

注意，它中間連 `<story>` 也一起吃掉了。

如果 Replace 留空，就會把第一段 thinking、第一段 story、第二段 thinking 全部刪掉。

最後可能只剩：

```html
<story>
千渟輕輕笑了。
</story>
```

這就是很常見的災難。

## 正確寫法：非貪婪

```regex
<thinking>[\s\S]*?</thinking>\s*
```

它會分別抓：

```html
<thinking>
佐助現在其實很在意千渟，但他不想承認。
</thinking>
```

以及：

```html
<thinking>
千渟察覺到他的逃避。
</thinking>
```

不會吃到中間的 `<story>`。

Replace 留空後，就會剩下：

```html
<story>
佐助別開視線：「隨便妳。」
</story>

<story>
千渟輕輕笑了。
</story>
```

所以，只要你要刪除某種標籤區塊，幾乎都應該優先用：

```regex
[\s\S]*?
```

而不是：

```regex
[\s\S]*
```

* * *

# 範例三：抓 `<UpdateVariable>` 狀態更新

你之前很常處理這種變數更新區塊。這種格式也很容易被貪婪寫法害到。

## 原文

```html
<UpdateVariable>
<Analysis>
- 歧墨克制值增加
</Analysis>
<JSONPatch>
[
  { "op": "delta", "path": "/歧墨/克制值", "value": 1 }
]
</JSONPatch>
</UpdateVariable>

<story>
歧墨只是垂下眼，沒有讓任何人看出他的情緒。
</story>

<UpdateVariable>
<Analysis>
- 外界恐慌度增加
</Analysis>
<JSONPatch>
[
  { "op": "delta", "path": "/歧墨/外界恐慌度", "value": 5 }
]
</JSONPatch>
</UpdateVariable>
```

你想把每一段 `<UpdateVariable>` 包成一張狀態卡。

## 錯誤寫法：貪婪

```regex
<UpdateVariable>[\s\S]*</UpdateVariable>
```

它會從第一個 `<UpdateVariable>` 一直抓到最後一個 `</UpdateVariable>`。

中間的 `<story>` 也會被包含進去。

也就是它會抓成這樣：

```html
<UpdateVariable>
...
</UpdateVariable>

<story>
歧墨只是垂下眼，沒有讓任何人看出他的情緒。
</story>

<UpdateVariable>
...
</UpdateVariable>
```

如果你 Replace 成：

```html
<div class="update-card">{{match}}</div>
```

最後會變成一張巨大的更新卡，把劇情正文也包進去。

這樣畫面就會亂掉。

## 正確寫法：非貪婪

```regex
<UpdateVariable>[\s\S]*?</UpdateVariable>
```

它會先抓第一個完整的 `<UpdateVariable>`，然後停下來。

如果要把內容取出來，建議寫：

```regex
<UpdateVariable>\s*([\s\S]*?)\s*</UpdateVariable>
```

Replace：

```html
<div class="update-card">
  $1
</div>
```

這樣每一個變數更新區塊都會各自變成一張卡，不會吃到中間的 story。

* * *

# 四、為什麼不是直接用 `.*?`

你可能會問：既然非貪婪是 `*?`，那我寫這樣不就好了嗎？

```regex
<story>.*?</story>
```

有時候可以，但在酒館裡不夠穩。

原因是：`.` 預設通常不包含換行。

例如原文是單行：

```html
<story>佐助看著她。</story>
```

這樣可以抓到。

但如果原文變成多行：

```html
<story>
佐助看著她。
千渟沒有說話。
</story>
```

`.*?` 可能就抓不到完整內容，因為中間有換行。

所以酒館更常用：

```regex
[\s\S]*?
```

它的意思是：

```regex
\s  空白、換行、Tab
\S  非空白
```

所以：

```regex
[\s\S]
```

等於：

> 空白也可以，非空白也可以。  
> 換句話說，任何字元都可以。

因此：

```regex
[\s\S]*?
```

就是：

> 跨行抓任何內容，但不要貪心。

這就是為什麼酒館 Regex 裡很常看到它。

* * *

# 五、第六課最重要的判斷方式

> **適用範圍提醒**：這些模板適合「格式受控、沒有同名巢狀標籤」的 AI 輸出。例如 `<story>...</story>` 裡再包一個 `<story>...</story>` 時，Regex 無法可靠地判斷哪一個 `</story>` 應該配對。遇到巢狀結構時，請改用不同標籤、調整輸出格式，或使用真正的 HTML／XML 解析工具。

> **酒館操作提醒**：SillyTavern 的 Find Regex 預設只替換第一個符合項目。若同一則回覆有多個區塊，先在 Test Mode 確認結果，並在第十課學習 `/.../g` 的全域匹配後，再讓規則處理全部區塊。

你只要看到這種「一對標籤包住內容」的情況：

```html
<xxx>
內容
</xxx>
```

基本上就優先用：

```regex
<xxx>\s*([\s\S]*?)\s*</xxx>
```

不要先用：

```regex
<xxx>[\s\S]*</xxx>
```

因為後者很容易抓太多。

* * *

# 六、簡單記憶法

第六課可以這樣記：

```regex
*   很貪心，會抓到最後
*?  不貪心，抓到第一個能停的地方就停
```

在酒館裡處理標籤時，請優先記這個模板：

```regex
<標籤>\s*([\s\S]*?)\s*</標籤>
```

例如：

```regex
<story>\s*([\s\S]*?)\s*</story>
```

```regex
<thinking>\s*([\s\S]*?)\s*</thinking>
```

```regex
<UpdateVariable>\s*([\s\S]*?)\s*</UpdateVariable>
```

這一課真正要學會的不是很多語法，而是養成一個直覺：

**只要你要抓「某個開始標籤到某個結束標籤之間的內容」，就要小心貪婪；只要內容可能重複出現，就優先使用 `*?`。**

* * *

## 第 6 課練習：貪婪與非貪婪

這一課練習 `*` 和 `*?` 的差別。

* * *

## 題目 1：兩段 `<story>` 不要被一起抓走

原文：

```html
<story>第一段劇情。</story>
<story>第二段劇情。</story>
```

目標：只抓第一個 `<story>第一段劇情。</story>`，不要從第一個 `<story>` 抓到最後一個 `</story>`。

請寫 Find。

* * *

## 題目 2：刪除所有 `<thinking>`，但不能刪到 `<story>`

原文：

```html
<thinking>
佐助其實很在意她。
</thinking>

<story>
佐助別開視線：「隨便妳。」
</story>

<thinking>
千渟察覺到他的逃避。
</thinking>
```

目標：刪掉兩段 `<thinking>...</thinking>`，但保留 `<story>...</story>`。

請寫 Find 和 Replace。

* * *

## 題目 3：抓每一段 `<UpdateVariable>`

原文：

```html
<UpdateVariable>
第一段變數更新
</UpdateVariable>

<story>
正文劇情
</story>

<UpdateVariable>
第二段變數更新
</UpdateVariable>
```

目標：每次只抓一段 `<UpdateVariable>...</UpdateVariable>`，不要把中間的 `<story>` 一起抓進去。

請寫 Find。

* * *

## 題目 4：判斷哪一條比較危險

原文：

```html
<story>第一段。</story>
<story>第二段。</story>
```

下面兩條哪一條容易抓太多？請說明原因。

A：

```regex
<story>[\s\S]*</story>
```

B：

```regex
<story>[\s\S]*?</story>
```

* * *

## 題目 5：把 `<affair>` 轉成卡片

原文：

```html
<affair>
地點：南街
事件：收帳
</affair>

<affair>
地點：東巷
事件：追查
</affair>
```

目標：每一段 `<affair>` 都分開轉成：

```html
<div class="affair-card">內容</div>
```

請寫 Find 和 Replace。

* * *

## 第 6 課參考答案

題目 1：

```regex
<story>[\s\S]*?</story>
```

這裡用 `*?`，代表非貪婪，抓到第一個 `</story>` 就停。

* * *

題目 2：

```regex
Find:
<thinking>[\s\S]*?</thinking>\s*

Replace:
```

Replace 留空。

重點是不能寫成：

```regex
<thinking>[\s\S]*</thinking>
```

因為它會從第一個 `<thinking>` 抓到最後一個 `</thinking>`，中間的 `<story>` 可能也會被刪掉。

* * *

題目 3：

```regex
<UpdateVariable>[\s\S]*?</UpdateVariable>
```

如果要取出中間內容：

```regex
<UpdateVariable>\s*([\s\S]*?)\s*</UpdateVariable>
```

* * *

題目 4：

A 比較危險。

```regex
<story>[\s\S]*</story>
```

因為 `*` 是貪婪，會盡可能多抓，可能從第一個 `<story>` 抓到最後一個 `</story>`。

B 比較安全：

```regex
<story>[\s\S]*?</story>
```

因為 `*?` 是非貪婪，遇到第一個可成立的 `</story>` 就停。

* * *

題目 5：

```regex
Find:
<affair>\s*([\s\S]*?)\s*</affair>

Replace:
<div class="affair-card">$1</div>
```

若酒館設定需要全域處理，需開啟 global 或使用等效設定，否則可能只處理第一段。
