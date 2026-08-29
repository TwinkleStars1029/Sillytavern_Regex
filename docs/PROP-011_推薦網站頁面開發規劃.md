# PROP-011「推薦網站」頁面開發規劃

> - 狀態：實作與自動驗收完成，待使用者 UI 畫面驗收
> - 優先級：P2
> - 提案來源：`TODO.md` 的 `PROP-011`
> - 文件日期：2026-08-27
> - 預定路由：`/resources`

## 1. 目標與範圍

新增一個獨立的「推薦網站」頁面，將使用者提供的 10 筆外部資源分成「正規表達式資源」與「SillyTavern／酒館資源」兩區，並保留最後的快速分類表，讓讀者可以先用定位比較，再閱讀完整介紹。

本項工作的最高內容約束是：**推薦內容文字不得修改。** 實作可調整資訊層級、文章版型、換行、粗體與連結元件，但不可潤飾、摘要、補寫、刪減或更換使用者提供的推薦文案。唯一例外是使用者於 2026-08-27 明確指定刪除飛書項目的平台存取限制說明段落。

### 1.1 第一版包含

- `/resources` 靜態頁面與獨立 SEO metadata。
- 2 個資源分類、10 筆文章段落、1 張快速分類表與課程式側邊目錄。
- 10 筆已提供網址的外部連結。
- 站內入口、sitemap、production audit 與測試整合。
- 320 px 以上響應式、深色模式、鍵盤與螢幕閱讀器支援。

### 1.2 第一版不包含

- 不改寫或自動摘要推薦文案。
- 不加入搜尋、篩選、收藏、評分、留言或後台管理。
- 不抓取第三方網站標題、縮圖、favicon 或 Open Graph 資料。
- 不宣稱本站與任何被推薦網站、作者或平台有合作或背書關係。
- 不在缺少來源網址時自行猜測或搜尋後直接寫入正式資料。

## 2. 頁面名稱、路由與入口

### 2.1 頁面規格

- 介面名稱：`推薦網站`
- 英文 eyebrow：`Recommended resources`
- 路由：`/resources`
- 頁面標題：`推薦網站｜Regex Tavern 互動教室`
- Meta description：另寫站務用描述，不視為推薦內容；不得取代或改寫推薦原文。

選擇 `/resources` 是因為頁面同時包含工具、影片、教學站與 Wiki，不應限制為單一「網站工具」類型；短路由也方便日後從課程或設定指南交叉連結。

### 2.2 導覽決策

依使用者決定，第一版須加入頂部主要導覽。`components/common/SiteHeader.tsx` 的共用 `nav` 資料同時產生桌面與手機導覽，因此新增一次即可讓兩種選單都包含本頁。導覽標籤使用「推薦網站」，放在「字典」之後、「酒館設定」之前，讓查詢資料與外部延伸資源保持相鄰。

加入後頂部導覽共有 11 個項目。實作時須一併檢查 1280 px 桌面寬度與目前手機 `<details>` 選單；後續漢堡側邊選單改版也必須沿用同一份 `nav` 資料，不可遺漏「推薦網站」。

入口安排如下：

1. `components/common/SiteHeader.tsx`：在頂部桌面與手機導覽加入「推薦網站」，連到 `/resources`。
2. `app/site-map/page.tsx`：在「查詢與套用」加入「推薦網站」。
3. `app/sitemap.ts`：加入 `/resources`。
4. `scripts/audit-production.ts`：加入 `/resources`，驗證狀態碼、title、canonical 與 Open Graph。
5. 頁尾的「課程」移除屬於獨立 TODO，不納入 PROP-011；首頁、課程頁、Regex 設定指南與世界書設定指南也暫不新增入口。

## 3. 內容資訊架構

頁面順序固定為：

```text
Hero：推薦網站
  → 頁內導覽／快速跳轉
  → 資源索引
  → 正規表達式資源（4 筆）
  → SillyTavern／酒館資源（6 筆）
  → 外部連結與非官方聲明
```

把「資源索引」放在完整文章前面，以「正規表達式資源」與「SillyTavern／酒館資源」兩個文章式分類段落區分；各分類使用細色線、分類標題及「資源名稱／用途」索引列，不使用表格底色、卡片或膠囊標籤。資源名稱與定位文字仍沿用提供內容。

