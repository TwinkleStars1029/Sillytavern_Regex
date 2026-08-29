# PROP-006：酒館設定補圖與說明調整規劃

規劃日期：2026-08-10
最後調整：2026-08-15（納入三張已準備的介面導覽圖）
狀態：Phase 3 已完成，待 Phase 4 內容重排

Phase 1 核對結果：[`PROP-006_Phase-1_介面核對報告.md`](PROP-006_Phase-1_介面核對報告.md)

## 1. 目的

讓第一次使用 SillyTavern Regex 的讀者，能依畫面完成以下任務，而不必只靠欄位名稱猜測介面位置：

1. 找到 Regex 擴充面板。
2. 判斷要建立 Global 或 Scoped script。
3. 正確填入 Name、Find Regex 與 Replace With。
4. 設定 Affects 與 Ephemerality。
5. 使用 Test Mode 驗證 Input／Output。
6. 儲存、啟用並調整多條規則的順序。

本工作只補強「如何在介面完成設定」，不重寫第 1～15 課的 Regex 教學，也不提供可直接匯入的設定檔。

## 2. 現況盤點

- `/sillytavern` 由 `content/course/附錄-在SillyTavern掛上規則.md` 經 `MarkdownLesson` 渲染。
- 附錄已有十節完整文字，涵蓋 Regex 面板、欄位、Flags、Affects、Ephemerality、Global／Scoped、排序、進階選項、建議預設與除錯。
- `public` 目前沒有 SillyTavern 操作截圖。
- 現有 Markdown 支援一般圖片，但尚未提供教學截圖需要的 caption、固定尺寸、版本資料及 GitHub Pages base path 保證。
- 介面名稱與位置可能隨 SillyTavern 版本變動，因此圖片必須有版本與核對日期，文字則優先描述功能，不綁死單一翻譯。
- 2026-08-15 以 1280 × 720 瀏覽器實際檢視：正文寬度為 820 px、頁面高度約 8,617 px，現有 10 個主要設定章節，但沒有顯示頁內導覽。三張長圖若全部直接展開，預估會再增加約 3,000 px 的閱讀長度。

官方核對來源：

