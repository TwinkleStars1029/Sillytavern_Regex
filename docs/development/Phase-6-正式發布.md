# Phase 6：正式發布

> 階段定位：完成內容、品質、安全、效能與部署的正式上線準備  
> 前置條件：Phase 0～5 的 P0 功能完成  
> 階段產物：可公開使用的 production 網站、部署流程與發布後維護機制

---

## 1. 階段目標

將已完成的網站從「功能可用」提升為「可公開發布且能持續維護」。

本階段不應加入大型新功能，重點是修正問題、完成內容校對、建立正式部署與確認所有核心流程可靠。

---

## 2. 開發內容

### 2.1 全站內容校對

- 校對繁體中文、標點與術語一致性。
- 核對每課標題、摘要、目標與前置課程。
- 核對 Regex、Flags、Replace 與顯示結果。
- 確認第 1～15 課順序與上下課導航。
- 清除 placeholder、TODO、測試文字與失效連結。
- published 頁面不可出現未說明的空白區塊。

### 2.2 SillyTavern 文件核對

- 核對 Regex 擴充欄位名稱。
- 核對 flags、Affects、Ephemerality、Global／Scoped。
- 核對 `/setinput` 或相關 slash command 說明。
- 標示最後核對日期。
- 加入非官方教學聲明。

### 2.3 可用性與無障礙

- 完整鍵盤操作。
- focus 順序合理。
- 對比度符合 WCAG AA。
- 表單 label 與錯誤關聯正確。
- 動態結果使用適當 aria-live。
- 支援 reduced motion。
- 觸控目標大小足夠。

### 2.4 安全審查

- 重新驗證 Regex Worker timeout。
- 重新驗證 HTML sandbox 與 CSP。
- 檢查所有 `innerHTML` 使用。
- 檢查 URL 分享狀態與資料外洩風險。
- 確認不保存聊天內容、API key 或角色資料。
- 檢查依賴安全更新與授權。

### 2.5 效能最佳化

- 分析 bundle。
- 教材頁不預載完整 Playground。
- lazy-load 重型互動元件。
- 壓縮與正確尺寸化圖片。
- 限制字型與字重。
- 移除未使用 CSS 與程式碼。
- 檢查長課程頁效能。

### 2.6 SEO 與分享

- 每頁唯一 title、description、canonical。
- sitemap 與 robots。
- Open Graph 與分享圖。
- 404 頁。
- favicon 與 web manifest；PWA 離線功能可另列後續。
- 結構化 heading 與語言標記。

### 2.7 Production 部署

- 決定 GitHub Pages、Cloudflare Pages、Netlify 或 Vercel。
- 設定 production URL 與 base path。
- 建立 preview deployment。
- 主分支通過 CI 才能部署。
- 建立自訂網域與 HTTPS；如有。
- 驗證重新整理深層路由不會 404。

### 2.8 監測與維護

- 建立發布版本號與 changelog。
- 建立問題回報入口。
- 建立定期失效連結檢查。
- 建立依賴更新流程。
- 建立教材更新與回歸測試流程。
- 分析服務如非必要可不加入；若加入，不得收集 Playground 內容。

### 2.9 備份與回復

- repository 為主要版本來源。
- 發布前建立 tag。
- 保留上一個可用 production artifact 或版本。
- 文件化回復流程。
- 確認 localStorage schema 更新不會破壞使用者進度。

---

## 3. 預計新增／異動檔案

### 3.1 新增檔案

| 路徑 | 用途 |
|---|---|
| `.github/workflows/deploy.yml` | 正式部署流程 |
| `.github/workflows/link-check.yml` | 定期外部連結檢查 |
| `CHANGELOG.md` | 版本變更紀錄 |
| `SECURITY.md` | 安全問題回報方式 |
| `CONTRIBUTING.md` | 內容與程式貢獻規則；若專案公開 |
| `docs/release-checklist.md` | 每次發布檢查表 |
| `docs/rollback.md` | 回復上一版本流程 |
| `public/favicon.svg` | 網站圖示 |
| `public/og/default.png` | 預設分享圖 |
| `public/site.webmanifest` | 網站基本 manifest |
| `tests/e2e/production-smoke.spec.ts` | 正式站 smoke test |
| `tests/security/html-preview.spec.ts` | HTML 預覽攻擊案例 |
| `tests/security/regex-timeout.spec.ts` | 回溯與 timeout 案例 |
| `scripts/audit-production.ts` | production URL 基本稽核 |

### 3.2 異動檔案

| 路徑 | 異動內容 |
|---|---|
| `astro.config.mjs` | production URL、base、sitemap 與安全設定 |
| `src/layouts/SiteLayout.astro` | 完整 SEO、OG 與 canonical |
| `src/pages/about.astro` | 非官方聲明、版本與回報入口 |
| `src/pages/404.astro` | 正式錯誤導覽 |
| `src/styles/*.css` | 對比、focus、reduced motion 與效能修正 |
| `src/components/playground/HtmlPreview.*` | 依安全測試修正 |
| `src/lib/regex/worker-client.ts` | 依壓力測試調整限制 |
| `src/lib/storage/*.ts` | 最終 schema migration |
| `.github/workflows/ci.yml` | 完整 quality gate |
| `package.json` | release、audit 與 smoke scripts |
| `README.md` | 正式站、本機開發與部署說明 |
| `docs/網站開發手冊.md` | 同步最終技術決策與已知限制 |

---

## 4. 建議實作順序