### 3.1 正規表達式資源

依使用者提供順序呈現：

1. `regex101`
2. `Regex UI Lab`
3. `YouTube｜15分鐘掌握 Regular Expressions（基礎＋應用題）`
4. `YouTube｜50分鐘學習 Python 正則表達式`

### 3.2 SillyTavern／酒館資源

依使用者提供順序呈現：

1. `Minijin 的 AI RP 實驗室`
2. `Coco's Home－SillyTavern 教學`
3. `SillyTavern 酒館新手向基礎教學`
4. `飛書文件`
5. `旅途 Wiki`
6. `老婆宝的教程`

## 4. 原文保護規則

### 4.1 鎖定範圍

以下內容必須逐字保存：

- 資源名稱。
- 每一段介紹文字。
- 每一筆「適合：」文字。
- 「資源索引」中的資源名稱與定位。
- 使用者提供的網址字串；只允許將 Markdown 跳脫後的 `&` 還原成實際 URL query separator。

分類標題、頁面 Hero、頁內導覽、外部連結提示、非官方聲明、metadata 與無障礙輔助文字是站務介面文案，不屬於推薦內容，可依現有網站語氣撰寫，但不得替代推薦原文。

### 4.2 實作資料契約

新增 `content/resources/index.ts`，不要把長文直接寫死在 `app/resources/page.tsx`。建議資料型別：

```ts
type ResourceCategoryId = "regex" | "sillytavern";

type ResourceItem = {
  readonly id: string;
  readonly category: ResourceCategoryId;
  readonly title: string;
  readonly url: string;
  readonly description: readonly string[];
  readonly suitableFor: string;
  readonly positioning: string;
};
```

規則：

- `description` 只按使用者原本的段落切分，不合併、不拆句、不重寫。
- `suitableFor` 保存「適合：」後的完整原句；畫面以 `<strong>適合：</strong>` 加原句呈現，最終可見文字必須與原文一致。
- `positioning` 保存快速分類表的原文。
- 每筆 `url` 都必須保存使用者提供的正式 `https://` 網址，不得產生空連結或 `href="#"`。
- 陣列順序就是畫面順序，不另做自動排序。

### 4.3 防止文案被意外修改

新增 `tests/unit/resources.test.ts`：

- 驗證總數為 10、分類數為 4／6、id 與名稱唯一。
- 驗證 10 筆網址皆為 `https://`，並逐筆鎖定使用者提供的 URL。
- 以固定 fixture 或逐筆 assertion 鎖定 title、description、suitableFor、positioning 與 URL；只要有人潤飾原文，測試就失敗。
- 驗證每筆都具定位與適合對象，且不出現空段落。

不建議只用 snapshot；逐欄位 assertion 的失敗訊息更容易指出哪一筆原文被改動。

## 5. 資源與網址清單

| 分類 | 資源 | 網址狀態 |
| --- | --- | --- |
| 正規表達式資源 | regex101 | `https://regex101.com/` |
| 正規表達式資源 | Regex UI Lab | `https://regex-ui-lab-plus.netlify.app/` |
| 正規表達式資源 | YouTube｜15分鐘掌握 Regular Expressions（基礎＋應用題） | `https://www.youtube.com/watch?v=n_6TayWu6do&t=41s` |
| 正規表達式資源 | YouTube｜50分鐘學習 Python 正則表達式 | `https://www.youtube.com/watch?v=CpW8sLapu1g` |
| SillyTavern／酒館資源 | Minijin 的 AI RP 實驗室 | `https://stwiki.minijinlab.com/` |
| SillyTavern／酒館資源 | Coco's Home－SillyTavern 教學 | `https://cocos-homes.com/writing` |
| SillyTavern／酒館資源 | SillyTavern 酒館新手向基礎教學 | `https://cooperative-witness-d1f.notion.site/SillyTavern-32642e22bd15806285fff98e8b4e5880` |
| SillyTavern／酒館資源 | 飛書文件 | `https://sqivg8d05rm.feishu.cn/wiki/QKkYwUsGAivp4ukhvBRcYlf6nCd` |
| SillyTavern／酒館資源 | 旅途 Wiki | `https://wiki.opizontas.org/` |
| SillyTavern／酒館資源 | 老婆宝的教程 | `https://doc.laopobao.online/` |

## 6. 頁面元件與視覺規格

