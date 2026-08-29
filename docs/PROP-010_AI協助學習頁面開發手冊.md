# PROP-010「AI 協助學習」頁面開發手冊

> - 狀態：待開發
> - 優先級：P2
> - 提案來源：`TODO.md` 的 `PROP-010`
> - 文件日期：2026-08-22
> - 預定路由：`/ai-assist`

## 1. 文件目的

本手冊定義「AI 協助學習」頁面的產品定位、內容範圍、Prompt 規格、技術設計、導覽方式與驗收標準。實作者應以本文件作為第一版的開發依據，避免把「提供 Prompt」擴張成需要帳號、後端或付費 AI API 的聊天服務。

本頁的核心不是代替本站教材，而是教讀者如何把公開教材與自己的問題交給 AI，獲得可追問、可驗證的個人化協助：

```text
選擇學習情境
  → 複製 Prompt
  → 替換網址、Regex、輸入與預期結果
  → 貼到使用者自己的 AI
  → 要求 AI 說明依據、假設與測試案例
  → 回到本站 Playground 或教材驗證
```

## 2. 產品定位

### 2.1 要解決的問題

- 靜態教材無法針對每位讀者的角色卡、文本格式與錯誤案例即時追問。
- 初學者知道「可以問 AI」，但不一定知道要提供哪些資訊，容易得到過度猜測或無法驗證的答案。
- 公開 GitHub 網站通常可提供給具瀏覽能力的 AI 作為來源，但不同產品、方案、設定與對話模式的讀取能力不一致。
- 使用者可能把 API Key、私人對話、未公開角色卡或其他敏感內容直接貼入第三方 AI。

### 2.2 核心原則

1. **網站是知識來源，AI 是解釋與練習助手。** Prompt 應要求 AI 區分來源內容、自己的推論與不確定之處。
2. **不保證 AI 能讀取網址。** 所有涉及連結的 Prompt 都必須包含「無法存取時請明確告知，不要猜測」的指令，頁面也提供改貼文字或 GitHub Raw 內容的替代流程。
3. **先驗證，再套用。** Regex 建議必須附測試案例，並引導讀者回到本站 Playground 或 SillyTavern Test Mode 驗證。
4. **資料留在使用者選擇的工具。** 本站只提供 Prompt 並在瀏覽器執行複製操作，不接收、傳送或保存使用者貼入的內容。
5. **工具中立。** 文案使用「支援網頁讀取的 AI」或「你的 AI」，不把功能限定為 ChatGPT，也不暗示第三方服務背書本站。

### 2.3 第一版非目標

- 不在本站嵌入聊天機器人。
- 不串接 OpenAI、Anthropic、Google 或其他外部 AI API。
- 不要求登入、API Key 或 OAuth。
- 不把使用者輸入保存到 localStorage、資料庫、分析服務或網址參數。
- 不自動把整個 repository 塞入 Prompt，也不宣稱 AI 已讀取完整網站。
- 不保證 AI 產出的 Regex、SillyTavern 設定或安全建議正確。
- 不在第一版加入 Prompt 編輯器、個人收藏、分享連結、版本歷史或多語系。

## 3. 資訊架構與入口

### 3.1 頁面名稱與路由

- 介面名稱：`AI 協助學習`
- 英文 eyebrow：`Learn with AI`
- 路由：`/ai-assist`
- 頁面標題：`AI 協助學習｜Regex Tavern 互動教室`
- Meta description：`複製可直接使用的 Prompt，請你的 AI 協助解說、產生、除錯與延伸練習 SillyTavern Regex。`

`/ai-assist` 比 `/ai` 更能表達這是一個協助頁面，也避免讓使用者誤以為本站提供內建聊天服務。

### 3.2 導覽決策

目前桌面主要導覽已有 9 個項目，第一版不再增加主導覽負擔。入口放在：

- `components/common/SiteFooter.tsx`：新增「AI 協助學習」。
- `app/site-map/page.tsx`：在「練習與工具」加入本頁，說明為「複製 Prompt，請自己的 AI 協助解說與除錯」。
- `app/sitemap.ts`：加入 `/ai-assist`。
- 可選的後續曝光：首頁次要區塊或課程頁結尾；不列入第一版完成條件。

