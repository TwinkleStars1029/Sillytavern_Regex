# PROP-009：世界書 UI 教學開發計畫

建立日期：2026-08-22
狀態：已完成（2026-08-22）
範圍：酒館設定資訊架構、世界書設定指南、第 16～20 課 UI 教學、共用圖片資料與自動驗證

## 1. 背景

網站目前已有 20 課教材，其中第 16～20 課以世界書索引為主題，涵蓋世界書資料流、一般關鍵字、正規關鍵字（Regex Key）、附加篩選條件、掃描來源、遞迴與提示預算。

現有「酒館設定」頁面 `/sillytavern` 則只說明 Regex Extension，包括正規表示式面板、script 編輯器與測試模式。這造成兩個缺口：

1. 學生讀完世界書概念後，不一定知道實際欄位位於哪裡。
2. 「酒館設定」作為廣義導覽名稱，卻缺少世界書設定的完整操作參考。

本計畫採用「兩邊都放、深度不同、資料共用」的策略：

- 第 16～20 課負責在需要操作的當下，提供最小而足夠的 UI 指引。
- 酒館設定負責可獨立查閱的完整世界書設定指南。
- 截圖、版本資訊與欄位說明只保留一份權威資料，由兩種頁面共同使用。

## 2. 核心決策

### 2.1 教學責任分工

| 位置             | 主要責任               | 內容深度                                 |
| ---------------- | ---------------------- | ---------------------------------------- |
| 第 16～20 課     | 把當課概念接到實際欄位 | 只呈現本課必要畫面、設定值與驗證方法     |
| 世界書設定指南   | 完整操作與日後查詢     | 從入口、建置、欄位、測試到除錯的完整流程 |
| 世界書索引速查表 | 快速決策與檢核         | 不承擔 UI 導覽，只連到課程與設定指南     |

### 2.2 不新增第 21 課

世界書 UI 是第 16～20 課的操作層，不是新的 Regex 概念階段。課程總數維持 20 課，避免把同一主題拆成「先學概念、再另外學按鈕」兩條斷裂路線。

### 2.3 單一資料來源

延續現有 `content/sillytavern/interface-guide.ts` 的 manifest 模式，另建世界書 UI manifest。圖片 metadata、欄位名稱、解說、版本與課程對應只在 manifest 維護一次。

課程不得自行複製整段欄位說明。課內只引用 manifest 中的面板或單張圖片，再補上該課專屬的操作情境。

### 2.4 保留既有連結可用

`/sillytavern` 改為設定指南入口頁；現有 Regex 完整內容移至 `/sillytavern/regex`，新增世界書指南 `/sillytavern/world-info`。所有站內舊連結同步更新，舊的 `/sillytavern` 外部連結仍可抵達有效入口，不產生 404。

## 3. 目標與非目標

### 3.1 開發目標

- 建立能獨立完成基本世界書設定的繁體中文 UI 指南。
- 讓第 16～20 課的每個核心設定都有實際畫面可對照。
- 清楚區分 Regex Extension 與世界書 Regex Key 的操作位置。
- 支援桌機、手機、鍵盤、觸控、淺色與深色網站主題。
- 所有介面圖具備版本、替代文字、圖說、尺寸與來源核對日期。
- 將內容完整性、圖片資產與渲染結果納入自動驗證。

### 3.2 非目標

- 不重寫第 16～20 課的核心世界書理論。
- 不把世界書設定指南寫成所有 SillyTavern 功能的百科。
- 不承諾介面在所有歷史版本、翻譯與第三方主題中外觀一致。
- 不建立能直接修改使用者 SillyTavern 設定的互動工具。
- 不以本站 Playground 模擬 Optional Filter、遞迴、Budget 或完整 Prompt 注入結果。
- 不在沒有實際版本證據時猜測欄位名稱或操作結果。

## 4. 使用者路徑

### 4.1 從課程進入

```plain text
第 16～20 課概念
→ 查看當課 UI 區塊
→ 在 SillyTavern 完成該項設定
→ 需要完整欄位說明時前往世界書設定指南
→ 回到課內練習驗證設計
```

### 4.2 從酒館設定進入

```plain text
酒館設定首頁
→ 選擇「世界書設定指南」
→ 依操作流程建立條目
→ 需要理解索引設計時前往對應課程
→ 回到指南完成設定與除錯
```

