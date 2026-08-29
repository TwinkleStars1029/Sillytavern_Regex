# AI 工作規則

## 專案範圍

這個 repository 是 Regex Tavern / SillyTavern Regex 教學網站。請優先遵守現有程式結構、測試腳本與內容資料來源，不要為了單一任務重排無關檔案。

## Push 前必做

當使用者要求 push、提交、發布、release、部署或上傳 GitHub 前，AI 必須先檢查本次修改是否需要版本更新紀錄。

若本次修改包含使用者可見的功能、內容、頁面、導覽、教材、題庫、SillyTavern 指南、站務資訊或品質檢查調整，必須同步確認並視需要更新：

- `CHANGELOG.md`
- `content/releases/index.ts`
- `docs/release-checklist.md`
- `/about` 最新版本卡片顯示的版本
- `/changelog` 完整版本更新紀錄
- `app/sitemap.ts` 與站內導覽連結

若判斷本次修改不需要版本更新，也必須在回覆中明確說明理由。

Push 前至少執行：

- `npm run prepush:release`

如果因時間、環境或既有失敗導致無法完成檢查，必須在回覆中列出未完成項目、失敗原因與風險，不可直接略過。

## 發布與瀏覽器

除非使用者明確要求，AI 不應自行發布到正式環境。若使用者禁止使用瀏覽器，只能做程式層面的型別、測試、建置與靜態檢查，並在結束時列出需要使用者人工確認的 UI 項目。
