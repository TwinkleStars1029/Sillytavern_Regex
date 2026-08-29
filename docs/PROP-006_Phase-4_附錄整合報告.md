# PROP-006 Phase 4：附錄整合報告

完成日期：2026-08-15

## 1. 目標

把原本按十個功能平鋪的 SillyTavern 附錄，重整成能直接完成任務的閱讀流程，正式插入四張已驗證圖片，並保留已核對正確的設定原理與除錯內容。

## 2. 新的內容結構

附錄重排為六個主要區域：

1. **開始前**：版本基準、非官方聲明、備份與安全測試提醒。
2. **SillyTavern Regex 介面介紹**：三個原生 `<details>` 面板，集中呈現入口、主面板與 script 編輯器。
3. **五分鐘建立第一條規則**：依序選 scope、填核心欄位、確認 flags、設定 Affects／Ephemerality、使用 Test Mode、儲存啟用與排序。
4. **重要設定為什麼這樣選**：完整保留 Affects、Ephemerality、Global／Preset／Scoped 與執行順序的原理。
5. **進階選項**：深度、巨集替換、Disabled、Run On Edit、Trim Out、Import／Export 與 Debugger。
6. **規則沒作用時的檢查清單**：檢查順序與前面的建立流程一致。

頁首新增四個精簡頁內連結：認識介面、跟著設定、理解重要設定、排除問題。

## 3. 圖片整合

- 圖 1～3 由 `sillytavern-ui-guide` 專區呈現；第一個面板預設展開，其他面板預設收合。
- 每個介面面板包含圖片、原尺寸連結、caption 與不依賴圖片的文字編號清單。
- 導覽區尾端新增「下一步：跟著建立第一條規則」連結。
- 圖 4 由 `sillytavern-shot` 插入「使用 Test Mode」步驟，正文先說明成功判斷方式，再呈現 Input／Output 畫面。
- 後續步驟以圖號與穩定 anchor 回看介面，不重複插入長圖。

## 4. 內容調整

- 「本課程建議預設」前移到操作流程開頭，讀者可以先照安全設定完成第一條規則。
- Name、Find Regex、Replace With 與 flags 合併到連續步驟，並補充 placeholder 不等於實際 Replace。
- Affects 與 Ephemerality 先給快速選擇，再於參考區解釋完整行為。
- Global／Preset／Scoped 的快速選擇與儲存差異分開呈現。
- 儲存、主清單啟用與拖曳排序納入主流程，不再只散落在參考段落。
- 保留官方 Regex／Reasoning 文件連結、SillyTavern 1.18.0 版本基準及既有字典標記。

## 5. 驗證強化

`validate:sillytavern` 現在強制要求：

- 附錄恰好有一個 `sillytavern-ui-guide`。
- 附錄恰好有一個 `sillytavern-shot`。
- Test Mode block 的 src、alt、caption、width、height 與 manifest 完全一致。
- 四張 WebP 均存在、格式與尺寸正確，單張及合計容量符合預算。

E2E 另外驗證頁面包含：SillyTavern 1.18.0、三個介面面板、四張圖片路徑、五分鐘流程與除錯清單。

## 6. Phase 4 結論

Phase 4 已完成，圖片整合狀態為 `active`。內容建置、108 項主要測試與 8 項 E2E 已通過。瀏覽器的 localhost URL 安全政策阻擋了本次手動頁面預覽，沒有改用其他瀏覽器手段繞過；多尺寸、深色與大字級的人工視覺驗收依原規劃留在 Phase 5。