### 4.3 從問題排查進入

```plain text
條目未啟用或未插入
→ 世界書除錯清單
→ 判斷是掃描、Key、Filter、Budget 或模型採用問題
→ 連到第 18、19 或 20 課補足觀念
```

## 5. 資訊架構與路由

### 5.1 調整後架構

```plain text
/sillytavern
├─ /sillytavern/regex
└─ /sillytavern/world-info
```

### 5.2 `/sillytavern` 設定首頁

頁面只負責選路，不重複兩份完整指南。至少包含：

- 「Regex Extension 設定指南」入口。
- 「世界書設定指南」入口。
- 一段簡短比較，說明兩者在生成流程中的位置。
- 介面圖片基準版本與非官方教學聲明。
- 從需求出發的選擇提示，例如「整理模型輸出」與「生成前提供背景資料」。

### 5.3 `/sillytavern/regex`

- 搬入目前 `/sillytavern` 的完整內容。
- 頁面標題、metadata 與 canonical 改為新路由。
- 保留現有介面圖、Test Mode、欄位說明與除錯清單。
- 頁首及頁尾加入世界書設定指南的交叉連結。

### 5.4 `/sillytavern/world-info`

建議章節：

1. 開始前：版本、備份、測試資料與適用範圍。
2. 認識世界書入口與世界書清單。
3. 建立或選擇一本世界書。
4. 建立第一筆條目。
5. 認識 Memo、Key、Optional Filter 與 Content。
6. 輸入一般 Key 與 Regex Key。
7. 設定 Scan Depth、Include Names 與其他匹配來源。
8. 設定插入位置(Position)、順序(Order)、預算與遞迴。
9. 驗證條目是否命中、是否插入 Prompt。
10. 條目沒有作用時的檢查清單。
11. 前往第 16～20 課理解設計原則。

## 6. 世界書 UI 圖片規劃

### 6.1 擷取原則

- 使用同一 SillyTavern 版本、繁體中文介面與深色主題。
- 優先沿用現有 Regex UI 圖片的版本；若世界書畫面只能由不同版本取得，必須建立獨立 capture profile，不能假裝同版。
- 圖片不得包含私人聊天、角色卡內容、API key、伺服器位址或其他識別資料。
- 測試世界書、條目名稱與內容使用專門建立的無敏感範例。
- 原圖先保留作核對，再輸出經隱私複查與壓縮的 WebP。
- 完整畫面用於設定指南；課程優先使用同圖的可讀裁切或單一欄位圖。
- 圖說描述教學目的，替代文字描述畫面與重要欄位，不以「上圖」「如下」作為唯一資訊。

### 6.2 最小圖片清單

| ID                            | 畫面             | 核心標示                                               | 主要使用位置           |
| ----------------------------- | ---------------- | ------------------------------------------------------ | ---------------------- |
| `world-info-entry`            | 找到世界書入口   | 世界書入口、目前世界書                                 | 第 16 課、完整指南     |
| `world-info-library`          | 世界書清單與管理 | 新增、選擇、匯入、匯出                                 | 完整指南               |
| `world-info-entry-overview`   | 單筆條目全貌     | Memo、Key、Content、啟用狀態                           | 第 16 課、完整指南     |
| `world-info-key-editor`       | 關鍵字區域       | 一般 Key、Regex Key 的輸入方式                         | 第 17 課、完整指南     |
| `world-info-optional-filter`  | 附加篩選條件     | Filter Key、AND ANY／AND ALL／NOT ANY 等邏輯           | 第 18 課、完整指南     |
| `world-info-scan-settings`    | 掃描與匹配來源   | Scan Depth、Include Names、Additional Matching Sources | 第 19 課、完整指南     |
| `world-info-insertion`        | 插入與排序       | 插入位置(Position)、順序(Order)、預算相關設定           | 第 20 課、完整指南     |
| `world-info-recursion`        | 遞迴設定         | Prevent further recursion、遞迴相關選項                | 第 20 課、完整指南     |
| `world-info-activation-debug` | 啟用或注入檢查   | 實際命中、插入或除錯證據                               | 第 19～20 課、完整指南 |

實際截圖前必須以目標版本核對欄位是否仍存在、位於條目或全域設定，以及繁體中文譯名。若多項設定同處一個畫面，可合併圖片，但不可為了減少張數而讓手機端無法閱讀。