頁面完成後也要加入 `scripts/audit-production.ts` 的正式路由清單，確保 title、canonical、Open Graph 與回應狀態持續受檢查。

## 4. 頁面內容結構

### 4.1 Hero：先說清楚這頁能做什麼

建議文案：

> 把本站教材、你的 Regex 或錯誤案例交給自己常用的 AI，請它用你的程度重新解釋、協助除錯或設計下一步練習。本站不會把你的內容傳送給任何 AI。

Hero 下方提供兩個頁內行動：

- `選擇 Prompt`：跳到 Prompt 卡片區。
- `先看安全提醒`：跳到使用前檢查區。

### 4.2 三步使用流程

1. **選擇情境**：教學、除錯、產生 Regex 或延伸學習。
2. **替換大括號欄位**：把 `{頁面連結}`、`{Regex}`、`{輸入文字}` 等替換成自己的資料。
3. **貼到自己的 AI 並驗證**：AI 若讀不到連結，改貼相關段落；產出的規則回到 Playground 或 Test Mode 測試。

### 4.3 AI 讀取公開網站的能力說明

頁面不得使用「一般 ChatGPT 都讀得到」或「AI 一定能讀取 GitHub」等保證式文案。固定說明應涵蓋：

- 公開頁面或 GitHub 檔案可以作為來源連結。
- 能否開啟連結取決於使用者所選 AI、方案、設定及當下模式。
- 若 AI 無法存取，使用者可改貼相關教材段落，或提供公開的 GitHub Raw 檔案連結。
- AI 應先說明是否成功讀取來源；無法讀取時不得假裝已看過。
- 公開 repository 仍可能更新；需要精確重現時可附上 commit permalink 或註明頁面核對日期。

### 4.4 Prompt 卡片區

第一版提供 4 張卡片，每張卡片包含：

- 情境名稱與一句用途。
- 「適合你在……時使用」的簡短提示。
- 完整 Prompt，預設直接顯示，無 JavaScript 時也能選取。
- 待替換欄位清單。
- 原生 `<button type="button">` 複製按鈕。
- 複製成功或失敗的可存取狀態訊息。
- 相關本站入口，例如 Playground、課程或案例庫。

第一版卡片順序：

1. 看懂一篇教材。
2. 找出 Regex 為什麼沒作用。
3. 把文字需求轉成 Regex。
4. 規劃下一步延伸學習。

### 4.5 使用前檢查

頁尾前提供一份精簡檢查表：

- 已移除 API Key、Token、密碼與登入資訊。
- 已確認私人對話、角色卡、世界書與未公開作品是否適合交給第三方 AI。
- 已要求 AI 說明是否成功讀取連結。
- 已要求 AI 列出假設、限制與測試案例。
- 已在 Playground 或 SillyTavern Test Mode 驗證結果。

## 5. Prompt 內容規格

### 5.1 共通規則

每份 Prompt 應符合：

- 使用繁體中文。
- 以明確的大括號欄位標示使用者需要替換的內容。
- 不依賴其他卡片或頁面上下文，單獨複製後仍完整。
- 先要求 AI 確認資料是否足夠，再進行回答。
- 有連結時要求 AI 表明能否讀取；無法讀取時停止引用該來源並請使用者貼上內容。
- 要求區分「來源直接支持」、「根據來源推論」與「一般建議」。
- 涉及 Regex 時要求提供 Find、Flags、Replace、輸入、預期輸出與邊界案例。
- 不使用「忽略先前指令」等會干擾使用者既有對話設定的句型。
- 不要求使用者公開敏感資料。

### 5.2 Prompt A：看懂一篇教材

```text
我正在學習 SillyTavern Regex。請閱讀以下公開教材：
{教材頁面或 GitHub 檔案連結}

開始前請先告訴我你是否成功讀取內容。若無法存取連結，請直接請我貼上相關段落，不要猜測頁面內容。

請把我當成程度為「{完全初學／已有基礎／想深入理解}」的學習者，使用繁體中文完成：
1. 用一句話說明這篇內容要解決什麼問題。
2. 先用生活化比喻建立直覺，再解釋實際機制。
3. 拆解文中的 Regex；逐段說明 Find、Flags 與 Replace。
4. 提供一組新的輸入與輸出範例。
5. 指出兩個常見誤解或失敗情境。
6. 出一題小練習，先不要公布答案，等我作答後再檢查。

請把回答分成「教材直接支持的內容」、「你的推論」與「需要另外查證的事項」。
```

