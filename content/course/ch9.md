# 第九課：Lookahead（附 Lookbehind）

## 你只想拿 `<content>` 當路標，為什麼 Regex 把路標也搬走了？

好，各位同學，我們開始上課。

上一課把文字分成兩種：房間裡的內容，交給 `[\s\S]*?`；房間之間的空白，交給 `\s*`。現在還有第三種東西：它不是你要帶走的內容，卻能告訴 Regex 應該停在哪裡。

比如說 AI 輸出：

```text
[metacognition]
佐助其實很在意她，但不想承認。

<content>
佐助別開視線：「隨便妳。」
```

第一條規則要處理 `[metacognition]`，第二條規則還要靠 `<content>` 找到正文。結果第一條跑完，`<content>` 不見了。第二條規則站在原地，工作對象被上一位同事順手帶走。

所以今天不先背 `(?=...)`。我們先問一個更根本的問題：**邊界只是用來驗收位置，還是也要成為這次 match 的一部分？**

今天的 punchline 是：

> 停止標籤可以是路標，不一定要成為行李。

# 一、最直覺的寫法，會把終點一起消耗

用前面學過的零件，很自然會寫出 `\[metacognition\]\s*([\s\S]*?)<content>`。

這條規則確實能把思考文字存進 `$1`。可是完整 match 不只有 `$1`，它還包含開頭標記與最後的 `<content>`。

如果 Replace 是 `<details class="thinking-box"><div>$1</div></details>`，整體 match 會被新 HTML 取代。`<content>` 當然也跟著消失。

Regex 沒做錯。普通 Pattern 裡寫出的文字有兩份工作：確認這裡符合條件，也把那段文字納入 match。你叫它走到 `<content>`，它就連站牌一起打包。

但我們真正想表達的是：

```text
只有前方確實是 <content>，這個停止位置才算合格；
可是 <content> 不要放進這次 match。
```

那怎麼辦呢？我們需要一個只驗收條件、不消耗條件文字的零件。

# 二、只往前確認，不把看到的文字拿走

先想像 Regex 已經走到 `<content>` 前面。這時我們要問：「接下來真的是 `<content>` 嗎？」如果是，位置合格；檢查完仍停在原地。

這個動作寫成 `(?=<content>)`，正式名稱叫做正向 %Lookahead%，也就是正向前瞻。

一般形式是 `(?=A)`：目前位置後面必須是 A，但 A 不會進入 match。它是一種 zero-width assertion，中文常叫零寬斷言。名字很有氣勢，白話文其實就是「檢查完，游標沒有往前走」而已。

把它放回原規則：`\[metacognition\]\s*([\s\S]*?)(?=<content>)`。

完整轉換如下。注意 Output 裡的 `<content>` 仍然存在，下一條正文規則才有東西可以接手。

```regex-rule
{
  "input": "[metacognition]\n佐助知道她在試探自己，所以故意裝得冷淡。\n\n<content>\n佐助移開視線。『不知道。』",
  "find": "\\[metacognition\\]\\s*([\\s\\S]*?)(?=<content>)",
  "replace": "<details class=\"thinking-box\"><summary>角色內部狀態</summary><div>$1</div></details>\n\n",
  "outputHtml": "<details class=\"thinking-box\"><summary>角色內部狀態</summary><div>佐助知道她在試探自己，所以故意裝得冷淡。\n\n</div></details>\n\n<content>\n佐助移開視線。『不知道。』"
}
```

這裡的分工很重要：`[\s\S]*?` 從最短內容開始嘗試，Lookahead 每次負責驗收「現在後面是不是 `<content>`」。不是的話，內容就再多拿一個字元，再驗一次。

所以嚴格來說，Lookahead 沒有自己跑去尋找終點。內容量詞負責走，Lookahead 負責驗收。兩個人合作，然後就結束了。

# 三、用一個小例子看見「條件不等於資料」

假設文字裡有兩個「佐助」，只有第一個後面緊接全形冒號。我們只想替說話者加上標記，但冒號要留在原文。

```playground-test
{
  "pattern": "佐助(?=：)",
  "input": "佐助：妳到底想說什麼？\n佐助站在窗邊，沒有回頭。",
  "replace": "<span class=\"speaker\">佐助</span>",
  "expectedCapture": "完整 match：第一行的佐助；冒號不在 match 內，沒有捕捉分組"
}
```

帶入 Playground 後，先確認只有第一行的「佐助」被替換，冒號仍在。接著把 Pattern 改成 `佐助：`。你會看到條件文字一旦寫進普通 Pattern，冒號就成為 match 的一部分。

Lookahead 也不是捕捉組。`(?=：)` 不會建立 `$1`。如果 Replace 需要冒號這份資料，就要用普通捕捉組，例如 `佐助(：)`。

# 四、停止點不只一種，就把選項放進條件

真實輸出可能在思考之後出現 `</thinking>`，也可能直接進入 `<content>`。這時把第七課的 alternation 放進 Lookahead：

