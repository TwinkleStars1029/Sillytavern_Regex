# 第五課：酒館 Regex 的基本使用流程

## 第一次把規則掛進 SillyTavern

好，各位同學大家好啊，我們就準備來上課吧。

前四課我們做了很多小零件。

```text
固定文字可以直接找
特殊符號需要跳脫
不固定長度可以用量詞
重要內容可以用括號存起來，再用 $1 取回
```

但是到目前為止，這些零件大多只在 Playground 裡運作。

今天要做一件可以立刻看到成果的事：讓 AI 繼續輸出簡單的 `<story>` 標籤，玩家畫面上卻出現一個可以套 CSS 的正文容器。

這堂課不追求一次理解所有 SillyTavern 選項。我們只走通第一條完整流程。先知道整台機器怎麼動，再去研究每一顆螺絲。

一言以蔽之：

> AI 負責穩定輸出資料；Regex 負責轉換結構；CSS 負責決定長相。

# 一、為什麼不直接叫 AI 輸出漂亮 HTML？

假設你希望每段正文都有卡片外觀。

最直覺可能是直接在 prompt 裡要求 AI 每次輸出：

```html
<div class="story-card">
  <div class="story-card__body">佐助沒有回頭。</div>
</div>
```

這不是完全不能用。

但你很快會遇到一個問題：AI 每次都要同時負責寫故事、記 class、補引號、關標籤。只要漏掉一個 `</div>`，畫面就開始進入另一個世界線。

而且有一天你想把 `story-card` 改名，還要回頭改 prompt，期待 AI 以後都照新版本輸出。

那怎麼辦呢？

讓 AI 只輸出最簡單、最穩定的資料格式：

```html
<story>佐助沒有回頭。</story>
```

再由 Regex 統一轉成：

```html
<div class="story-card">佐助沒有回頭。</div>
```

最後交給 CSS 決定邊框、底色、字距與圓角。

這樣資料、轉換、外觀各管一層。以後改樣式，不需要重新教 AI 寫故事。

# 二、先看完整 black box

整個流程的 input 是 AI 原始回覆，output 是玩家畫面使用的顯示結構。

中間發生四件事：

```text
AI 輸出
<story>佐助沒有回頭。</story>

        ↓ Find Regex 找到 story 區塊

<story>([\s\S]*?)</story>

        ↓ 捕捉中間內容成為 $1

$1 = 佐助沒有回頭。

        ↓ Replace 建立新結構

<div class="story-card">$1</div>
```

最後結果：

```html
<div class="story-card">佐助沒有回頭。</div>
```

這裡沒有一條「把 story 變漂亮」的神奇 Regex。其實就是 Find 找到資料、group 保存資料、Replace 重新排版而已。

# 三、組出第一條完整規則

我們的 Find 是：

```regex
<story>([\s\S]*?)</story>
```

Replace 是：

```html
<div class="story-card">$1</div>
```

先看你已經學過的部分：

- `<story>` 和 `</story>`：區塊邊界。
- `(...)`：建立第 1 個捕捉分組。
- `$1`：把第 1 組內容放進新結構。

剩下的 `[\s\S]*?` 可以先讀成：

```text
跨行抓任意長度內容，並在最近的結束標籤停下
```

為什麼不繼續用第四課的 `(.*)`？因為 AI 正文通常會換行，而 `.` 預設不包含換行。

那 `*?` 為什麼會停在最近的結束標籤？這正是下一課的主題。現在不是叫你無條件背模板，而是先借用一個已經可以處理真實回覆的版本。下一課會把它拆開，讓你知道它怎麼被想出來。

# 四、先在 Playground 證明規則有效

不要一寫完就直接貼進 SillyTavern。先把變因減少。

在 Playground 輸入：

```text
Pattern：<story>([\s\S]*?)</story>
Replace：<div class="story-card">$1</div>
Input：
<story>
佐助沒有回頭，只是聲音低了下去。
千渟站在原地，沒有追上去。
</story>
```

先確認三件事：

```text
有一筆 match
第 1 個 capture 是正文
replacement output 是 story-card div
```

如果這裡就不對，問題在 Pattern 或 Replace。先不要去 SillyTavern 裡面翻二十個設定。

Debug 的原則是：一次只讓一層接受審問。

# 五、把規則掛進 SillyTavern

SillyTavern 更新速度很快，選項名稱與位置可能隨版本或翻譯略有不同。下面描述的是功能；若你的介面文字不同，請找對應功能，並參考[完整設定附錄](附錄-在SillyTavern掛上規則.md)。

## 第一步：新增 Regex script

從 Extensions／擴充功能開啟 Regex 設定，新增一條 script。

名稱可以取：

```text
story 正文卡
```

名字不影響匹配。它只是讓未來的你知道這條規則在做什麼。