### 6.3 資產命名

為減少現有 parser 與 validator 的改動，第一版圖片維持在：

```plain text
public/images/sillytavern/05-world-info-entry.webp
public/images/sillytavern/06-world-info-library.webp
...
```

若後續決定改用 `public/images/sillytavern/world-info/` 子目錄，必須同時擴充 `lib/content/setup-screenshot.ts` 的允許路徑、資產掃描與路徑穿越測試，不可只修改圖片位置。

## 7. 第 16～20 課整合矩陣

| 課程     | 應加入的 UI            | 課內操作成果                                        | 不在本課展開          |
| -------- | ---------------------- | --------------------------------------------------- | --------------------- |
| 第 16 課 | 世界書入口、條目全貌   | 找到 Memo、Key、Content，建立世界書資料流畫面地圖   | Filter 細節、遞迴細節 |
| 第 17 課 | Key 編輯區             | 貼入第一個 `/pattern/flags`，確認世界書沒有 Replace | 掃描來源、Budget      |
| 第 18 課 | Optional Filter 區     | 建立 Primary Key 與第二層語境條件                   | 完整條目管理          |
| 第 19 課 | Scan Depth 與匹配來源  | 沿掃描來源、深度、Key、條件、預算進行除錯           | 多條目索引設計        |
| 第 20 課 | 插入、排序、遞迴與預算 | 完成多條目責任卡與整合測試                          | 再次逐欄介紹 Key      |

### 7.1 課內 UI 區塊格式

每個 UI 區塊固定回答：

1. **在哪裡**：從哪個入口進入、欄位位於哪個區域。
2. **本課填什麼**：以當課案例提供明確設定值。
3. **如何驗證**：說明應觀察命中、插入或反例中的哪一種結果。
4. **去哪裡查完整說明**：連至 `/sillytavern/world-info` 的對應錨點。

課內 UI 說明不超前教授下一課概念。單課原則上使用一至三張必要圖片；若超過三張，應先檢查是否把完整指南複製進課程。

## 8. 內容與元件設計

### 8.1 新增 manifest

預計新增：

```plain text
content/sillytavern/world-info-interface-guide.ts
```

建議資料欄位：

```ts
interface WorldInfoInterfacePanel {
  id: string;
  number: string;
  title: string;
  outcome: string;
  lessons: string[];
  screenshot: SetupScreenshotBlock;
  callouts: Array<{
    label: string;
    description: string;
  }>;
}
```

另建立世界書 capture profile，至少記錄：

- `version`
- `versionNote`
- `addedAt`
- `verifiedAt`
- `interfaceLanguage`
- `theme`

若與現有 Regex capture profile 完全相同，可以抽出共用 profile；若證據不同，則各自保存，避免錯誤合併。

### 8.2 Markdown blocks

建議擴充 `MarkdownLesson` 支援：

```plain text
world-info-ui-guide
world-info-ui-panel
sillytavern-shot
```

- `world-info-ui-guide`：在完整指南渲染全部面板。
- `world-info-ui-panel`：依穩定 panel ID 在課程渲染單一面板，不把 metadata 複製進 Markdown。
- `sillytavern-shot`：保留給不屬於面板、只需單張呈現的畫面。

`world-info-ui-panel` 必須採白名單 ID parser。無效 ID 退回一般 code block或顯示明確的內容開發錯誤，不接受任意路徑、HTML 或外部 URL。

### 8.3 元件

預計新增或抽象化：

```plain text
components/content/SillyTavernWorldInfoGuide.tsx
components/content/SillyTavernInterfacePanel.tsx（視重複程度決定）
```

優先重用現有：

- `SetupScreenshot`
- `<figure>`／`<figcaption>` 結構
- 原生 `<details>`／`<summary>`
- `withBasePath`
- 既有圖片樣式與 focus 樣式

只有 Regex 與世界書面板確實出現相同 JSX 結構時，才抽出共用元件；不為了形式一致過早建立難以閱讀的通用 schema。

## 9. 預計檔案變更

### 9.1 新增檔案

```plain text
app/sillytavern/regex/page.tsx
app/sillytavern/world-info/page.tsx
content/course/附錄-在SillyTavern設定世界書.md
content/sillytavern/world-info-interface-guide.ts
components/content/SillyTavernWorldInfoGuide.tsx
lib/content/world-info-interface-panel.ts
scripts/validate-world-info-guide.ts
tests/unit/world-info-interface-guide.test.ts
public/images/sillytavern/05-world-info-*.webp
```

