# PROP-009 Phase 0：世界書介面核對報告

完成日期：2026-08-22

## 1. 結論

世界書 UI 教學以 SillyTavern `1.18.0`、tag `51ad27f`、繁體中文、深色主題為圖片與欄位核對基準。官方 World Info 文件、1.18.0 原始碼、繁中 locale 與隔離實機畫面已完成交叉核對，可以進入資料契約、圖片處理與頁面整合。

本階段使用全新本機測試資料：使用者角色名稱為「玩家」、世界書名稱為「Regex Tavern 教學」、條目為「佐助人物設定」。畫面不含真實聊天、角色卡、API key、連線資料或個人識別資訊。

## 2. 核對來源

- [SillyTavern 官方 World Info 文件](https://docs.sillytavern.app/usage/core-concepts/worldinfo/)
- [SillyTavern 1.18.0 tag](https://github.com/SillyTavern/SillyTavern/releases/tag/1.18.0)
- `public/index.html`：世界書面板與條目欄位結構。
- `public/scripts/world-info.js`：Key、Filter、Budget 與遞迴行為。
- `public/locales/zh-tw.json`：繁體中文 UI 名稱。
- 本機隔離執行的 SillyTavern 1.18.0 實際畫面。

## 3. 名稱核對

| 課程名稱 | 1.18.0 繁中 UI | 英文原名 | 使用原則 |
| --- | --- | --- | --- |
| 世界書 | 世界資訊；世界／知識書 | World Info; Worlds/Lorebooks | 課程保留「世界書」，第一次出現時對照 UI 名稱 |
| 主要關鍵字 | 主要關鍵字 | Primary Keywords | 課程可簡稱 Primary Key |
| 附加篩選條件 | 選填過濾器 | Optional Filter | UI 教學使用畫面名稱，正文保留既有術語 |
| 掃描深度 | 掃描深度 | Scan Depth | 名稱一致 |
| 提示預算 | 上下文百分比、預算上限 | Context %, Budget Cap | 指出兩個欄位共同限制世界書空間 |
| 包含名稱 | 包含名稱 | Include Names | 名稱一致 |
| 遞迴掃描 | 遞迴掃描 | Recursive Scan | 名稱一致 |
| 阻止後續遞迴 | 防止進一步遞迴 | Prevent further recursion | UI 教學保留實際翻譯與英文名稱 |
| 額外匹配來源 | 額外匹配來源 | Additional matching sources | 名稱一致 |
| 插入位置／順序 | 位置、順序 | Insertion Position, Order | 條目摘要列中設定 |

## 4. 實機確認的主要區域

### 4.1 世界書入口與管理

- 上方工具列的「世界資訊(World Info)」圖示開啟「世界／知識書(Worlds/Lorebooks)」面板。
- 面板可選擇所有聊天啟用中的世界書。
- 可建立、選擇、匯入、匯出、重新命名、複製與刪除世界書。
- 選定世界書後可新增、展開、收合、搜尋與排序條目。

### 4.2 條目核心欄位

- 標題／備註(Memo/Title)。
- 主要關鍵字(Primary Keywords)。
- 邏輯(Logic)：AND ANY、AND ALL、NOT ALL、NOT ANY。
- 選填過濾器(Optional Filter)。
- 內容(Content)。
- 條目層掃描深度(Scan Depth)覆寫。
- 區分大小寫、完整單字與群組評分的條目層覆寫。

### 4.3 全域啟動設定

- 掃描深度(Scan Depth)。
- 上下文百分比(Context %)。
- 預算上限(Budget Cap)。
- 最小啟動次數(Min Activations)與最大深度(Max Depth)。
- 最大遞迴步數(Max Recursion Steps)。
- 插入策略(Insertion Strategy)。
- 包含名稱(Include Names)、遞迴掃描(Recursive Scan)、區分大小寫(Case Sensitive)、完整單字(Match Whole Words)、群組評分與溢位警告。

### 4.4 遞迴與額外來源

- 不可遞迴(Exclude from recursion)。
- 防止進一步遞迴(Prevent further recursion)。
- 延遲遞迴(Delay until recursion)。
- 額外匹配來源包含角色描述、角色個性、場景設想、使用者角色描述、角色備註與創作者備註。

## 5. 與課程內容的核對結果

第 16～20 課的核心資料流與 1.18.0 行為一致：

```plain text
掃描來源
→ Primary Key
→ Optional Filter 與其他條件
→ 預算、順序(Order)與插入位置(Position)
→ Content 插入 Prompt
→ 模型生成回覆
```

需要在 UI 教學中特別標示的差異：

1. 課程統稱「世界書」，1.18.0 繁中 UI 同時使用「世界資訊」與「世界／知識書」。
2. 課程術語「附加篩選條件」在 UI 顯示為「選填過濾器」。
3. `Match Whole Words` 在 1.18.0 繁中 UI 顯示「完全配對」，中文課程必須繼續提醒此設定不適合直接套用中文單字邊界。
4. 全域 `Scan Depth` 可被條目層設定覆寫，除錯時要檢查兩處。
5. `Min Activations` 與 `Max Recursion Steps` 互斥，不能在教材中描述為可同時依賴的兩個限制。
6. Key 輸入支援純文字模式與 fancy mode；Regex Key 使用完整 `/pattern/flags`，沒有 Replace 欄位。

## 6. 截圖成果

| 來源 | 正式資產 | 用途 |
| --- | --- | --- |
| `assets/source/sillytavern/5.png` | `05-world-info-overview.webp` | 世界書入口、選擇與管理 |
| `assets/source/sillytavern/6.png` | `06-world-info-entry-overview.webp` | 條目、Key、Filter、Content 與遞迴總覽 |
| `assets/source/sillytavern/7.png` | `07-world-info-activation-settings.webp` | 全域掃描、預算與遞迴設定 |
| `assets/source/sillytavern/8.png` | `08-world-info-content-recursion.webp` | Content、群組與遞迴責任 |
| `assets/source/sillytavern/9.png` | `09-world-info-matching-sources.webp` | 額外匹配來源 |

正式圖片採 WebP；來源畫面先保留作後續版本與裁切核對。圖片 metadata、alt、caption 與 callouts 由世界書 UI manifest 統一維護。

## 7. Phase 1 入口條件

- 目標版本與 commit 已固定。
- 官方文件、原始碼、翻譯與實機畫面已核對。
- 最小圖片清單已從九張收斂為五張共用圖片。
- 介面名稱差異與課程風險已列出。
- 所有圖片使用無敏感資料的隔離測試內容。

Phase 1 可開始建立 manifest、白名單 panel parser、共用 React 元件與自動驗證。