1. 凍結大型功能。
2. 完成內容與官方文件核對。
3. 執行無障礙、安全與效能稽核。
4. 修正所有 P0、P1 發布阻斷問題。
5. 完成 SEO 與 production 設定。
6. 建立 deploy、preview 與 rollback。
7. 執行完整回歸測試。
8. 建立 release tag 並發布。
9. 對正式 URL 執行 smoke test。

---

## 5. 手動驗收任務

### 5.1 內容

- [ ] 由人逐課閱讀第 1～15 課。
- [ ] 抽查所有程式碼區塊的複製結果。
- [ ] 抽查每課至少一題參考答案。
- [ ] 速查與案例中的規則可實際執行。
- [ ] 全站沒有可見 TODO、placeholder 或測試資料。
- [ ] 非官方聲明清楚可見。

### 5.2 核心流程

- [ ] 新使用者從首頁完成第 1 課一題。
- [ ] 重新開啟網站後進度存在。
- [ ] 從案例載入 Playground 並複製規則。
- [ ] 進入練習中心完成綜合題。
- [ ] 錯誤 Regex、timeout、空輸入都能恢復。

### 5.3 裝置與瀏覽器

- [ ] Chrome 最新穩定版。
- [ ] Edge 最新穩定版。
- [ ] Firefox 最新穩定版。
- [ ] Safari 最新穩定版。
- [ ] 360px、768px、1280px。
- [ ] Windows、macOS 或 iOS 至少實機抽查。
- [ ] 觸控與鍵盤主要流程。

### 5.4 無障礙

- [ ] 僅鍵盤可完成核心流程。
- [ ] focus 不會消失或被遮擋。
- [ ] 螢幕閱讀器可理解欄位與錯誤。
- [ ] 深色與淺色對比合格。
- [ ] 放大至 200% 仍可操作。
- [ ] reduced motion 設定有效。

### 5.5 安全

- [ ] `<script>`、事件屬性與危險 URL 不執行。
- [ ] iframe 無法讀取父頁資料。
- [ ] 災難性 Regex 不凍結 UI。
- [ ] 分享 URL 不包含未經同意的聊天全文。
- [ ] localStorage 不保存敏感輸入。

### 5.6 部署

- [ ] preview URL 可供審查。
- [ ] production URL 使用 HTTPS。
- [ ] 深層路由直接開啟與重新整理正常。
- [ ] 404 頁正常。
- [ ] sitemap、robots、favicon、OG 圖可存取。
- [ ] rollback 流程實際演練一次。

---

## 6. 自動驗收任務

### 6.1 Quality gate

```text
npm ci
npm run format:check
npm run lint
npm run typecheck
npm run validate:content
npm run validate:exercises
npm run validate:examples
npm run check:links
npm run test
npm run build
npm run test:e2e
npm run test:security
```

以上任一必要指令失敗，production deployment 必須停止。

### 6.2 自動檢查

- [ ] 所有 published 路由可產生頁面。
- [ ] 所有內部連結有效。
- [ ] 所有參考答案與案例預期輸出通過。
- [ ] 無重複 title、canonical 或 slug。
- [ ] HTML 預覽攻擊 fixtures 不會執行。
- [ ] Regex timeout fixtures 在上限內終止。
- [ ] localStorage 所有歷史 schema fixture 可升級。
- [ ] bundle 不超過設定預算。
- [ ] production build 無未處理警告。

### 6.3 Production smoke test

- [ ] 首頁 HTTP 成功。
- [ ] 第 1 課與第 15 課可直接開啟。
- [ ] Playground asset 載入成功。
- [ ] 一題可執行與判分。
- [ ] sitemap 與 robots 可讀取。
- [ ] 404 回應與頁面正確。
- [ ] 靜態資源沒有混合內容或錯誤 base path。

### 6.4 定期自動化

- [ ] 每週外部連結檢查。
- [ ] 定期依賴安全掃描。
- [ ] 每次內容修改重跑題目參考答案。
- [ ] 每次部署後執行 production smoke test。

---

## 7. 發布阻斷條件

出現以下任一情況不得發布：

- 任一 published 課程無法開啟。
- 參考答案無法通過自己的測試。
- 使用者 HTML 可在父頁執行 script。
- 高成本 Regex 可凍結主 UI。
- 主要手機流程無法完成。
- 使用者進度升級會大量遺失。
- CI 或 production build 失敗。
- 存在明確的敏感資料收集或洩漏。

---

## 8. 完成條件

- 全站內容、Regex 規則與官方文件已核對。
- 無障礙、安全、效能與多瀏覽器驗收通過。
- CI、preview、production 與 rollback 流程完成。
- production smoke test 通過。
- 已建立 release tag 與 changelog。
- 發布後維護與問題回報方式已文件化。

---

## 9. 發布後觀察

上線後第一週應特別觀察：

- 404 與失效連結回報。
- 特定瀏覽器 Regex 相容性問題。
- 手機輸入區與虛擬鍵盤問題。
- 判題誤判的題目。
- Playground timeout 頻率。
- 教材中使用者最常回報看不懂的段落。

上述觀察應轉成 issue，依嚴重度排入修正，不直接在 production 上進行未記錄的臨時修改。

---

## 10. 不在本階段範圍

- 大型新功能。
- 帳號系統。
- 社群投稿。
- 雲端同步。
- 重新設計整套題目資料格式；若發現根本性問題，應返回對應 Phase 修正並重新回歸測試。
