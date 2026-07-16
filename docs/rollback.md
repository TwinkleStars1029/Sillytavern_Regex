# Rollback

1. 停止新的正式發布，不修改使用者本機資料。
2. 在版本紀錄中找出上一個通過完整 quality gate 的 release tag 或 GitHub Pages artifact。
3. 將上一個可用版本重新部署到 GitHub Pages；若需修復 `main`，使用可追溯的 revert commit，不覆寫歷史。
4. 對首頁、第 1／15 課、Playground、sitemap、robots、404 與深層案例頁執行 smoke test。
5. 記錄失敗版本、影響、回復時間與根因 issue。
6. 修正後重新跑完整 gate；不要直接在 production 做未記錄的臨時修改。

localStorage schema migration 必須向前相容。回復舊版前，確認舊版會忽略未知欄位，而不清除整個 `sillytavern-regex-learning` key。
