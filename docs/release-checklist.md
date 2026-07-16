# Release checklist

## 程式與內容

- [ ] 凍結大型功能，確認 changelog 與版本。
- [ ] 執行 `npm ci`、`npm run quality`、`npm audit --audit-level=high`。
- [ ] 15 課、77 題、34 速查、12 案例、15 字典驗證通過。
- [ ] 確認 `/og.png` 已由發布負責人產生，且為 1200×630。

## 必須由發布負責人完成的人工 QA

- [ ] Chrome、Edge、Firefox、Safari；360px、768px、1280px。
- [ ] 鍵盤完成課程題、排序題、案例載入與 Playground。
- [ ] 200% zoom、深淺色、reduced motion、螢幕閱讀器抽查。
- [ ] 逐頁像素／點擊 QA，確認導覽、篩選、複製與焦點。

## Sites hosting（只由發布負責人執行）

- [ ] 使用 Sites hosting 建立 preview，確認 HTTPS 與深層路由重新整理。
- [ ] 設定正式 URL／網域與 `NEXT_PUBLIC_SITE_URL`。
- [ ] 執行 `npm run audit:production -- <production-url>` 或正式 URL smoke 流程。
- [ ] 檢查 robots、sitemap、favicon、manifest、OG 圖與 404。
- [ ] 建立 release tag，保存上一個可用 artifact／版本。

本 repository 不提供會與 Sites Hosting 衝突的公開 GitHub deployment。