`\[metacognition\]\s*([\s\S]*?)(?=</thinking>|<content>)`

如果開頭也可能是 `[love_qkll]`，再把非捕獲組接回來：

`\[(?:metacognition|love_qkll)\]\s*([\s\S]*?)(?=</thinking>|<content>)`

看起來變長了，但沒有新魔法：`(?:A|B)` 決定合法起點，`[\s\S]*?` 走過跨行內容，`(?=A|B)` 驗收終點又保留終點。

若協議允許內容一路延伸到全文結尾，可以把 `$` 加入停止條件。不過要小心：下一課的 `m` flag 會讓 `$` 也在每一行尾成立。若你原本要的是全文結尾，就不要隨手加入 `m`。

# 五、把「必須是」反過來，就得到負向 Lookahead

到目前為止，我們都要求後方必須符合。若需求變成「後方不能是 A」，寫法就是 `(?!A)`，稱為負向 Lookahead。

比如說 `佐助(?!君)` 可以匹配 `佐助看著她。`，但不匹配 `佐助君看著她。`。它同樣只檢查條件，不會消耗 `君`。

負向 Lookahead 還能組成逐字防線：`(?:(?!</thinking>|<content>)[\s\S])*`。它每抓下一個字元前，都先確認目前位置不是停止標籤。

這類 tempered token 寫法能防止內容跨過指定邊界，但可讀性較差，而且每個位置都要重複檢查。初學與一般輸出協議，優先使用 `([\s\S]*?)(?=</thinking>|<content>)`；真的需要逐字禁止跨越時，再採用進階寫法。

# 六、Lookbehind 只是把檢查方向轉過來

Lookahead 檢查目前位置後方。若條件在目前位置前方，就使用 %Lookbehind%。

例如原文是 `角色：佐助`，只想 match「佐助」，可以寫 `(?<=角色：)佐助`。前面必須是 `角色：`，但這段前綴不進入 match。

四種 Lookaround 可以用一張精確對照表整理：

| 寫法 | 檢查方向 | 條件 |
| --- | --- | --- |
| `(?=A)` | 後方 | 必須是 A |
| `(?!A)` | 後方 | 不能是 A |
| `(?<=A)` | 前方 | 必須是 A |
| `(?<!A)` | 前方 | 不能是 A |

Lookbehind 不是捕捉分組的升級版。若只是取得 `角色：` 後面的單行文字，`角色：([^\r\n]+)` 再用 `$1` 往往更直白。

另外，Lookbehind 的支援與可接受寫法取決於 JavaScript runtime／瀏覽器。SillyTavern 與瀏覽器版本會更新；使用前請在目前環境的 %Test Mode% 實測，不要只因為外部測試網站成功就假設酒館一定相同。

# 七、放進多條 SillyTavern 規則時，邊界就是相依關係

Lookahead 真正有價值的地方，常常不是單條 Pattern 比較短，而是保留後續規則需要的結構。

比如說規則順序是：

1. 包裝 `[metacognition]` 到 `<content>` 前的內容。
2. 再把 `<content>...</content>` 轉成正文卡。

第一條如果消耗 `<content>`，第二條就失去起點。第一條使用 Lookahead，才把路標留給下一條。

反過來說，如果 `<content>` 本來就應由第一條一起刪除或替換，直接把它寫進普通 Pattern 更簡單。不要看到邊界就反射性加入 Lookahead。先問：**這個邊界，後面還有人要用嗎？**

沿用第五課的責任邊界：Regex 只重排文字。Replace 產生的 `<details>` 是否能顯示、外觀長什麼樣，由 SillyTavern 的 HTML 顯示設定、%HTML sanitization% 與 CSS 決定。

# 八、遇到新需求，先問三個問題

1. 條件文字要不要進入 match？要一起處理就寫進普通 Pattern；只驗收就用 Lookaround。
2. 條件在目前位置前面還是後面？後面用 Lookahead，前面用 Lookbehind。
3. 條件必須成立，還是禁止成立？必須用 `=`，禁止用 `!`。

先回答「要不要消耗」，再決定方向與正負。四種符號就不是四條咒語，而是三個選擇組合出的結果。

# 九、本課回顧

第一，普通 Pattern 會消耗匹配文字；Lookaround 只驗收條件，不消耗條件文字。

第二，`([\s\S]*?)(?=<content>)` 裡，內容量詞負責走，Lookahead 負責驗收停止位置。

第三，只有後續規則仍需要邊界時，才值得保留它；不需要保留，就用普通 Pattern。

再記一次：

> 停止標籤可以是路標，不一定要成為行李。

下一課會把視角從 Pattern 移到整條 Regex 的工作模式。同一條規則為什麼有時不能跨行、有時只處理第一筆、有時又把 `$` 看成每一行結尾？答案不在新增更多 Pattern，而在 flags。
