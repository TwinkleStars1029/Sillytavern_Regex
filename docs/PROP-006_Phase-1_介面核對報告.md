# PROP-006 Phase 1：SillyTavern Regex 介面核對報告

核對日期：2026-08-15

## 1. Phase 1 目標

在實際加入圖片與重排頁面之前，先完成：

1. 盤點三張來源圖片的版本證據、語言、主題、尺寸與內容。
2. 對照 SillyTavern 官方 Regex／Reasoning 文件。
3. 建立教材名稱、官方英文名稱與圖片中文名稱的對照。
4. 修正現有附錄中已能確定的不一致。

本階段不包含圖片轉檔、教學元件、Test Mode 補拍或頁面重排。

## 2. 來源圖片盤點

| 來源 | 尺寸 | 檔案建立時間 | 語言／主題 | 內容 |
| --- | --- | --- | --- | --- |
| `1.png` | 1178 × 1194 | 2026-08-15 15:03 | 繁體中文／深色 | Extensions 入口與 Regex 主面板位置 |
| `2.png` | 923 × 1190 | 2026-08-15 15:03 | 繁體中文／深色 | Regex 主面板工具、Presets 與三種 script 清單 |
| `3.png` | 889 × 1191 | 2026-08-15 15:04 | 繁體中文／深色 | Regex script 編輯器欄位與選項 |

圖 1 頂端有一行非常淡且部分被介面遮住的 build 資訊，無法單靠圖片可靠讀出完整版本號。圖片提供者已於 2026-08-15 確認四張圖使用 **SillyTavern 1.18.0**。

## 3. 核對來源

