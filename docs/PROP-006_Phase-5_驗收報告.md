# PROP-006 Phase 5：驗收報告

驗收日期：2026-08-15
狀態：自動驗收完成，人工視覺驗收待補

## 1. 已通過的自動驗收

- `format:check`、Lint、TypeScript typecheck。
- 內容 schema、內容 audit、無障礙靜態 audit。
- `validate:sillytavern`：3 個介面面板、4 張 WebP、309,062 bytes、SillyTavern 1.18.0、integration active。
- 78 題練習與 12 個案例內容驗證。
- 104 個本機 Markdown 連結。
- 108 項主要測試、7 項安全測試、7 項 production smoke、8 項 E2E。
- Production audit：38 條發布路由。
- GitHub Pages：42 條路由預先渲染，83 個產物稽核通過。
- Bundle：JavaScript 與 CSS 均低於預算。

E2E 已確認 `/sillytavern` 的正式 HTML 包含：

- SillyTavern 1.18.0 版本基準。
- 三個介面導覽 `<details>`。
- 四張 WebP 圖片路徑。
- 「五分鐘建立第一條規則」流程。
- 「規則沒作用時的檢查清單」。

## 2. 待補的人工視覺驗收

本次 in-app Browser 綁定 `127.0.0.1`，但 vinext 本機服務只監聽 IPv6 `localhost`；安全 URL 政策阻擋重新導向，且不允許改用其他瀏覽器手段繞過。因此下列項目尚未人工確認：

- 1280 px 桌面版。
- 390 px 與 320 px 手機版。
- 淺色與深色主題。
- 大字級與 200% 縮放。
- 展開三個面板後的圖片邊界、caption 與標號清單。
- 頁內導覽、下一步連結與「查看原尺寸」的實際焦點及跳轉。
- 各狀態是否無水平溢位、遮擋或裁切。

依安全規則沒有使用其他自動化瀏覽器、原始 CDP 或間接方式規避限制。

## 3. 人工檢查步驟

1. 執行 `npm run dev`。
2. 在一般瀏覽器開啟 `http://localhost:4173/sillytavern`；若顯示其他埠號，以終端輸出為準。
3. 依序檢查 1280、390、320 px。
4. 用頁首控制切換淺色／深色、一般／大字級。
5. 展開三個介面面板，確認圖片、caption、標號清單和原尺寸連結。
6. 檢查 Test Mode 圖、四個頁內導覽連結與下一步連結。
7. 在 200% 縮放下確認沒有水平溢位，正文仍可閱讀。

人工視覺項目通過後，才能將 PROP-006 從進行中移至完成區。