- [SillyTavern Regex extension](https://docs.sillytavern.app/extensions/regex/)
- [SillyTavern Reasoning](https://docs.sillytavern.app/usage/prompts/reasoning/)

## 3. 已決定的範圍

### 3.1 已準備的介面導覽圖（3 張）

三張來源圖目前位於 repository 根目錄的 `1.png`、`2.png`、`3.png`。實作時保留原圖作為處理來源，網站使用重新命名、最佳化後的 WebP。

| 來源 | 網站檔名 | 用途 | 已涵蓋的原規劃畫面 |
| --- | --- | --- | --- |
| `1.png` | `01-find-regex-area.webp` | 從酒館主介面找到 Extensions 與 Regex 區域 | 原圖 01 |
| `2.png` | `02-regex-panel-overview.webp` | 認識新增工具、Debugger、Preset、Global／Preset／Scoped 清單與 script 操作 | 原圖 02、06 |
| `3.png` | `03-regex-editor-overview.webp` | 認識單條 script 的核心欄位、Affects、其他選項、巨集模式與 Ephemerality | 原圖 03、04、07 |

三張圖應組成獨立的「SillyTavern Regex 介面介紹」，而不是分散到十個設定章節：

1. 圖 1 先回答「Regex 在哪裡」。
2. 圖 2 再回答「主面板有哪些區域」。
3. 圖 3 最後回答「打開一條 script 後每個欄位在哪裡」。
4. 後面的實作步驟只引用圖號與標號，不重複插入完整圖片。

### 3.2 專區呈現方式

三張圖不適合在 820 px 寬的長頁面中連續完整展開，也不適合縮成三欄縮圖。介面介紹採三個原生 `<details>` 展開面板：

1. **找到 Regex 區域**：圖 1，預設展開。
2. **Regex 主面板介紹**：圖 2，預設收合。
3. **Regex script 編輯器介紹**：圖 3，預設收合。

每個面板包含：

- `summary`：編號、標題與一句「看完會知道什麼」。
- 完整圖片與「查看原尺寸」連結。
- 圖片 caption。
- 與圖片標號一致的文字解說；讀者即使不看圖也能理解欄位用途。
- 下一步的頁內連結，例如從圖 3 前往「跟著建立第一條規則」。

使用原生 `<details>` 而非自製分頁或 lightbox，原因是：不需額外 JavaScript、鍵盤可操作、窄螢幕一次只展開需要的內容，也能避免三張長圖同時把設定流程推到頁面很後面。

### 3.3 編號解說清單

每張圖後面必須緊接可閱讀的文字清單。圖片編號是定位輔助，定義仍以正文為準。

#### 圖 1：找到 Regex 區域

- ① Extensions／擴充功能入口。
- ② 展開「正規表示式」後顯示的 Regex 主面板。

#### 圖 2：Regex 主面板

- ① 新增 Global、Preset 或 Scoped script 的三個入口；初學主線只先介紹 Global／Scoped，Preset 放到進階說明。
- ② 匯入 script。
- ③ 批次編輯。
- ④ Debugger。
- ⑤ Regex Presets 管理區。
- ⑥ Global scripts：適用所有角色，資料儲存在本機。
- ⑦ Preset Scripts：只隨目前 preset 啟用的 script。
- ⑧ Scoped scripts：只適用目前角色，資料儲存在角色卡。

#### 圖 3：Regex script 編輯器

- ① Script Name。
- ② Find Regex；圖中同時示範 `/pattern/g`。
- ③ Replace With；圖中灰字是 placeholder，不是已填入的替換內容。Replace 留空代表刪除匹配內容。
- ④ Trim Out。
- ⑤ Affects；圖中選擇 AI 輸出。
- ⑥ Disabled、Run On Edit 等其他選項。
- ⑦ Macros／巨集替換模式。
- ⑧ Ephemerality／暫時性；圖中只修改聊天顯示。
- 圖中另可看見 Test Mode 入口與 Min／Max Depth，但 Test Mode 的實際 Input／Output 另用一張操作圖說明。

### 3.4 尚需補拍的操作圖（1 張）

| 檔名 | 畫面與任務 | 必須看得見 |
| --- | --- | --- |
| `04-test-mode.webp` | 展開 Test Mode，用 Input／Output 驗證規則 | Test Mode、代表性 Input、轉換後 Output，以及可判斷測試成功的狀態 |

這張圖補足「介面在哪裡」與「實際測試結果」的差距。圖 3 只有 Test Mode 按鈕，不能取代展開後的操作畫面。

### 3.5 可選衍生裁切圖

圖 2、圖 3 是直式總覽，在 390 px／320 px 螢幕縮放後，介面小字可能難以閱讀。實作時先測試原圖連結與編號清單是否足夠；若仍不清楚，可由同一來源圖額外輸出下列裁切，不需重新拍攝：

- `02a-create-and-tools.webp`：圖 2 上半部的新增、匯入、批次與 Debugger。
- `02b-script-lists.webp`：圖 2 下半部的三種 script 清單。
- `03a-core-fields.webp`：圖 3 上半部的 Name、Find、Replace、Trim Out。
- `03b-target-and-behavior.webp`：圖 3 下半部的 Affects、其他選項、巨集模式與 Ephemerality。

裁切圖只在對應操作段落使用；桌面介面地圖仍保留完整圖。Min／Max Depth、Run On Edit、Macros 等進階選項直接沿用圖 3 或 `03b-target-and-behavior.webp`，不再另拍一張重複畫面。

### 3.6 不納入首版

- API 金鑰、模型連線或聊天內容。
- 自訂 CSS 編輯器完整教學。
- Import／Export 的逐步操作。
- 不同主題、不同翻譯各拍一套圖；本批圖採繁體中文 UI，正文第一次出現時對照官方英文名稱。
- 直接複製官方文件圖片；首版使用專案自行擷取、可控且不含個資的畫面。

## 4. 版本與擷取規格

### 4.1 版本鎖定

- 實作開始時確認三張來源圖所使用的 SillyTavern 版本；若再補拍 Test Mode，必須使用相同版本、語言與主題。
- 在頁首維護狀態與圖片 manifest 同時記錄：版本號、擷取日期、介面語言、主題。
- 文件不把版本號寫進每一段正文；讀者只需在頁首先看到一次版本基準。
- 若版本無法可靠取得，標記 commit／release 日期，不猜測版本號。

### 4.2 安全與隱私

- 使用空白測試環境或全新設定檔擷取。
- 不得出現 API key、伺服器地址、帳號、真實聊天、角色私密資料或本機路徑。
- 示範內容固定使用本教材的 `<story>` 測試資料。
- 擷取後仍須以人工放大檢查一次，不只依賴裁切遮掉敏感資訊。

### 4.3 圖片格式

- 網站提交 WebP；使用 lossless 或高品質設定，確保介面小字清楚。
- 最長邊建議 1440～1600 px，保留高 DPI，但不得依賴圖片內極小文字傳達必要資訊。
- 每張目標不超過 400 KB；四張必要圖片目標不超過 1.6 MB。
- 不拉伸圖片；記錄原始寬高，避免頁面載入時位移。
- 網站檔案放在 `public/images/sillytavern/`，使用固定語意檔名，不在檔名寫易過期版本號。根目錄的 `1.png`、`2.png`、`3.png` 在 WebP 驗收後移到非公開來源資產位置或移除，不能以無語意檔名留在根目錄。

### 4.4 標註原則

- 優先用適當裁切與相鄰文字解說，避免在圖上畫大量箭頭。
- 必須標註時使用編號，並在 caption 以同一編號解釋；不可只靠紅色或其他顏色辨識。
- 不修改欄位文字或拼接成不存在的介面。

## 5. 內容重排

目前附錄按十個功能平鋪，補圖後改成下列六個主要區域：

1. **開始前**：這一頁能完成什麼、版本、非官方聲明與備份提醒。
2. **SillyTavern Regex 介面介紹**：專用 UI 區塊，使用三個展開面板呈現圖 1～3。
3. **五分鐘建立第一條規則**：先顯示「本課程建議預設」，再帶讀者完成選 scope、新增 script、填 Name／Find／Replace／Flags、設定 Affects／Ephemerality、Test Mode、儲存與啟用。
4. **重要設定為什麼這樣選**：保留 Affects、Ephemerality、Global／Preset／Scoped 與執行順序的詳細原理。
5. **進階選項**：Min／Max Depth、Run On Edit、Disabled、Trim Out、Macros、Import／Export。
6. **規則沒作用時**：維持檢查清單，但順序改成與「五分鐘建立第一條規則」一致。

頁首維護狀態之後新增精簡頁內導覽：

- 認識介面
- 跟著設定
- 理解重要設定
- 排除問題

不顯示所有小標題，避免頁內導覽本身變成另一份長清單。

### 5.1 現有章節搬移方式

| 現有內容 | 調整後位置 |
| --- | --- |
| 一、先找到 Regex 擴充 | 介面介紹圖 1；操作句移到「五分鐘建立第一條規則」開頭 |
| 二、新增一條規則、三、Flags | 合併為「填入核心欄位」步驟；介面位置引用圖 3，正文只教填什麼 |
| 四、Affects、五、Ephemerality | 快速建議放在操作步驟，完整解釋移到「重要設定」 |
| 六、Global 還是 Scoped | 選擇建議放在第一個操作步驟，完整差異加入 Preset 後移到「重要設定」 |
| 七、執行順序 | 操作區先教如何拖曳；規則相依原理保留在「重要設定」 |
| 八、其他選項 | 移入「進階選項」，預設不打斷初學主線 |
| 九、建議預設 | 前移到「五分鐘建立第一條規則」頂端，作為可直接照抄的快速卡 |
| 十、檢查清單 | 保留在頁尾，項目順序與實作步驟一致 |

重排時不刪除已核對正確的核心說明，只消除重複內容、把警告放到實際會做出選擇的步驟旁。

## 6. 技術實作方式

### 6.1 專用介面介紹元件

新增 `SillyTavernInterfaceGuide.tsx`，由三筆圖片資料渲染一個具標題、說明與三個 `<details>` 的完整專區。元件負責：

- 圖片、caption、原尺寸連結與編號解說。
- 第一個面板預設展開，其他面板預設收合。
- `summary` 的 hover、focus、展開狀態與觸控尺寸。
- 圖片 base path、固定尺寸、lazy loading 與 responsive 顯示。
- 每個面板與後續操作章節的穩定 anchor。

在附錄 Markdown 的開場說明後插入一個 `sillytavern-ui-guide` fenced block，由 `MarkdownLesson` 渲染專用元件。這能讓介面介紹出現在正確的閱讀位置，又不必把整份附錄改寫成 TSX。

### 6.2 單張教學截圖 block

沿用 `regex-rule`、`playground-test` 的 fenced block 架構，新增 `sillytavern-shot`：

````text
```sillytavern-shot
src: /images/sillytavern/04-test-mode.webp
alt: Test Mode 展開後顯示測試輸入與 Regex 轉換結果
caption: 圖 4：正式使用前，先用 Test Mode 比對 Input 與 Output。
width: 1440
height: 900
```
````

需要新增：

- `components/content/SetupScreenshot.tsx`：輸出 `figure`、圖片與 `figcaption`，支援點開原圖。
- `lib/content/setup-screenshot.ts`：解析並驗證 src、alt、caption、width、height。
- `MarkdownLesson.tsx`：辨識 `sillytavern-shot`。
- `app/globals.css`：圖片邊框、caption、深色模式、窄螢幕與 focus 樣式。

元件必須：

- 對本機圖片套用 `withBasePath`，確保 GitHub Pages 子路徑正確。
- 輸出固定 width／height、`loading="lazy"` 與 `decoding="async"`。
- alt 描述畫面；caption 說明這張圖在步驟中的用途，兩者不逐字重複。
- 放大連結可用鍵盤操作，focus 清楚，不依賴 JavaScript lightbox。

單張 `sillytavern-shot` 保留給 Test Mode 與必要的行動版裁切，不拿來拼出介面介紹專區。

### 6.3 驗證器

新增內容驗證，至少檢查：

- 每個截圖 block 都有 src、alt、caption、正整數尺寸。
- src 僅允許 `/images/sillytavern/` 下的本機 WebP。
- 引用檔案實際存在，沒有未使用的截圖資產。
- 三張介面導覽圖及一張 Test Mode 操作圖均被附錄引用，順序與操作流程一致。
- alt 與 caption 不是空白或檔名替代文字。
- 圖片大小不超過預算。

## 7. 實作階段

### Phase 1：鎖定畫面與文字差異

1. 確認三張來源圖的 SillyTavern 版本，記錄語言、主題與擷取日期。
2. 對照官方 Regex／Reasoning 文件及實際介面。
3. 建立欄位差異表：附錄名稱、官方名稱、實際畫面名稱。
4. 若實際 UI 與目前文字不一致，先修正文案再截圖，不修改圖片假裝一致。

### Phase 2：建立圖片呈現基礎

1. 實作 `sillytavern-shot` parser 與元件。
2. 加入 base path、尺寸、caption、lazy loading 與 responsive 樣式。
3. 補 parser、渲染與無障礙單元測試。

### Phase 3：擷取與處理圖片

1. 檢查三張現有圖是否含個資或與教學無關資訊，並補拍同版本的 Test Mode 圖。
2. 視行動版測試結果輸出衍生裁切，將網站圖轉 WebP 並檢查文字清晰度。
3. 完成隱私複查、檔案大小與尺寸記錄。

### Phase 4：重排附錄

1. 依六步驟流程重排既有段落。
2. 插入圖片 block、caption、版本資訊與回看連結。
3. 保留進階參考與除錯清單，消除重複說明。

### Phase 5：驗收與完成紀錄

1. 執行內容驗證、typecheck、lint、build、連結、無障礙與 E2E。
2. 桌面、手機、深色模式、大字級及 GitHub Pages base path 視覺檢查。
3. 更新維護日期、TODO 與完成紀錄。

## 8. 驗收標準

### 8.1 任務完成度

- 初次使用者可只依附錄完成「開面板 → 新增 → 填欄位 → 選作用範圍 → Test Mode → 儲存排序」。
- 三張介面導覽圖及 Test Mode 操作圖皆對應明確任務，不存在只有裝飾用途的圖片。
- 圖片與文字中的欄位名稱、選取狀態、示例 Regex 完全一致。
- Affects、Reasoning、Ephemerality、Global／Scoped 與排序說明通過官方文件及實際版本雙重核對。

### 8.2 視覺與無障礙

- 1280 px、390 px、320 px 均無水平溢位或裁掉關鍵欄位。
- 淺色／深色頁面中圖片邊界與 caption 清楚。
- 200% 縮放及大字級下，正文與 caption 仍可閱讀。
- 每張圖都有有效 alt；放大連結可用鍵盤操作且有 focus 樣式。
- 使用者不看圖片時，仍能依正文完成操作；必要資訊不得只存在圖片內。

### 8.3 效能與部署

- 四張必要圖片合計不超過 1.6 MB，單張不超過 400 KB；衍生裁切另計，但只在行動閱讀確有需要時加入。
- 圖片有固定尺寸，不造成明顯 layout shift。
- production build 與 GitHub Pages build 中圖片路徑均可開啟。
- `npm run quality` 與 `npm run build:pages && npm run audit:pages` 通過。

## 9. 維護策略

- 每次 SillyTavern 介面更新或官方 Regex 文件改版時，先檢查入口、主面板、script 編輯器與 Test Mode 四個任務畫面，不因小幅配色或圖示變更立即全數重拍。
- 只有欄位名稱、位置、操作路徑或行為改變，才更新對應圖片與文字。
- 頁首維護狀態更新版本與核對日期；commit 說明列出重拍的圖片編號。
- 圖片 manifest 與內容驗證器作為失效清單，避免刪文後留下孤兒資產。

## 10. 已取得的實作資料

截至 2026-08-15 已確認：

- 四張來源圖使用 SillyTavern 1.18.0。
- Test Mode 圖已補拍，可看見代表性 Input、轉換後 Output 與成功狀態。
- 介面語言採本批圖片的繁體中文，正文同時保留官方英文欄位名稱，處理翻譯隨版本變動的問題。
