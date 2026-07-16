# Security Policy

## 回報安全問題

請勿在公開 issue 貼出可利用細節、聊天內容、角色資料、API key 或其他敏感資料。若 repository 啟用了 GitHub Security Advisories，請使用私密安全回報；否則先以 repository 維護者公開提供的私人聯絡管道索取回報方式。

請附上受影響版本、最小重現步驟、預期影響與建議修正。本站不需要任何真實聊天資料即可重現問題。

## 安全邊界

- Regex 在獨立 Worker 執行，預設 400ms timeout，輸入上限 100,000 字元。
- HTML 預覽先清理，再放入沒有權限的 sandbox iframe，並使用獨立 CSP。
- localStorage 只保存課程／題目進度與顯示偏好；sessionStorage 的 Playground 載入資料讀取後即移除。
- 本站不收集 API key、角色卡或聊天內容，也不執行 SillyTavern slash command。

安全修正完成後會加入回歸測試與 changelog。
