# Regex Tavern 互動教室

專為 SillyTavern 使用者設計的繁體中文 Regex 靜態教材網站。目前包含 20 課教材，涵蓋 Regex 基礎、回應處理與世界書索引；另有 94 題行為式互動練習、安全 Playground、練習／錯題中心、44 個速查模板、17 個教材案例及 58 個術語。

這是獨立製作的非官方教學資源。第三方產品名稱僅用於說明相容性與教學情境；本專案與 SillyTavern 專案、維護者及相關服務沒有隸屬、合作或背書關係，也不包含第三方 Logo 或專有素材。

線上版本：**https://twinklestars1029.github.io/Sillytavern_Regex/**

## 本機開發

需求：Node.js 22.13.0 以上與 npm 10 以上。

```powershell
npm ci
npm run dev
```

正式版本以 Vinext 靜態匯出，並由 GitHub Actions 自動部署至 GitHub Pages。

## 品質閘門

```powershell
npm run quality
```

此命令依序執行 format、lint、typecheck、內容／無障礙稽核、20 課／94 題／案例驗證、連結、unit/security、production build、bundle budget、production audit、smoke 與 E2E。

## 安全與隱私

- Regex 在獨立 Web Worker 執行；預設 400ms timeout，輸入上限 100,000 字元，匹配上限 5,000 筆。
- HTML 預覽先經白名單清理，再放入無權限 sandbox iframe，並套用獨立 CSP。
- localStorage 只保存課程／題目進度與顯示偏好；案例載入資料使用一次性 sessionStorage，不把大型輸入放入 URL。
- 本站不收集聊天內容、角色卡、API key，也不執行 SillyTavern slash command。

## 主要路由

```text
/learn/[slug]             20 課教材與課內題
/playground               安全 Regex 實驗室
/practice                 篩選、隨機與 session
/practice/challenges      三階段與總挑戰
/practice/review          錯題重練
/cheatsheets              模板速查
/examples/[slug]          資料驅動案例
/glossary                 Regex／SillyTavern 字典
/learn/introduction       課程前言
/sillytavern              Regex／世界書設定指南入口
/sillytavern/regex        Regex Extension 完整設定附錄
/sillytavern/world-info   世界書完整設定附錄
/progress                 本機學習進度
```

## 文件

- [English README](README.md)
- [CHANGELOG](CHANGELOG.md)
- [安全政策](SECURITY.md)
- [貢獻指南](CONTRIBUTING.md)
- [發布檢查表](docs/release-checklist.md)
- [Rollback 流程](docs/rollback.md)
- [完整開發手冊](docs/網站開發手冊.md)
