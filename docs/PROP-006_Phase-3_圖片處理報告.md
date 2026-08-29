# PROP-006 Phase 3：圖片處理報告

處理日期：2026-08-15

## 1. 執行結果

四張 SillyTavern 介面圖已完成隱私檢查、WebP 轉檔、語意化命名、清晰度複查與檔案預算驗證。第四張 Test Mode 圖可同時看見代表性 Input、轉換後 Output 與成功結果。

圖片提供者確認四張圖使用 **SillyTavern 1.18.0**；介面語言為繁體中文、主題為深色。版本資訊已寫入圖片 manifest 與 `/sillytavern` 頁首維護狀態。

## 2. 隱私與內容檢查

逐張以原尺寸檢查，未發現以下資訊：

- API key、帳號或登入資訊。
- 伺服器位址、本機路徑或其他連線資訊。
- 真實聊天、角色私密資料或可識別個人的內容。

圖 1 與圖 2 顯示的 script 名稱屬於教材示例；圖 3 使用「隱藏思維鏈」示例規則。畫面與附錄目前採用的繁體中文欄位對照一致。

## 3. 網站圖片

| 網站檔案 | 尺寸 | 檔案大小 | 用途 |
| --- | --- | ---: | --- |
| `01-find-regex-area.webp` | 1178 × 1194 | 78,294 bytes | 從 Extensions 找到 Regex 區域 |
| `02-regex-panel-overview.webp` | 923 × 1190 | 72,264 bytes | Regex 主面板與三種 script 清單 |
| `03-regex-editor-overview.webp` | 889 × 1191 | 87,090 bytes | Regex script 編輯器欄位與選項 |
| `04-test-mode.webp` | 798 × 1231 | 71,414 bytes | 使用 Input／Output 驗證隱藏 thinking 規則 |

四張合計 309,062 bytes；每張低於 400 KB，合計低於 1.6 MB 預算。轉檔採高品質 WebP，逐張放大確認中文小字、控制項與標號保持清楚，沒有改寫或拼接介面文字。

網站資產放在 `public/images/sillytavern/`。原始 PNG 移至 `assets/source/sillytavern/` 保存，不會由網站公開載入，也不再以 `1.png`～`4.png` 留在 repository 根目錄。

## 4. 自動驗證

`validate:sillytavern` 現在會檢查：

- 三張 manifest 圖片實際存在且可讀。
- 檔案格式為 WebP。
- 實際寬高與 manifest 完全一致。
- 單張不超過 400 KB，介面導覽圖合計不超過 1.6 MB。
- 擷取資料至少要有版本，或明確說明版本無法取得的原因。
- 圖片語言與主題資料不可空白。

## 5. 未輸出衍生裁切圖的理由

圖 2 與圖 3 的標號和主要欄位在轉檔後仍清楚；元件已提供原尺寸連結，且必要定義會由相鄰文字清單完整說明。目前沒有證據顯示需要增加四張行動版裁切，因此先避免重複資產。Phase 5 的 390 px／320 px 實際頁面驗收若顯示小字難以定位，再由相同來源圖輸出對應裁切。

## 6. Phase 3 結論

Phase 3 已完成。四張必要圖片均已處理並納入 manifest 與自動驗證，版本基準鎖定為 SillyTavern 1.18.0。下一步進入 Phase 4，重排附錄並插入介面導覽及 Test Mode 圖片。
