# 第五課：酒館 Regex 的基本使用流程

## Playground 明明成功，為什麼酒館畫面完全沒變？

好，各位同學大家好，我們就準備來上課吧。

上一課，我們已經會用括號保留正文，再用 `$1` 把它放進新的 HTML。你在 Playground 看到 replacement 正確，滿懷信心貼進 SillyTavern——然後，畫面完全沒變。

這很合理。因為一條 Regex 寫對，只代表「轉換方法」準備好了；SillyTavern 還需要知道：規則要處理誰的文字、只改畫面還是連原始內容一起改，以及產生的 HTML 要怎麼顯示。

所以這一課不再發明新語法。我們只走通第一條完整資料流：讓 AI 輸出簡單的 `<story>`，讓 Regex 把它轉成 HTML 容器，再讓 CSS 決定外觀。

今天請記住這句話：

> 先讓資料流通，再讓畫面變漂亮：AI 管資料，Regex 管轉換，CSS 管長相。

# 一、為什麼不直接叫 AI 寫最後的 HTML？

假設你希望每段正文都變成卡片。最直覺的做法，是要求 AI 每次輸出完整的 `<div class="story-card">...</div>`。

一次通常沒有問題。回覆一多，AI 不只要寫故事，還要穩定記住 class、引號與每一個結束標籤。少一個 `</div>`，結構就可能壞掉；日後想改 class，也得回頭修改 prompt，期待模型從此都照新版本輸出。

那怎麼辦呢？把任務拆開。

- AI 只輸出容易遵守的資料格式，例如 `<story>佐助沒有回頭。</story>`。
- Regex 固定把標籤轉成 HTML 結構。
- CSS 統一控制邊框、底色、間距與圓角。

這樣你改外觀時，不必重新教 AI 寫故事；AI 偶爾寫壞格式時，也能先看到原始標籤，知道是哪一層出錯。

# 二、先把一條完整轉換看清楚

我們要完成的轉換如下：

```regex-rule
{
  "input": "<story>\n佐助沒有回頭，只是聲音低了下去。\n鳴人站在原地，沒有追上去。\n</story>",
  "find": "<story>([\\s\\S]*?)</story>",
  "replace": "<div class=\"story-card\">$1</div>",
  "outputHtml": "<div class=\"story-card\">\n佐助沒有回頭，只是聲音低了下去。\n鳴人站在原地，沒有追上去。\n</div>"
}
```

這條 Find 裡，大部分零件你都見過：`<story>` 與 `</story>` 是邊界，括號建立第 1 個捕捉分組，Replace 再用 `$1` 放回正文。

唯一先借用的新零件是 `[\s\S]*?`。現在先把它讀成「可以跨行抓內容，並在最近的結束標籤停下」。為什麼不能只用 `.*`？因為 `.` 預設不跨換行，而且 `*` 遇到多段同名標籤時可能抓得太遠。下一課會讓這個寫法從失敗中一步一步長出來。

先注意責任邊界：Regex 做的是文字替換。它產生帶有 `story-card` class 的 HTML，但沒有替它畫邊框，也沒有讓它突然擁有互動功能。

# 三、先在 Playground 留下證據

不要一寫完就進酒館亂切設定。先讓 Pattern 與 Replace 在單純環境裡接受檢查。

```playground-test
{
  "pattern": "<story>([\\s\\S]*?)</story>",
  "input": "<story>\n佐助回頭。\n鳴人沒有說話。\n</story>",
  "replace": "<div class=\"story-card\">$1</div>",
  "expectedCapture": "第 1 組：換行後的兩句正文（不含 story 開尾標籤）"
}
```

帶入 Playground 後，先看三件事：有沒有 match、第 1 組是不是正文、replacement output 是否保留了正文。

如果這裡失敗，問題在 Input、Find 或 Replace。若這裡成功、SillyTavern 卻沒反應，才去檢查 script 設定。這個分界非常重要：一次只審問一層，debug 才不會變成同時轉動二十顆旋鈕。

# 四、把規則掛進 SillyTavern

SillyTavern 是持續更新的專案，選項位置與翻譯可能隨版本不同。以下依功能名稱說明；找不到相同文字時，請對照[完整設定附錄](附錄-在SillyTavern掛上規則.md)與你目前版本的介面。

從 Extensions／擴充功能打開 Regex 設定，新增一條 %Regex Script%。這一課先用 %Global% 或 %Scoped% 都可以：所有角色都要共用就選 Global；只屬於某張角色卡、希望跟卡一起分享就選 Scoped。

接著填入這組設定：

| 欄位 | 本課設定 | 它決定什麼 |
| --- | --- | --- |
| Name | `story 正文卡` | 方便辨認；不影響匹配 |
| Find Regex | `/<story>([\s\S]*?)<\/story>/g` | 找出每一段 story，並把正文存成第 1 組 |
| Replace With | `<div class="story-card">$1</div>` | 建立顯示用 HTML |
| Affects | `AI Response` | 讓規則處理 AI 回覆 |
| Ephemerality | 只勾 `Alter Chat Display` | 只改畫面，不改聊天檔案與送給 AI 的內容 |