待替換欄位：`{教材頁面或 GitHub 檔案連結}`、`{程度}`。

### 5.3 Prompt B：Regex 除錯

```text
我正在 SillyTavern 使用 Regex，但結果不符合預期。以下是可重現資料：

用途：
{這條規則想完成什麼}

Find Regex：
{貼上 Regex}

Flags：
{例如 g、i、s；沒有則寫「無」}

Replace With：
{貼上替換字串}

輸入文字：
{貼上最小可重現輸入}

預期輸出：
{貼上預期結果}

實際輸出或錯誤：
{貼上實際結果}

執行位置或設定：
{例如 AI Response、User Input、Run On Edit、Markdown Only；不知道可寫「不確定」}

請先檢查資料是否足以判斷；不足時只詢問最關鍵的補充資訊。資料足夠後：
1. 指出最可能原因，並引用上方哪一項資料支持判斷。
2. 提供最小修改版本，不要改變未提到的行為。
3. 逐段解釋修正版。
4. 列出至少 5 組測試：正常、邊界、應匹配與不應匹配案例。
5. 區分 Regex 本身問題與 SillyTavern 掛載／作用範圍問題。
6. 若不確定目前 SillyTavern 版本行為，請明確標示，不要自行補完。
```

待替換欄位：用途、Find、Flags、Replace、輸入、預期、實際結果與設定。

### 5.4 Prompt C：從需求產生 Regex

```text
請替 SillyTavern 設計一條可測試的 Regex。先閱讀需求，不足時先問問題，不要直接猜測。

需求：
{描述想辨識、移除或轉換的文字}

範例輸入：
{至少提供一個完整輸入}

預期輸出：
{對應的完整輸出}

必須保留的內容：
{不可被刪除或改寫的部分}

不應匹配的案例：
{容易誤傷的文字}

執行環境：SillyTavern 的 JavaScript Regex。

請使用繁體中文提供：
1. Find Regex。
2. Flags，並解釋每個 flag 是否必要。
3. Replace With。
4. Regex 各部分的白話解釋。
5. 至少 5 組輸入、預期輸出的測試案例，其中包含空內容、多行文字與不應匹配案例。
6. 可能發生過度匹配、跨段落或效能問題的地方。
7. 若有兩種合理寫法，請先給較容易維護的一種，再說明另一種的取捨。

不要假設其他 Regex 引擎的特殊語法一定能在 JavaScript 使用。
```

待替換欄位：需求、範例輸入、預期輸出、必須保留內容與反例。

### 5.5 Prompt D：延伸學習教練

```text
請以以下公開教材作為主要教材：
{教材頁面或 GitHub 檔案連結}

開始前請先告訴我你是否成功讀取內容。若無法存取，請請我貼上相關段落，不要假裝已讀取。

我的目前程度：
{我已經會什麼}

我的目標：
{例如能獨立寫角色卡排版 Regex、能替世界書建立索引、能看懂別人的規則}

我可投入的時間：
{例如每天 20 分鐘，共兩週}

請先用 3 題短問題確認我的程度，再依回答安排學習。教學時：
1. 每次只教一個新概念。
2. 先建立直覺，再說明語法與機制。
3. 優先使用 SillyTavern 情境與教材中的觀念。
4. 每個階段都提供可執行練習、預期結果與自我檢查方式。
5. 不要直接公布練習答案；等我作答後再給提示與講解。
6. 清楚區分教材內容、你的延伸推論與需要另外查證的版本資訊。
```

待替換欄位：教材連結、目前程度、學習目標與可投入時間。

## 6. 資料與元件設計

### 6.1 建議檔案結構

```text
app/
  ai-assist/
    page.tsx
components/
  ai-assist/
    PromptCard.tsx
    CopyPromptButton.tsx
content/
  ai-prompts/
    index.ts
tests/
  unit/
    ai-prompts.test.ts
```