最終檔名可依實作拆分調整，但「內容、manifest、渲染、parser、驗證、測試、資產」六種責任不可全部塞進單一檔案。

### 9.2 修改檔案

```plain text
app/sillytavern/page.tsx
app/sitemap.ts
components/content/MarkdownLesson.tsx
lib/content/course-documents.ts
lib/content/setup-screenshot.ts（僅在路徑規則需要時）
content/course/ch15.md
content/course/ch16.md
content/course/ch17.md
content/course/ch18.md
content/course/ch19.md
content/course/ch20.md
content/course/16~20課的世界書索引速查表.md
content/course/README.md
components/common/SiteHeader.tsx（僅在導覽文字需要調整時）
scripts/validate-sillytavern-guide.ts
package.json
README.md
README.zh-TW.md
tests/rendered-html.test.mjs
tests/production-smoke.test.mjs
tests/e2e/learning-flow.test.mjs
```

### 9.3 既有附錄處理

現有 `content/course/附錄-在SillyTavern掛上規則.md` 保留作為 Regex Extension 指南來源。`lib/content/course-documents.ts` 將匯出：

- Regex 設定文件。
- 世界書設定文件。

若為避免破壞既有 import 而暫時保留 `appendixDocument`，應加上更明確的新名稱並逐步遷移，不讓未來開發者猜測 `appendixDocument` 指哪一份附錄。

## 10. 分階段開發

## Phase 0：介面與內容核對

### 任務

- [x] 確認可用的 SillyTavern 版本、release 或 commit。
- [x] 確認繁體中文欄位名稱與英文原名。
- [x] 判斷各設定屬於條目層、世界書層或全域層。
- [x] 逐項核對第 16～20 課目前描述與實際 UI。
- [x] 列出官方文件可確認與只能由實機確認的項目。
- [x] 建立無敏感資料的示範世界書與測試對話。
- [x] 凍結最小截圖清單與每張圖的教學目的。

### 交付物

- 介面核對報告。
- 確認後的截圖清單。
- 欄位名稱對照表。
- 需要修正文句的課程清單。

### 完成條件

所有計畫中的 UI 欄位都有版本證據；沒有以記憶或舊畫面補齊的欄位。

## Phase 1：資料契約與渲染基礎

### 任務

- [x] 建立世界書 capture profile 與 interface manifest。
- [x] 建立單一 panel ID parser。
- [x] 建立完整指南與課內單一面板元件。
- [x] 擴充 `MarkdownLesson` 的白名單 block。
- [x] 重用或補足響應式、鍵盤與觸控樣式。
- [x] 建立 manifest 與 parser 單元測試。
- [x] 建立 validator；最終整合狀態為 active。

### 交付物

- 型別與 manifest。
- 可渲染的 placeholder 面板。
- 自動驗證與單元測試。

### 完成條件

內容層能以穩定 ID 引用面板；不需要在五堂課重複圖片 metadata。

## Phase 2：圖片處理與資產驗證

### 任務

- [x] 擷取原始畫面並完成隱私複查。
- [x] 依教學重點裁切，不遮住必要上下文。
- [x] 轉換為 WebP，記錄實際寬高。
- [x] 撰寫 alt、caption、outcome 與 callouts。
- [x] 確認 320、390 與 1280 px 閱讀性。
- [x] 設定單圖及總圖片預算。
- [x] 驗證不存在未引用圖片、錯誤格式與 manifest 尺寸不一致。

### 交付物

- 最終 WebP 資產。
- 完整 manifest 內容。
- 圖片處理與隱私檢查報告。

### 完成條件

每張圖片都能回答一項明確操作問題，且在手機上不需依賴無法閱讀的細字理解教學。

## Phase 3：酒館設定路由與完整指南

### 任務

- [x] 將 `/sillytavern` 改為設定入口頁。
- [x] 建立 `/sillytavern/regex` 並搬入現有完整內容。
- [x] 建立 `/sillytavern/world-info`。
- [x] 完成世界書附錄正文與完整 UI guide block。
- [x] 更新 metadata、canonical、sitemap 與站內連結。
- [x] 建立 Regex 與世界書指南雙向連結。
- [x] 檢查 GitHub Pages base path 下的圖片與錨點。