這裡的 Find 比 Playground 多了外層 `/.../g`。`g` 代表找到一段後繼續找下一段；沒有它，同一則回覆若有兩段 `<story>`，通常只會處理第一段。因為 Pattern 使用 `/.../flags` 格式，結束標籤裡的 `/` 要寫成 `<\/story>`。Flags 會在第十課完整整理，這裡先知道它解決「要處理幾筆」。

為什麼 %Affects% 要選 `AI Response`？因為 `<story>` 出現在 AI 的回覆。若只選 `User Input`，規則會檢查玩家送出的文字；Pattern 再正確，也根本看不到目標。

為什麼只勾 `Alter Chat Display`？因為我們正在做渲染。玩家看到的是 div，聊天記錄與後續送給模型的內容仍保留簡單的 `<story>`。若兩個 %Ephemerality% 選項都不勾，Regex 預設會直接改寫聊天檔案；這不是本課要做的事。

儲存前可用 SillyTavern Regex 編輯器的 %Test Mode% 再測一次。它能把同一份 script 設定直接套在測試 Input 上，比在正式聊天裡反覆碰運氣更容易定位問題。

# 五、規則成功了，為什麼還不像卡片？

假設 `<story>` 已經變成 `<div class="story-card">`，畫面卻只像普通文字。恭喜，Regex 其實已經完成工作了。

class 只是掛在 HTML 上的名稱。真正的外觀要由 CSS 提供。以下是一段值得整段貼進 SillyTavern 自訂 CSS 區的最小樣式：

```css
.story-card {
  padding: 1rem;
  border: 1px solid #888;
  border-radius: 0.75rem;
}
```

不要把這段 %CSS% 填進 Replace With。Replace 建立 HTML 結構，自訂 CSS 才替結構上色；兩者是不同層。

如果畫面直接印出 `<div class="story-card">`，也不要改 Regex。先檢查 User Settings 裡的 `Show <tags> in responses` 是否需要關閉，以及目前版本的 HTML／Markdown 顯示設定。此時資料已經轉完，只是顯示層把 HTML 當成普通文字。

# 六、畫面沒變時，沿著資料流往回查

現在回到開場的事故：Playground 成功，酒館沒反應。不要整條重寫。照資料流問下去。

## 1. Script 有沒有看到正確的文字？

確認 script 已啟用，`Affects` 包含 `AI Response`，而且規則確實存在你正在使用的 Global 或 Scoped 清單。若所有 Affects 都沒勾，正常聊天不會觸發它。

再比對原始回覆。`<Story>` 與 `<story>` 大小寫不同；`<story >` 多了空白；缺少 `</story>`；這些都不是同一份 Input。Regex 不會自動猜模型原本想寫什麼。

## 2. Find 有 match，但 Replace 搬錯內容嗎？

查看 capture。Find 沒有括號，就沒有 `$1`；日後多加一組括號，正文也可能從 `$1` 搬到 `$2`。這正是上一課的規則：括號一換位置，號碼就要重算。

## 3. 只轉換第一段嗎？

檢查 Find 的 `g`。`*?` 決定一筆 match 在哪裡停；`g` 決定找到一筆後要不要繼續找。兩者不是同一件事。

## 4. HTML 已產生，卻沒有外觀或被印成文字嗎？

沒有外觀就查自訂 CSS；HTML 原樣出現在畫面就查 `Show <tags> in responses` 與顯示設定。不要回頭修改一條已經成功產生 HTML 的 Regex。

# 七、這條流程的安全邊界

把捕捉內容塞進 HTML，不代表內容已經變安全。

本課把 `$1` 放在元素內容區。日後若把模型輸出直接放進 `class`、`data-*` 或其他 %HTML attribute%，引號、`<`、`>`、`&` 都可能破壞結構。不要把任意值直接拼進屬性；需要時應限制可接受值，並依 SillyTavern 當前的淨化與顯示設定實測。

Regex 適合轉換約定好的文字格式。它不會自動完成 %HTML sanitization%，也不能可靠處理任意巢狀 HTML。匯入別人的 script 時，先查看 Find、Replace、Affects 與 Ephemerality；不要直接啟用未知規則。

# 八、本課回顧

好，講到這邊，我們把第一條完整資料流走完了。

第一，AI 輸出穩定的簡單標籤；Regex 捕捉內容並建立 HTML；CSS 才決定外觀。

第二，規則掛進 SillyTavern 後，還要選對 `Affects` 與 Ephemerality。做畫面渲染時，優先只勾 `Alter Chat Display`，避免改寫聊天檔案與送給模型的內容。

第三，出錯時按 Input → Find → capture → Replace → Affects → display 的%資料流%逐層查，不要一次亂改所有設定。

所以今天的 punchline 再講一次：

> 先讓資料流通，再讓畫面變漂亮：AI 管資料，Regex 管轉換，CSS 管長相。

下一課，我們會故意放進兩段同名標籤。你會看到最直覺的 `*` 為什麼一路吃到最後，再從這個失敗推導出 `*?` 的非貪婪匹配。今天先借用的 `[\s\S]*?`，到時就不再是模板，而是你自己能解釋、能修改的方法。

以上就是今天想跟大家分享的內容。