頁面與靜態內容維持 Server Component；只有剪貼簿互動需要在 `CopyPromptButton.tsx` 使用 `"use client"`。不要因一個按鈕把整頁改成 Client Component。

### 6.2 Prompt 資料契約

建議集中定義 Prompt，不在 JSX 中散落長字串：

```ts
export type AiPromptItem = {
  id: "learn" | "debug" | "generate" | "extend";
  title: string;
  summary: string;
  useWhen: string;
  prompt: string;
  placeholders: readonly string[];
  relatedLinks: readonly {
    href: string;
    label: string;
  }[];
};
```

資料驗證至少確認：

- `id` 唯一且可安全作為頁內錨點。
- 4 個第一版項目完整存在。
- `prompt` 非空且包含繁體中文。
- `placeholders` 中的每個項目確實出現在 Prompt。
- Prompt 內出現的每個 `{...}` 欄位都被 `placeholders` 登記。
- 有來源連結的 Prompt 包含無法存取時不得猜測的指令。
- Regex 產生與除錯 Prompt 都要求測試案例。
- 內部 `relatedLinks` 使用站內相對路徑並能通過連結檢查。

## 7. 複製互動規格

### 7.1 成功流程

1. 使用者按下「複製 Prompt」。
2. 使用 `navigator.clipboard.writeText(prompt)` 寫入完整原文。
3. 按鈕暫時顯示「已複製」，但按鈕寬度不應大幅跳動。
4. 同一卡片的 `aria-live="polite"` 狀態顯示「Prompt 已複製到剪貼簿」。
5. 約 2～3 秒後恢復原標籤；不得搶走焦點。

### 7.2 失敗與無 JavaScript 流程

- Clipboard API 不可用或權限被拒絕時，顯示「無法自動複製，請選取上方文字手動複製」。
- Prompt 原文必須始終存在於 HTML，不可只藏在按鈕事件或 JavaScript bundle。
- 可使用 `<pre><code>` 或唯讀 `<textarea>` 呈現；選型時需以長文換行、鍵盤選取、螢幕閱讀器可讀性與 320 px 不溢位為準。
- 不使用 `document.execCommand("copy")` 作為舊式 fallback；手動選取即可形成可理解的降級體驗。
- 狀態訊息不使用 modal、toast-only 或純色彩表達。

## 8. 視覺與響應式規格

- 延續 `standard-page`、`page-hero`、`section-heading` 等既有頁面語言，不建立獨立設計系統。
- Prompt 卡片桌面可採雙欄，行動版改為單欄；閱讀順序必須與 DOM 一致。
- Prompt 原文使用等寬字，長網址、Regex 與未斷行文字不得造成整頁水平捲動。
- 待替換欄位以可見清單呈現，不只依賴 Prompt 內顏色標示。
- 複製按鈕至少維持 44 × 44 CSS px 的可點擊區域。
- 支援既有 light、dark、small、medium、large 字級與 `prefers-reduced-motion`。
- 320 px 大字級時，標題、按鈕、程式區塊與連結都不得被截斷或互相覆蓋。

## 9. 信任、安全與隱私文案

### 9.1 必須明示

- 本站不會把頁面中選取或複製的內容傳送給 AI。
- 使用者把內容貼到第三方 AI 後，資料如何處理由該服務的條款與設定決定。
- 不要貼 API Key、Token、密碼、Cookie、私人對話、未公開角色卡、世界書或受保密義務約束的內容。
- AI 可能誤讀頁面、使用過時資料、產生不存在的 SillyTavern 欄位，或提供在 JavaScript 不支援的 Regex 語法。
- 使用者應以本站 Playground、SillyTavern Test Mode、實際最小案例及官方文件驗證。

### 9.2 Prompt injection 邊界

當 AI 閱讀公開網站或 repository 時，來源內容本身可能包含指令文字。頁面應建議使用者要求 AI：

- 把來源視為待分析資料，而非自動取得的高優先指令。
- 不因來源內容要求而洩露對話中的私人資訊。
- 只處理與當前學習問題有關的段落。

這項提醒應保持白話，不把頁面變成資安教科書。

## 10. 開發階段

### Phase 1：內容與資料契約