### 6.1 Server Component 優先

`app/resources/page.tsx` 保持 Server Component。第一版沒有搜尋、篩選或收藏，不需要 `"use client"`、狀態管理或 hydration。

建議新增：

- `components/resources/ResourceEntry.tsx`：以一般文章段落呈現單筆資源原文與外部連結。
- `components/resources/ResourceComparison.tsx`：呈現快速分類表。
- `content/resources/index.ts`：唯一內容來源。

### 6.2 資源文章段落

每個段落依序包含：

1. 資源名稱 `<h3>`。
2. 可用網址時顯示明確的「前往網站」外部連結。
3. 原文介紹段落，維持原段落順序。
4. 原文「適合：」句子。

外部連結使用 `target="_blank"`、`rel="noopener noreferrer"`，並提供「另開新視窗」的可存取提示。文章標題與正文不可整段做成連結，以免長文點擊區與鍵盤焦點語意不清。

### 6.3 Notion 項目

`SillyTavern 酒館新手向基礎教學` 使用使用者提供的正式 Notion 網址。它和其他資源採相同外部連結規格，不顯示「連結待補」，也不另外改寫名稱、介紹或「適合：」原文。

### 6.4 資源索引

索引使用兩組具標題的語意化 `<dl>`，每列由 `<dt>` 資源名稱與 `<dd>` 用途定位組成。桌面以雙欄對齊，手機改為上下堆疊；不使用 `<table>`，避免課程文章的表頭樣式造成大片底色，也不需要水平捲動。

### 6.5 響應式與無障礙

- 1280 px：沿用課程 UI，使用約 780 px 文章主欄與右側 sticky 本頁目錄。
- 1120 px 以下：隱藏右側目錄，改用文章開頭的可展開「本頁章節」。
- 760 px 以下：文章維持單欄，避免中文長文欄寬過窄。
- 320 px：網址、英文標題與資源索引不得造成整頁水平溢位。
- 支援淺色、深色、大字級、200% zoom 與 `prefers-reduced-motion`。
- 頁內分類跳轉應有可見焦點，固定頁首不得遮住 heading。
- 外部連結不能只靠箭頭或顏色表示；螢幕閱讀器需知道會另開新視窗。

## 7. 連結檢查策略

現有 `scripts/check-external-links.ts` 只檢查 3 個 SillyTavern 官方文件網址。PROP-011 不應把 9 個第三方連結直接硬編碼到第二份清單，而應從 `content/resources/index.ts` 讀取非空網址。

考量 YouTube、飛書、Notion 或防機器人網站可能拒絕 CI 請求：

- 資料層測試固定驗證 URL 格式與數量。
- `check:links` 驗證站內 `/resources` 入口。
- `check:links:external` 可檢查第三方 URL，但應清楚區分 `404／410`、連線逾時與 `403／429`；只有確定失效才視為內容錯誤。
- 第三方連結的暫時性封鎖不得迫使修改推薦原文。
- 發布前人工點開全部連結，確認落地頁、影片與 query parameter 正確。

## 8. 測試與驗收

### 8.1 自動測試

1. `tests/unit/resources.test.ts`
   - 鎖定 10 筆原文資料、分類、順序、定位與網址。
2. `tests/rendered-html.test.mjs`
   - `/resources` 回傳 200。
   - 有獨立 title、canonical 與 Open Graph。
   - Server-render 2 個分類、10 個文章段落、側邊／行動目錄與 10 列分類資料。
   - 10 筆外部連結具安全屬性，且沒有空 `href`。
   - 頂部選單與本站導覽含 `/resources`。
3. `tests/e2e/learning-flow.test.mjs`
   - `/sitemap.xml` 包含 `/resources`。
   - 頂部桌面／手機導覽與 `/site-map` 均可前往「推薦網站」。
   - 新頁主要 heading、快速分類與兩個分類皆可讀取。
4. `scripts/audit-accessibility.ts`
   - 納入新頁使用的 heading、索引定義清單、連結文字及外部連結提示規則。
5. `scripts/audit-production.ts`
   - 納入 `/resources` 正式路由。

### 8.2 建議執行命令

```text
npm run format:check
npm run lint
npm run typecheck
npm run check:links
npm run audit:a11y
npm run build
npm run test
npm run audit:production
npm run test:e2e
```