### 交付物

- 三個有效設定路由。
- 可獨立使用的世界書設定指南。
- 路由與連結驗證。

### 完成條件

第一次接觸世界書的使用者，只依完整指南即可建立一筆測試條目並知道如何檢查結果。

## Phase 4：第 16～20 課整合

### 任務

- [x] 第 16 課加入入口與條目全貌。
- [x] 第 17 課加入一般 Key／Regex Key 輸入區。
- [x] 第 18 課加入 Optional Filter。
- [x] 第 19 課加入掃描來源與深度。
- [x] 第 20 課加入插入、排序、預算與遞迴。
- [x] 每個區塊補上「在哪裡／填什麼／如何驗證」。
- [x] 每課連到完整指南的精確錨點。
- [x] 完整指南連回對應課程，而非只連課程首頁。
- [x] 更新第 15 課銜接、世界書速查表與課程 README。
- [x] 稽核課內 UI 沒有搶走概念教學主線。

### 交付物

- 五堂具備即時 UI 指引的課程。
- 課程與設定指南雙向導覽。

### 完成條件

學生不離開當課即可找到並完成該課必要設定；需要完整說明時可一步抵達正確指南段落。

## Phase 5：品質驗收與發布

### 任務

- [x] 執行格式、lint、型別與內容驗證。
- [x] 執行世界書課程與酒館設定專用 validator。
- [x] 執行單元、rendered HTML、production smoke 與 E2E。
- [x] 執行 production build 與 GitHub Pages audit。
- [x] 檢查桌機、390 px、320 px、淺色、深色與大字級。
- [x] 檢查鍵盤 focus、`details` 展開、原圖連結與 44 px 觸控目標。
- [x] 檢查圖片替代文字不與 caption 機械重複。
- [x] 檢查所有舊 `/sillytavern` 站內連結都已遷移到正確目的地。
- [x] 更新 README、網站地圖、變更記錄與發布檢查表。

### 建議驗證命令

```powershell
npm run format:check
npm run lint
npm run typecheck
npm run validate:sillytavern
npm run validate:world-info
npm run test
npm run build
npm run audit:github-pages
```

實際 script 名稱以 `package.json` 最終整合為準；新增命令應納入既有 `npm run quality`，不得成為只有文件記得執行的孤立檢查。

### 完成條件

所有自動檢查通過，視覺與鍵盤驗收無阻斷問題，且正式輸出沒有破圖、失效錨點或錯誤 canonical。

## 11. 自動驗證規格

### 11.1 Manifest

- panel ID、編號與圖片路徑唯一。
- 標題、outcome、課程對應與 callouts 不得為空。
- 課程 ID 只能引用已發布的第 16～20 課。
- 所有圖片符合 `SetupScreenshotBlock`。
- capture profile 包含版本或明確的未知原因。

### 11.2 Markdown

- 完整指南只能有一個 `world-info-ui-guide` block。
- 課程中的 `world-info-ui-panel` ID 必須存在。
- 每個必要面板至少被完整指南引用一次。
- 第 16～20 課不得引用與課程矩陣不符的面板，除非 validator 白名單明確更新。
- 世界書附錄與課程中的 UI 名稱採「繁體中文(English)」統一格式。

### 11.3 圖片

- 只允許本站白名單路徑與 WebP。
- 實際格式、寬高與 manifest 一致。
- 單張與總檔案大小不超過預算。
- `public/images/sillytavern` 不得存在未引用的 WebP。
- 不允許外部圖片、路徑穿越或空白替代文字。

### 11.4 路由與連結

- `/sillytavern`、`/sillytavern/regex`、`/sillytavern/world-info` 均可預渲染。
- sitemap 包含三個路由。
- 課程與完整指南的精確錨點存在。
- GitHub Pages base path 後圖片與內部連結仍可使用。

## 12. 驗收情境

### 情境 A：第一次建立 Regex Key

1. 從第 17 課看到 Key 編輯區。
2. 找到世界書中的正確欄位。
3. 貼入 `/pattern/flags`。
4. 不尋找不存在的 Replace 欄位。
5. 使用正例與反例確認索引責任。

### 情境 B：Playground 命中但世界書沒有反應