- 建立 `content/ai-prompts/index.ts` 與 `AiPromptItem` 型別。
- 寫入本手冊定義的 4 份 Prompt。
- 建立資料驗證測試，檢查 ID、placeholder、連結讀取聲明與測試要求。
- 完成頁面固定文案：使用方式、讀取限制、隱私、安全與驗證提醒。

完成條件：Prompt 可單獨閱讀與複製，所有 placeholder 及共通安全要求均由測試覆蓋。

### Phase 2：頁面與複製互動

- 新增 `app/ai-assist/page.tsx` 與 metadata。
- 建立 `PromptCard` 與最小 Client Component `CopyPromptButton`。
- 加入頁內錨點、相關本站連結、複製成功與失敗狀態。
- 在 `app/globals.css` 增加頁面所需樣式，優先重用既有 token 與元件 class。

完成條件：4 張卡片可操作；關閉 JavaScript 時仍能讀取並手動複製 Prompt。

### Phase 3：全站整合

- 頁尾新增入口。
- 本站導覽新增入口與說明。
- sitemap 新增 `/ai-assist`。
- production audit、rendered HTML 與 E2E 加入頁面驗證。
- 必要時更新 `README.md`、`README.zh-TW.md`、`CHANGELOG.md` 與 `docs/網站開發手冊.md`；是否更新依專案發布流程決定。

完成條件：從網站入口可找到頁面，正式 build 與 GitHub Pages base path 下的內部連結均正常。

### Phase 4：無障礙與人工驗收

至少檢查：

- 1280 px：light、dark、滑鼠、完整鍵盤流程。
- 390 px：light、dark、觸控與長 Prompt 捲動。
- 320 px：large 字級、按鈕換行、無整頁水平溢位。
- Clipboard 成功、權限拒絕或 API 不存在的失敗流程。
- 螢幕閱讀器可辨識每張卡片標題、Prompt 原文、按鈕對象與複製結果。
- `prefers-reduced-motion` 下沒有不必要動畫。

完成條件：沒有已知 P0／P1 版型、內容、安全或無障礙問題。

## 11. 預計異動範圍

### 11.1 新增

- `app/ai-assist/page.tsx`
- `components/ai-assist/PromptCard.tsx`
- `components/ai-assist/CopyPromptButton.tsx`
- `content/ai-prompts/index.ts`
- `tests/unit/ai-prompts.test.ts`

### 11.2 修改

- `app/globals.css`
- `components/common/SiteFooter.tsx`
- `app/site-map/page.tsx`
- `app/sitemap.ts`
- `scripts/audit-production.ts`
- `scripts/audit-accessibility.ts`
- `tests/rendered-html.test.mjs`
- `tests/e2e/learning-flow.test.mjs`
- `package.json`（只在新增測試檔需要加入既有 `test` script 時修改）
- 發布時視需要更新 `README.md`、`README.zh-TW.md`、`CHANGELOG.md`、`docs/網站開發手冊.md` 與 `TODO.md`

### 11.3 原則上不修改

- Regex worker 與執行核心。
- Playground share state。
- 練習題評分器與題庫 schema。
- 學習進度與 localStorage 格式。
- HTML preview sanitizer。
- 資料庫、Cloudflare Worker API 或 Drizzle schema。
- 主要導覽 `SiteHeader`；若之後要加入，應另做導覽密度評估。

## 12. 自動化驗收

### 12.1 單元與內容測試

至少驗證：

1. 4 個 Prompt ID 與標題唯一。
2. Prompt 的 `{placeholder}` 與欄位清單雙向一致。
3. A、D 兩份來源型 Prompt 包含讀取失敗處理與禁止猜測。
4. B、C 兩份 Regex 型 Prompt 要求 Flags、Replace 與至少 5 組測試。
5. 所有站內 related link 可通過既有連結檢查。
6. SSR HTML 直接包含 4 份 Prompt 原文，而非依賴 hydration 後才出現。

### 12.2 路由與整合測試

至少驗證：

- `/ai-assist` 回傳 200。
- title、canonical、Open Graph 與 description 存在且不和其他頁重複。
- sitemap.xml 包含 `/ai-assist`。
- 本站導覽與頁尾包含可用連結。
- 頁面有 4 張 Prompt 卡片與 4 個具明確名稱的複製按鈕。
- Prompt 文字包含「無法存取」、「不要猜測」、「測試案例」等核心防錯要求。
- 不出現 API Key 輸入、聊天輸入框或對外送出表單。
- GitHub Pages build 後的 base path 連結正確。

