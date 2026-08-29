# 附錄：在 SillyTavern 裡建立與設定世界書

第 16～20 課教的是世界書索引的設計原則；這篇附錄處理操作層：從「世界資訊(World Info)」入口建立世界書、填入一般 Key 或 Regex Key、設定掃描與遞迴，再用可重現的正反例驗證。

# 開始前

本附錄圖片以 **SillyTavern 1.18.0、繁體中文、深色主題**為基準。繁中介面會同時看到「世界資訊」與「世界／知識書」；課程統稱為「世界書」，並保留英文名稱協助跨版本核對。

開始前先做三件事：

1. 匯出或備份要修改的世界書。不要直接拿唯一一份正式角色資料做第一次測試。
2. 準備一筆沒有私人內容的測試條目，以及至少一個正例和一個反例。
3. 先分清三種結果：Key 命中、Content 插入 Prompt、模型真的採用。前一層成功，不保證下一層一定發生。

本附錄依 [SillyTavern 官方 World Info 文件](https://docs.sillytavern.app/usage/core-concepts/worldinfo/) 與 1.18.0 實機畫面核對。這是非官方繁體中文教學；介面位置及翻譯仍可能隨版本改變。

* * *

```world-info-ui-guide
```

* * *

# 五分鐘建立第一筆條目

以下使用「佐助人物設定」作為無敏感資料的示範。

## 步驟 1：開啟並選擇世界書

從上方工具列點開「**世界資訊(%World Info%)**」書本圖示。進入「**世界／知識書(Worlds/Lorebooks)**」面板後：

1. 已有世界書時，從「選擇編輯(Pick to Edit)」選取檔案。
2. 尚未建立時，點「建立(Create)」並輸入名稱。
3. 要讓它適用所有聊天時，再把它加入「所有聊天啟用中的世界書(Active World(s) for all chats)」。只選擇編輯不等於全域啟用。

建立、匯入、重新命名或大量修改前，先用面板工具列的匯出功能保留備份。

## 步驟 2：新增條目並填寫標題

點「**新條目(New Entry)**」的加號，再展開新條目。先在「**標題／備註(Memo/Title)**」填入：

```plain text
佐助人物設定
```

Memo 只供作者管理。不要把模型必須知道的設定只寫在這裡；真正準備送入 Prompt 的文字要放在 Content。

## 步驟 3：填入主要關鍵字

在「**主要關鍵字(Primary Keywords)**」填入第一個 Regex Key：

```regex
/(?:宇智波\s*)?佐助/
```

Key 輸入有兩種模式：

- 純文字模式(plaintext mode)：在同一欄以逗號分隔多個 Key，也可放完整 Regex literal。
- fancy mode：每個 Key 顯示為獨立項目，Regex 會有視覺標示，可個別編輯或刪除。

兩種模式只改輸入方式，不改匹配責任。Regex Key 必須使用完整 `/pattern/flags`；這裡沒有 Replace，也不會使用 `$1` 改寫聊天文字。

## 步驟 4：需要時加入選填過濾器

如果只要提到佐助就載入人物設定，先讓「選填過濾器(Optional Filter)」保持空白。

若需求改成「提到佐助，而且語境還要包含寫輪眼或宇智波」，可設定：

```plain text
主要關鍵字：/(?:宇智波\s*)?佐助/
邏輯：AND ANY
選填過濾器：寫輪眼,宇智波
```

四種邏輯：

| 英文 | 1.18.0 繁中 UI | 成立條件 |
| --- | --- | --- |
| AND ANY | 且「包含任一」 | Primary Key 命中，且至少一個 Filter 命中 |
| AND ALL | 且「包含全部」 | Primary Key 命中，且所有 Filter 都命中 |
| NOT ALL | 且「未完全包含」 | 所有 Filter 同時命中時阻止啟用 |
| NOT ANY | 且「完全不含」 | 任何 Filter 命中都阻止啟用 |

不要用 Optional Filter 補救過度寬鬆的 Primary Key。若 `/門/` 本身無法代表特定事件，應先縮小 Primary Key。

## 步驟 5：填入 Content

在「**內容(%World Info Content%)**」填入模型真正需要的知識：

```plain text
佐助是宇智波一族的忍者，擅長使用寫輪眼。
```

Content 應能獨立理解。避免只寫「同上」「使用前一條設定」，也不要假設 Memo 會一併傳給模型。

## 步驟 6：先使用保守的掃描設定

第一次測試先採最容易理解的設定：

| 設定 | 建議起點 |
| --- | --- |
| 條目狀態 | 正常(Normal) |
| 觸發％(Trigger %) | `100` |
| 條目 Scan Depth | 留空，先使用全域設定 |
| 全域 Scan Depth | `2`，掃描最近兩則訊息 |
| Include Names | 需要名稱前綴時才依賴 |
| Match Whole Words | 中文索引通常關閉或逐條覆寫為否 |
| Recursive Scan | 單筆測試時可先不依賴遞迴 |

`Match Whole Words` 在 1.18.0 繁中 UI 顯示為「完全配對」。中文不以空白分隔詞語，不能把它當成通用中文詞界。

## 步驟 7：驗證正例與反例

先只測單筆責任：

| 測試句 | 預期 |
| --- | --- |
| 佐助站在門邊。 | Key 命中 |
| 宇智波 佐助使用寫輪眼。 | Key 命中 |
| 鳴人站在門邊。 | 不命中 |

如果加上 AND ANY 的「寫輪眼、宇智波」Filter，再補測：

| 測試句 | 預期 |
| --- | --- |
| 佐助開啟寫輪眼。 | 通過 Filter |
| 佐助正在吃飯。 | Key 命中，但被 Filter 擋下 |

送出測試訊息後，可從回覆訊息的提示明細(Prompt Itemization)或目前版本提供的 Prompt 檢視工具確認 Content 是否真的進入 Prompt。不要只因模型提到佐助就判定世界書成功；模型可能從角色卡或聊天內容推測出相同資訊。

* * *

# 全域設定與條目設定怎麼分工

## Scan Depth：先看條目是否覆寫

全域「掃描深度(Scan Depth)」決定一般情況往回掃描幾則訊息；條目內的 Scan Depth 可覆寫全域值。

- 全域為 `2`、條目留空：該條目掃描最近兩則。
- 全域為 `2`、條目為 `1`：該條目只掃描最近一則。
- 全域為 `0`：不以一般聊天訊息執行普通 Key 掃描，只評估遞迴條目與作者備註等來源。

Playground 命中、世界書卻沉默時，兩處都要檢查。

## Context % 與 Budget Cap：命中後仍可能放不進 Prompt

「上下文百分比(Context %)」與「預算上限(Budget Cap)」限制世界書可使用的 Prompt 空間。預算耗盡後，即使 Key 出現在掃描範圍內，後續條目也可能不再插入。

一般優先順序是常駐條目先處理，再依順序(Order)等規則取捨。順序數值較大時，條目會插入得更接近 Context 尾端；它不是單純的畫面排序號碼。

## Include Names：名稱是否真的在掃描文字裡

啟用「包含名稱(Include Names)」後，掃描緩衝區會帶有發話者名稱前綴。進階指定發話者 Regex 才能依賴這個格式，例如：

```regex
/\x01{{user}}:[^\x01]*?打開寶箱/
```

這類 Pattern 與 SillyTavern 掃描格式綁定。切換版本、名稱設定或匹配來源後，必須重新驗證實際掃描內容。

## Additional matching sources：聊天室以外也可能命中

「額外匹配來源(Additional matching sources)」可加入：

- 角色描述(Character Description)
- 角色個性(Character Personality)
- 場景設想(Scenario)
- 使用者角色描述(Persona Description)
- 角色備註(Character's Note)
- 創作者備註(Creator's Notes)

條目看似「沒有在聊天提到卻自己啟用」時，先檢查這些來源，不要立刻把 Regex 改得更複雜。

## 遞迴：三個選項控制不同方向

| 設定 | 責任 |
| --- | --- |
| 不可遞迴(Exclude from recursion) | 這筆條目不能被其他條目的 Content 透過遞迴啟用 |
| 防止進一步遞迴(Prevent further recursion) | 這筆條目啟用後，不再用自己的 Content 向下觸發其他條目 |
| 延遲遞迴(Delay until recursion) | 不在初次掃描啟用，只等待遞迴階段 |

「最大遞迴步數(Max Recursion Steps)」限制掃描輪數。它與「最小啟動次數(Min Activations)」互斥；不要把兩者設計成同時生效的雙重保證。

## 插入位置與順序：它們不是觸發條件

- 插入位置(Position)決定 Content 插在角色定義前後、範例訊息、作者備註或指定聊天深度等區段。
- 順序(Order)決定多筆條目在同類位置中的相對先後；數字較大通常更靠近 Context 尾端。
- Trigger % 是條目通過其他條件後的機率篩選。除錯階段先設 `100`，避免把隨機未插入誤判為 Pattern 錯誤。

* * *

# 世界書沒有作用時的檢查清單

依資料流順序檢查：

1. **正在編輯且啟用正確的世界書嗎？** 編輯選擇器、全域世界書、角色綁定與聊天綁定不是同一種範圍。
2. **條目本身有啟用嗎？** 確認狀態不是停用，Trigger % 在除錯時為 `100`。
3. **Primary Key 格式正確嗎？** Regex Key 是否使用完整 `/pattern/flags`？純文字模式中的逗號是否意外切成多個 Key？
4. **測試文字在掃描範圍內嗎？** 檢查全域與條目層 Scan Depth。
5. **Include Names 與額外匹配來源符合假設嗎？** 不要用 Playground 的單一字串代替實際掃描來源。
6. **Optional Filter 通過嗎？** 逐項確認 AND ANY、AND ALL、NOT ALL 或 NOT ANY。
7. **其他條件擋下了嗎？** 檢查角色／標籤篩選、generation triggers、群組選擇與機率。
8. **遞迴方向正確嗎？** 分清不可遞迴、防止進一步遞迴與延遲遞迴。
9. **預算還有空間嗎？** 檢查 Context %、Budget Cap、順序、插入位置與其他已啟用條目。
10. **Content 真的進入 Prompt 嗎？** 使用 Prompt Itemization 或目前版本的 Prompt 檢視工具確認。
11. **只是模型沒有採用嗎？** Content 已在 Prompt 中，模型仍可能忽略、誤解或被更高優先的提示抵銷。

Regex Key 的**設計方法**回到[第 16～20 課](/learn#worldbook)；世界書欄位的**操作位置**使用這篇附錄。只要維持「來源 → Key → Filter → 預算／順序 → Prompt → 模型」的流程，就能把看似相同的失敗拆回可驗證的責任。