## 第二步：填入 Find 與 Replace

| 欄位 | 內容 |
| --- | --- |
| Find Regex | `<story>([\s\S]*?)</story>` |
| Replace With | `<div class="story-card">$1</div>` |

如果同一則回覆可能有多段 story，還需要全域匹配 `g`。介面若把 flags 分開，就在 flags 啟用 `g`；若使用 `/pattern/flags` 格式，則要依第二課規則跳脫內部斜線。

## 第三步：讓規則作用在 AI 回覆

`Affects` 決定規則要處理哪一種文字。

`<story>` 是 AI 輸出的，所以選擇 **AI Response**。某些版本或翻譯也許顯示 AI Output。

如果只勾 User Input，規則會去檢查玩家輸入。AI 回覆裡的 `<story>` 完全不在它的工作範圍。

## 第四步：只改顯示結果

這次目標是美化畫面，不是改寫存檔或送回模型的內容。

因此在 `Ephemerality` 相關設定中，選擇 **Alter Chat Display**。

白話文就是：

```text
玩家看到 div 卡片
原始訊息仍保留簡單 story 標籤
```

這樣 HTML 不會反過來污染後續送給 AI 的上下文。

## 第五步：儲存並用真實訊息測試

儲存後，讓 AI 或測試訊息產生一段 `<story>...</story>`。

先確認標籤被轉成 `story-card` 結構。這一步成功，就代表資料流已經通了。

# 六、為什麼還沒有「漂亮」？

你可能會看著畫面想說：不是叫正文卡嗎？怎麼只是標籤不見了？卡在哪裡？

這是正常的。

```html
<div class="story-card">...</div>
```

只是在 HTML 上掛了一個 class 名稱。它像替角色填好職業欄，但還沒有發裝備。

真正的外觀由 CSS 提供，例如：

```css
.story-card {
  padding: 1rem;
  border: 1px solid #888;
  border-radius: 0.75rem;
}
```

CSS 應放在 SillyTavern 的自訂 CSS 位置，不是 Replace 欄位。

這堂課的成功標準只有一個：`<story>` 能穩定轉成帶有 `story-card` class 的容器。配色與美術先不要同時進場，否則壞掉時你不知道是哪一層出的事。

# 七、畫面沒變時，照資料流往回查

不要隨機切換設定。從最接近症狀的位置，一層一層查。

## Playground 能不能 match？

不能的話，先檢查 Pattern 和原始文字。常見差異包括：

```text
規則是 <story>，輸出卻是 <Story>
規則是 <story>，輸出卻是 <story >
少了結束標籤
內容換行，但仍使用 .*
```

## SillyTavern 有沒有讓規則看到 AI 回覆？

確認 script 已啟用，`Affects` 包含 AI Response，且規則放在正確的 Global／Scoped 範圍。

## Match 有了，Replace 是否正確？

查看 capture。若 Find 沒有括號，或正文其實在 `$2`，Replace 使用 `$1` 就不會得到預期內容。

## HTML 是否被當成普通文字？

若畫面直接顯示 `<div class="story-card">`，檢查目前版本的 HTML／Markdown 顯示設定，以及 User Settings 中與顯示 tags 相關的選項。完整排查項目放在[設定附錄](附錄-在SillyTavern掛上規則.md)。

# 八、這套做法的邊界

把 AI 內容放進 HTML 前，要知道它不是天然安全的資料。

如果內容被放進 HTML attribute，裡面的引號、`<`、`>`、`&` 可能破壞結構。這一課把 `$1` 放在 div 的文字區域，仍應依 SillyTavern 實際的 sanitization 與顯示設定測試。

不要把未知來源的 Replace 規則直接啟用。匯入別人的 script 時，先查看 Find、Replace、Affects 和 Ephemerality。

Regex 適合做受控格式的文字轉換。它不是 HTML 安全處理器，也不是完整的 parser。

# 九、本課回顧

好，講到這邊，我們第一次把完整流程走完了。

第一，AI 不必每次生成最終 HTML。讓它輸出簡單、固定的標籤，通常更容易維護。

第二，Regex 負責從原始標籤捕捉內容，再由 Replace 統一產生 HTML 結構；CSS 才負責外觀。

第三，規則沒作用時，要沿著資料流檢查：Pattern → capture → Replace → Affects → display settings。不要一次亂改五個地方。

今天真正要帶走的不是某一條 Pattern，而是這個分工：

```text
AI 管資料
Regex 管轉換
CSS 管長相
```

下一課會接著追問：`[\s\S]*?` 裡的 `?` 為什麼能避免一次吃掉兩段 story？我們會先把規則故意寫壞，再從失敗中把非貪婪匹配推導出來。

以上就是今天想跟大家分享的內容。
