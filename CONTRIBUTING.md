# Contributing

## 開始前

請先閱讀 [網站開發手冊](docs/網站開發手冊.md) 與 [development](docs/development/) 內的相關 Phase 文件。教材原始 Markdown 統一放在 [content/course](content/course/)；大型功能先提出設計討論，教材文字修改需與內容維護者確認。

## 內容規則

- 使用繁體中文與 JavaScript Regex 語意。
- 新題目必須有教學目的、public/hidden tests、2–3 個提示、可通過的參考答案與會失敗的典型錯誤。
- 新案例必須標明 SillyTavern 設定建議、限制及是否只模擬文字替換。
- 不提交真實聊天、角色卡、API key 或個人資料。

## 品質閘門

```powershell
npm ci
npm run quality
```

PR 應說明改動範圍、驗證結果與需要人工檢查的項目。不要加入未授權的 deployment workflow。