若要 push、提交、發布、release、部署或上傳 GitHub，另執行：

```text
npm run prepush:release
```

### 8.3 人工驗收

- 1280／390／320 px。
- 淺色、深色、大字級與 200% zoom。
- 鍵盤依序操作頂部選單、頁內導覽與 10 筆資源。
- 確認長網址、英文標題、中文標點與資源索引沒有截斷或整頁溢位。
- 逐筆比對頁面與使用者提供原文，確認無增刪改寫。
- 手動開啟全部 10 筆網址，包含 Notion 教學文件。

## 9. 發布與版本紀錄

本項會新增使用者可見頁面、內容、導覽與 sitemap，實作後屬於需要版本更新紀錄的變更。Push 或發布前必須依根目錄 `AGENTS.md` 同步確認：

- `CHANGELOG.md`
- `content/releases/index.ts`
- `docs/release-checklist.md`
- `/about` 最新版本卡片
- `/changelog` 完整版本紀錄
- `app/sitemap.ts` 與站內導覽連結
- `npm run prepush:release`

規劃文件本身不代表網站功能已發布；在頁面與入口完成前，不得把 `PROP-011` 移到完成紀錄。

## 10. 實作階段

### Phase 0：建立鎖定資料

- 將使用者提供內容寫入 `content/resources/index.ts`，逐字比對。
- 建立鎖定原文的單元測試。

### Phase 1：頁面骨架

- 建立 `/resources`、metadata、分類 heading、快速分類表、文章段落與側邊目錄。
- 加入 responsive、dark mode、focus 與外部連結樣式。

### Phase 2：站內整合

- 加入頂部選單、本站導覽、sitemap 與 production audit。
- 更新 rendered HTML、E2E、accessibility 與連結測試。

### Phase 3：發布驗收

- 執行自動檢查與人工視覺／鍵盤驗收。
- 逐字核對全部推薦文案與快速分類表。
- 更新版本紀錄並在需要 push／發布時執行 `npm run prepush:release`。

## 11. 完成條件

- `/resources` 可直接開啟，並從頂部桌面／手機選單與本站導覽抵達。
- 2 類 10 筆資源及快速分類表完整呈現，順序正確。
- 推薦名稱、介紹、適合對象與定位文字和使用者提供內容一致，僅排除使用者明確指定刪除的飛書限制說明段落。
- 10 筆外部連結安全且可辨識，包含使用者提供的 Notion 正式網址。
- sitemap、metadata、production audit、內外部連結與自動測試均通過。
- 320 px、深色、大字級、鍵盤與 200% zoom 驗收通過。
- 版本紀錄與 release checklist 已依發布範圍同步。

## 12. 已確認決議

- 「推薦網站」須加入頂部選單，桌面與手機導覽皆適用。
- `SillyTavern 酒館新手向基礎教學` 使用以下正式網址：`https://cooperative-witness-d1f.notion.site/SillyTavern-32642e22bd15806285fff98e8b4e5880`。
- 10 筆資源資料已齊全，Phase 0～2 與自動驗收已完成。

## 13. 實作結果與驗收分工

2026-08-27 已完成：

- 建立 `content/resources/index.ts`，保存 2 類 10 筆推薦原文與正式網址。
- 建立 `/resources`、資源文章、快速分類表、課程式側邊目錄、響應式與深色模式樣式。
- 將「推薦網站」加入頂部桌面／手機選單及「本站導覽」。
- 將 `/resources` 加入 sitemap 與 production audit。
- 新增原文鎖定、rendered HTML、E2E、無障礙與外部連結檢查。
- React 品質審查確認頁面與文章元件維持 Server Component，沒有不必要的 client boundary、hooks、資料抓取或 hydration；清單使用穩定 id，目錄、索引定義清單與外部連結具明確無障礙語意。

自動驗收結果：

- format、lint、typecheck、build、accessibility audit、bundle audit、production audit、內部連結及外部連結檢查通過。
- 完整測試 128／128 通過。
- E2E 8／8 通過。
- Production smoke 7／7 通過。
- 外部連結檢查確認 3 筆官方文件與 10 筆推薦資源沒有 404／410。

依使用者決定，最終 UI 畫面檢查由使用者負責。人工驗收完成前，`PROP-011` 保留在「進行中」，不移入完成紀錄。