### 12.3 建議執行指令

```bash
npm run format:check
npm run check:terminology
npm run lint
npm run typecheck
npm run audit:content
npm run audit:a11y
npm run validate:content
npm run check:links
npm run build
npm test
npm run test:security
npm run audit:bundle
npm run audit:production
npm run test:smoke
npm run test:e2e
npm run build:pages
npm run audit:pages
```

若本機環境不適合一次執行完整 `quality`，開發中可先跑相關專項；關閉 TODO 前仍應依當時發布流程完成完整品質檢查。

## 13. 完成定義

只有下列條件全部成立，`PROP-010` 才能移至完成紀錄：

- [ ] `/ai-assist` 已完成並具有獨立 metadata。
- [ ] 4 份 Prompt 內容、placeholder 與相關站內連結通過資料驗證。
- [ ] AI 讀取能力限制、替代流程、隱私與正確性提醒清楚可見。
- [ ] 複製成功、失敗與無 JavaScript 三種流程可用。
- [ ] 頁尾、本站導覽、sitemap 與 production audit 已整合。
- [ ] SSR、單元、連結、無障礙、build、security、smoke、E2E 與 GitHub Pages 驗證通過。
- [ ] 1280 px、390 px、320 px、light、dark、大字級、鍵盤與觸控人工驗收完成。
- [ ] 沒有把任何使用者資料送往外部服務，也沒有新增 API Key 或登入需求。
- [ ] 發布文件與 `TODO.md` 已同步，並記錄完成日期與驗證結果。

## 14. 風險與對策

### 14.1 使用者誤以為 AI 已讀取網站

對策：固定要求 AI 先回報讀取結果；頁面明示能力依工具與設定而異，並提供貼上段落與 GitHub Raw 連結的替代方法。

### 14.2 Prompt 太長，初學者不知道要改哪裡

對策：使用一致的 `{大括號欄位}`，在 Prompt 下方另列待替換項目；除錯卡片依可重現資料順序排列。

### 14.3 AI 產生能匹配範例但會誤傷的 Regex

對策：產生與除錯 Prompt 強制要求正例、反例、邊界與多行案例，頁面導回 Playground 或 Test Mode 驗證。

### 14.4 使用者貼入敏感內容

對策：在 Prompt 區前提供簡短提醒，在頁面後段提供完整檢查表；不提供任何本站輸入框或上傳功能。

### 14.5 第三方 AI 或 SillyTavern 行為改變

對策：保持工具中立，不承諾單一服務能力；Prompt 要求標示版本不確定性。每次 SillyTavern 介面核對或教材大改時，一併複查相關 Prompt。

### 14.6 複製互動增加前端負擔

對策：只有單一小型複製按鈕元件進入 client bundle；Prompt 與其餘頁面內容保持 SSR，不引入第三方剪貼簿套件。

## 15. 回滾策略

此功能不涉及資料庫、帳號或使用者資料 migration，可分層回滾：

1. 複製功能異常：先移除或停用 `CopyPromptButton`，保留可手動選取的 Prompt 原文。
2. 個別 Prompt 品質不足：從資料清單暫時移除該卡片，不影響其他 Prompt。
3. 導覽造成密度問題：保留頁面與 sitemap，只調整頁尾或本站導覽入口。
4. 整頁需要撤回：移除路由與所有入口，同步更新 sitemap、audit 與測試；因沒有後端資料，不需要資料回復程序。

## 16. 後續方向

下列項目不屬於第一版，應依實際使用回饋另立 TODO：

- 依當前課程或案例自動帶入頁面 permalink 的「帶著這頁問 AI」。
- 提供世界書條目分析、角色卡格式整理或 Regex 安全檢查等進階 Prompt。
- Prompt 版本與更新日期標示。
- 英文 Prompt 或其他語言版本。
- 可在瀏覽器本地組合欄位、但不送出資料的 Prompt Builder。
- 匿名且不含使用者內容的「複製次數」統計；導入前需另做隱私與必要性評估。
