# Release checklist

## 程式與內容

- [ ] 凍結大型功能，確認 changelog 與版本。
- [ ] 執行 `npm ci`、`npm run quality`、`npm audit --audit-level=high`。
- [ ] 20 課、94 題、44 速查、17 案例、58 字典驗證通過。
- [ ] `/sillytavern`、`/sillytavern/regex` 與 `/sillytavern/world-info` 的分流、圖片、錨點及 canonical 驗證通過。
- [ ] `content/releases/index.ts`、`CHANGELOG.md` 與關於頁最新版本卡片的版本號一致。
- [ ] 確認 `/og.png` 已由發布負責人產生，且為 1200×630。

## 必須由發布負責人完成的人工 QA

- [ ] Chrome、Edge、Firefox、Safari；320px、390px、768px、1280px。
- [ ] 鍵盤完成課程題、排序題、案例載入與 Playground。
- [ ] 200% zoom、深淺色、reduced motion、螢幕閱讀器抽查。
- [ ] 逐頁像素／點擊 QA，確認導覽、篩選、複製與焦點。
- [ ] `/about` 最新版本卡片、`/changelog` 時間軸與 footer「版本更新」連結在手機與桌機寬度可正常閱讀與點擊。

## AI push 前確認

- [ ] 已閱讀根目錄 `AGENTS.md` 的 push 前規則。
- [ ] 已判斷本次修改是否需要版本更新紀錄，並在回覆中說明結果。
- [ ] 若需要版本更新，已同步更新 `CHANGELOG.md` 與 `content/releases/index.ts`。
- [ ] 已確認 `/about` 最新版本卡片、`/changelog`、`app/sitemap.ts` 與站內導覽連結一致。
- [ ] 已執行 `npm run prepush:release`，或列出未執行原因與風險。

## GitHub Pages（只由發布負責人執行）

- [ ] 在 repository 的 Settings → Pages 將 Source 設為 GitHub Actions。
- [ ] 推送 `main`，確認 Deploy GitHub Pages workflow 的 build、audit 與 deploy 全部通過。
- [ ] 確認正式 URL 為 `https://twinklestars1029.github.io/Sillytavern_Regex/`。
- [ ] 執行 `npm run audit:production -- <production-url>` 或正式 URL smoke 流程。
- [ ] 檢查 robots、sitemap、favicon、manifest、OG 圖與 404。
- [ ] 建立 release tag，保存上一個可用 artifact／版本。
