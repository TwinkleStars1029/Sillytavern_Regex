# 字典分類規範

`GlossaryItem.category` 使用穩定的英文 ID，介面名稱則統一定義在 `lib/library/types.ts` 的 `glossaryCategories`。詞條應依「讀者此刻需要理解的主要概念」分類，不因詞彙在某一課的使用情境而改變類別。

## 雙語詞彙欄位

每個正式詞條與 Phase 2 候選都必須分別提供：

- `termZh`：主要中文詞彙，顯示在字典的「中文」欄。
- `termEn`：主要英文詞彙或官方功能名稱，顯示在字典的「English」欄。
- `aliases`：縮寫、大小寫變體、介面舊稱或其他可辨識說法；不得重複 `termZh` 或 `termEn`。

lookup、正文 marker 與候選掃描都會同時辨識兩個正式詞與 aliases。`termZh`／`termEn` 是內容契約，不應為了顯示方便再把其中一種語言塞回 aliases。

## 教材用語與 marker 工作流程

- 教材能以自然中文清楚表達時，優先使用中文；需要對照介面或固定技術名稱時，再採「中文（English）」並列。
- 每批教材完成後必須執行 `npm run audit:glossary`；修改特定課程時，使用 `--lesson <id>` 縮小語意審查範圍。
- 正文概念已有已發佈字典詞條時，在該課第一次具有教學意義的出現處加入 `%termZh%` marker，讓網站產生解說卡片。
- 相鄰內容不重複標記同一概念；marker 必須逐筆確認語意，不得把掃描結果直接全量寫回正文。
- 尚未收錄的英文術語優先改寫成白話中文；確定需要跨課重複解釋後，才依詞條資料契約新增字典項目。

| ID | 介面名稱 | 收錄原則 |
| --- | --- | --- |
| `regex` | Regex 語法與觀念 | Regex 的符號、匹配行為、斷言、分組與量詞等。 |
| `programming-data` | 程式與資料概念 | 不專屬 Regex 或 SillyTavern 的程式、資料格式、HTML、Web 顯示與安全概念。 |
| `sillytavern` | SillyTavern 功能與設定 | SillyTavern 的介面欄位、規則範圍、執行時機、腳本與設定。 |

## 已確定的後續原則

- `programming-data` 的已發佈詞條超過 15 個時，再評估拆成「程式與資料格式」及「Web／HTML 顯示與安全」。門檻未達成前不預先拆分。
- Phase 2 的全文掃描範圍包含 20 課、課程前言與兩份 SillyTavern 設定附錄。
- 首批新詞彙由 Phase 2 的掃描證據決定，不在分類建模階段先預設清單。
- 分類導覽、篩選器與提示卡分類資訊屬於 Phase 4；Phase 1 只建立並驗證資料契約。

## Phase 2 缺詞盤點

Phase 2 已掃描 17 份正式文件，候選詞目錄位於 `phase-2-candidates.ts`，可以 `npm run audit:glossary:gaps` 重跑。盤點結果與 Phase 3 優先順序記錄在 [`docs/PROP-008_Phase-2_缺詞掃描報告.md`](../../docs/PROP-008_Phase-2_缺詞掃描報告.md)。

## Phase 3 詞條與正文審查

Phase 3 已於 2026-08-06 完成：

- Phase 3 完成時新增 22 個詞條；世界書索引篇完成後，字典目前共 58 詞：`regex` 17 個、`programming-data` 11 個、`sillytavern` 30 個。
- SillyTavern 詞條以 1.18.0 繁體中文介面為主要中文名稱；已淘汰且會造成 UI 對照混淆的名稱不再列入 aliases。
- 將正式名稱拆成 `termZh` 與 `termEn`，字典頁以中文／English 兩欄呈現；aliases 僅保留其他名稱。
- `Reasoning` 與 `Reasoning block` 合併為單一詞條；`Quick Reply` 從 `STscript` 移至獨立 `Quick Replies` 詞條。
- `Find` 歸入 `Pattern`，`replacement` 歸入 `Replace`；g flag 的全域尋找與 SillyTavern `Global script` 保持不同詞條。
- 課程前言、20 課與兩份 SillyTavern 設定附錄均已完成語意審查；PROP-012 完成時保留 108 個 marker，L11～20 標題與篇章一致性精修後共 120 個，所有 marker 都可解析到已發佈詞條。
- `ASCII period`、`tag-only`、`display-only`、click event／handler 等局部用語改以白話中文呈現，不另建詞條。

完整範圍、詞條清單與驗收紀錄見 [`docs/PROP-008_開發手冊.md`](../../docs/PROP-008_開發手冊.md)。

## Phase 4 分類介面與驗收

Phase 4 已於 2026-08-06 完成：

- 字典頁提供「全部」與三分類的資料導出計數，搜尋與分類可交集使用並獨立清除。
- 每個條目顯示分類 badge，保留穩定 ID 與 `/glossary#<id>` 深層連結。
- 課內提示卡與字典頁共用 `glossaryCategoryLabels`，不另建分類名稱 mapping。
- 1280px、390px、320px、light／dark、大字級、鍵盤、觸控與提示卡焦點回復均完成驗收。