1. 從第 19 課或完整指南進入除錯流程。
2. 依序檢查掃描來源、Scan Depth、Key、Filter 與 Budget。
3. 分辨「Key 沒命中」「條目沒插入」與「模型沒採用」。

### 情境 C：多條目互相觸發

1. 從第 20 課找到遞迴、停止與排序設定。
2. 記錄允許的觸發方向。
3. 驗證 Prevent further recursion 或相應停止條件。
4. 在多筆同時命中時檢查預算與插入順序。

### 情境 D：只想查欄位位置

1. 從主要導覽進入「酒館設定」。
2. 選擇世界書設定指南。
3. 由目錄直接抵達欄位段落，不必翻完第 16～20 課。

### 情境 E：手機閱讀

1. 在 320 px 與 390 px 寬度開啟指南及課程。
2. 圖片、caption、callouts 與原尺寸連結不橫向溢出。
3. 使用者能展開單一面板，不被一次載入的長說明淹沒。

## 13. 風險與對策

| 風險                         | 影響                            | 對策                                                 |
| ---------------------------- | ------------------------------- | ---------------------------------------------------- |
| SillyTavern UI 快速變動      | 圖片位置或翻譯過時              | 顯示版本與核對日期；保留英文原名；以功能而非座標描述 |
| 課程與指南內容重複           | 更新後說法分歧                  | manifest 單一資料來源；課內只寫情境與操作成果        |
| 圖片太多、頁面過長           | 手機難讀、載入成本上升          | 完整圖與裁切圖分工；原生 lazy loading；設定圖片預算  |
| 截圖洩露私人資料             | 發布風險                        | 使用專用示範世界書；Phase 2 強制隱私複查             |
| UI 名稱與課程術語不一致      | 學生找不到欄位                  | 建立中英對照表；validator 檢查中文優先格式           |
| `/sillytavern` 改為入口頁    | 舊使用者多一步才能到 Regex 指南 | 首頁清楚分流；更新所有站內深連結；保留入口有效       |
| 過度抽象共用元件             | schema 難懂、維護成本增加       | 先以世界書專用 manifest 完成；確認重複後再抽共用層   |
| 把 Key 命中當成 Content 插入 | 教學產生錯誤心智模型            | 所有操作與除錯段落維持三階段結果區分                 |

## 14. 回復策略

若新路由或指南在發布前無法通過驗收：

1. 保留原 `/sillytavern` Regex 完整頁，不啟用入口頁切換。
2. 暫不在第 16～20 課插入尚未核對的世界書圖片。
3. 可保留未被正式路由引用的元件與 manifest 開發，但 validator 必須明確處於 `integration pending`，且 production 不得引用不存在的圖片。
4. 不刪除既有 Regex 圖片、附錄與測試。
5. 只有完整指南、路由、圖片與課程連結一起通過後，才切換正式資訊架構。

## 15. Definition of Done

本計畫只有在以下條件全部完成後才視為交付：

- [x] `/sillytavern` 能清楚分流 Regex Extension 與世界書設定。
- [x] `/sillytavern/regex` 保留現有 Regex 指南全部能力。
- [x] `/sillytavern/world-info` 可獨立完成第一筆世界書條目設定與基本除錯。
- [x] 第 16～20 課各自具備必要而不重複的 UI 指引。
- [x] 課程與指南共用同一份世界書 UI manifest。
- [x] 所有介面圖都有版本、核對日期、alt、caption 與實際尺寸。
- [x] UI 名稱與實際目標版本核對完成。
- [x] 課程、指南、速查表與設定首頁互相連結。
- [x] 自動驗證涵蓋 manifest、Markdown、圖片、路由與錨點。
- [x] 桌機、手機、淺色、深色、鍵盤與觸控驗收通過。
- [x] `npm run quality`、production build 與 GitHub Pages audit 通過。
- [x] README、網站地圖、變更記錄與發布檢查表完成更新。

## 16. 建議開發順序摘要

```plain text
先核對版本與欄位
→ 建立世界書 manifest 與渲染基礎
→ 處理並驗證圖片
→ 完成世界書完整指南
→ 重整酒館設定路由
→ 嵌入第 16～20 課
→ 執行內容、視覺、路由與發布驗收
```

這個順序確保課程引用的是已核對、可維護的 UI 資料，而不是先把截圖散落到五堂課後，再反向整理重複內容。