- [SillyTavern Regex extension](https://docs.sillytavern.app/extensions/regex/)
- [SillyTavern Reasoning](https://docs.sillytavern.app/usage/prompts/reasoning/)
- 三張專案自行準備的繁體中文介面圖片。
- 本機 `/sillytavern` 正式頁面與 `content/course/附錄-在SillyTavern掛上規則.md`。

官方文件於 2026-08-15 重新核對。現有頁面的維護日期已由 2026-07-16 更新為 2026-08-15。

## 4. 主面板名稱對照

| 圖號 | 官方／功能名稱 | 圖片名稱 | 教材採用名稱 | 決策 |
| --- | --- | --- | --- | --- |
| 圖 1－① | Extensions | 擴充功能圖示 | Extensions（擴充功能） | 中英文並列 |
| 圖 1－② | Regex extension | 正規表示式 | 正規表示式（Regex） | 先用圖片名稱，再保留官方英文 |
| 圖 2－① | New Global script | `+ 全域` | 新增 Global script（全域腳本） | 初學主線可使用 |
| 圖 2－① | New Preset script | `+ Preset` | 新增 Preset script | 圖片版本新增功能，列為進階 |
| 圖 2－① | New Scoped script | `+ 區域` | 新增 Scoped script（區域／角色腳本） | `Scoped` 為官方概念名稱 |
| 圖 2－② | Import | 匯入腳本 | 匯入 script | 不在首要操作流程展開 |
| 圖 2－③ | Batch Edit | 批次編輯 | 批次編輯 | 圖片可見，官方本文未詳細說明 |
| 圖 2－④ | Debugger | Debugger | Debugger | 保留英文產品名稱 |
| 圖 2－⑤ | Regex Presets | Regex Presets | Regex Presets | 管理不同啟用 script 組合；列為進階 |
| 圖 2－⑥ | Global scripts | 全域腳本 | Global scripts（全域腳本） | 適用所有角色，儲存在本機設定 |
| 圖 2－⑦ | Preset Scripts | Preset Scripts | Preset scripts | 儲存在目前 preset 資料，只在該 preset 可用 |
| 圖 2－⑧ | Scoped scripts | 區域腳本 | Scoped scripts（區域／角色腳本） | 只適用目前角色，儲存在角色卡 |

### Preset 文件差異

圖片中的介面已包含 Regex Presets 與 Preset Scripts，但目前官方 Regex 說明頁仍主要描述 Global、Scoped、Import 與 script list。教材可以依圖片中直接顯示的功能說明 Preset 的用途與儲存位置，但不得假裝官方文件已完整描述所有 Preset 行為；正式發布前需以圖片所屬版本實測建立、切換與保存。

## 5. Script 編輯器名稱對照

| 圖號 | 官方英文名稱 | 圖片名稱 | 教材採用名稱／說明 |
| --- | --- | --- | --- |
| 標題列 | RegEx Editor | 正規表示式編輯器 | Regex script 編輯器 |
| 標題列 | Test Mode | 測試模式 | Test Mode（測試模式） |
| 圖 3－① | Name | 腳本名稱 | Name（腳本名稱） |
| 圖 3－② | Find Regex | 尋找正規表示式 | Find Regex（尋找正規表示式） |
| 圖 3－③ | Replace With | 取代為 | Replace With（取代為）；灰字是 placeholder，不是實際設定值 |
| 圖 3－④ | Trim Out | 修剪掉 | Trim Out（修剪掉） |
| 圖 3－⑤ | Affects | 影響條目 | Affects（作用對象） |
| 圖 3－⑤ | User Input | 使用者輸入 | User Input（使用者輸入） |
| 圖 3－⑤ | AI Response | AI 輸出 | AI Response（圖片翻譯為 AI 輸出） |
| 圖 3－⑤ | Slash Commands | 斜線命令 | Slash Commands（斜線命令） |
| 圖 3－⑤ | World Info | 世界資訊 | World Info（世界資訊） |
| 圖 3－⑤ | Reasoning | 推理 | Reasoning（獨立推理欄位） |
| 圖 3－⑥ | Disabled | 停用 | Disabled（編輯器內停用） |
| 圖 3－⑥ | Run on Edit | 編輯時執行 | Run On Edit（編輯時執行） |
| 圖 3－⑦ | Macros in Find Regex | 巨集替換模式 | Macros in Find Regex（Find 巨集替換模式） |
| 圖 3－⑦ | Don't Substitute | 不替換（純文字匹配） | Don't Substitute（不替換） |
| 圖 3－⑧ | Ephemerality | 暫時性 | Ephemerality（暫時性） |
| 圖 3－⑧ | Alter Chat Display | 僅修改聊天顯示 | Alter Chat Display（只改顯示） |
| 圖 3－⑧ | Alter Outgoing Prompt | 僅修改系統提示詞 | Alter Outgoing Prompt（只改送出的內容）；保留官方英文避免誤解為只改 system prompt |
| 未編號 | Min／Max Depth | 最小／最大深度 | Min／Max Depth（最小／最大訊息深度） |
| 按鈕 | Save／Close | 儲存／關閉 | 儲存／關閉 |

## 6. 行為核對結果

### 6.1 通過，現有核心說明可保留

- Regex 是內建 extension，從 Extensions 面板進入。
- Flags 寫在 Find Regex 的 `/pattern/flags` 中；`g` 代表處理所有匹配。
- Affects 決定 User Input、AI Response、Slash Commands、World Info 或 Reasoning 等文字來源。
- World Info 需要 Alter Outgoing Prompt，或使用會直接改寫聊天內容的非 ephemeral 模式。
- Reasoning 是與 AI Response 不同的獨立來源；Affects 選 Reasoning 才會針對推理區塊。
- 兩個 Ephemerality 選項都不勾時會直接改寫聊天 JSONL，變更不可逆。
- Alter Chat Display、Alter Outgoing Prompt 及兩者都勾的效果與附錄表格一致。
- Test Mode 會即時顯示 Input／Output 對照。
- Min／Max Depth、Trim Out、Macros 與 Run On Edit 的說明符合官方文件。

### 6.2 已修正

1. **入口路徑**：改成圖片中的 Extensions → 正規表示式（Regex）主面板。
2. **主面板結構**：不再只寫一個新增按鈕與單一清單，加入 Global／Preset／Scoped 三個入口及三種清單。
3. **Scope 說明**：章名與表格加入 Preset，並把「Global／Scoped 兩個分頁」修正為同一面板中的不同清單。
4. **Ephemerality 翻譯**：說明圖片中的「僅修改系統提示詞」對應官方 Alter Outgoing Prompt。
5. **Disabled 差異**：區分編輯器內 Disabled 與主清單總開關；後者關閉後無法由 Quick Reply／STscript 觸發。
6. **除錯清單**：加入 Preset 清單、目前選取 preset，以及兩種停用狀態。

## 7. Phase 1 結論

文字與官方行為的核心方向正確，已修正會直接影響介面圖解讀的差異。版本基準已確認為 SillyTavern 1.18.0，並同步寫入 manifest 與 `/sillytavern` 頁首維護狀態；Phase 1 完成。
