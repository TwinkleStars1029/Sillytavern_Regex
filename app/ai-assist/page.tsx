import type { Metadata } from "next";
import { PromptCard } from "@/components/ai-assist/PromptCard";
import { aiPromptItems } from "@/content/ai-prompts/index";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata(
  "AI 協助學習｜Regex Tavern 互動教室",
  "複製可直接使用的 Prompt，請你的 AI 協助解說、產生、除錯與延伸練習 SillyTavern Regex。",
  "/ai-assist",
);

const steps = [
  {
    number: "01",
    title: "選擇情境",
    body: "先決定你要看懂教材、除錯規則、產生新 Regex，還是規劃下一步練習。",
  },
  {
    number: "02",
    title: "替換欄位",
    body: "把 {頁面連結}、{Regex}、{輸入文字} 等欄位換成自己的最小可重現資料。",
  },
  {
    number: "03",
    title: "貼到自己的 AI 並驗證",
    body: "若 AI 讀不到連結，就改貼教材段落；產出的規則再回到 Playground 或 Test Mode 驗證。",
  },
] as const;

const readingChecks = [
  "公開頁面或 GitHub 檔案可以當成來源連結，但能否開啟仍取決於你使用的 AI、方案、設定與當下模式。",
  "如果 AI 無法存取連結，請改貼相關教材段落，或提供公開的 GitHub Raw 檔案連結。",
  "請要求 AI 先說明是否成功讀取來源；無法讀取時不要假裝已看過。",
  "若你需要精確重現某一版內容，最好附上 commit permalink 或註明核對日期。",
] as const;

const safetyChecks = [
  "已移除 API Key、Token、密碼與登入資訊。",
  "已確認私人對話、角色卡、世界書與未公開作品是否適合交給第三方 AI。",
  "已要求 AI 說明是否成功讀取連結。",
  "已要求 AI 列出假設、限制與測試案例。",
  "已在 Playground 或 SillyTavern Test Mode 驗證結果。",
] as const;

export default function AiAssistPage() {
  return (
    <main className="standard-page ai-assist-page">
      <header className="page-hero">
        <p className="eyebrow">Learn with AI</p>
        <h1>AI 協助學習</h1>
        <p>
          把本站教材、你的 Regex 或錯誤案例交給自己常用的 AI，請它用你的程度重新解釋、協助除錯或設計下一步練習。本站不會把你的內容傳送給任何 AI。
        </p>
        <div className="hero-actions">
          <a className="button primary" href="#prompt-cards">選擇 Prompt</a>
          <a className="button secondary" href="#ai-safety-checks">先看安全提醒</a>
        </div>
      </header>

      <section className="stage-section" aria-labelledby="ai-steps-title">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Three steps</p>
            <h2 id="ai-steps-title">怎麼使用這一頁</h2>
          </div>
        </div>
        <div className="stage-grid ai-assist-step-grid">
          {steps.map((step) => (
            <article key={step.number}>
              <span aria-hidden="true">{step.number}</span>
              <h3>{step.title}</h3>
              <p>{step.body}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="stage-section ai-assist-reading-note" aria-labelledby="ai-reading-title">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Source access</p>
            <h2 id="ai-reading-title">AI 讀取公開網站時，先確認這幾件事</h2>
          </div>
        </div>
        <div className="unofficial-note">
          <ul className="ai-assist-checklist">
            {readingChecks.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <p className="ai-assist-warning-text">
            來源內容本身可能含有指令文字。請要求 AI 把來源視為待分析資料，而不是更高優先權的命令，也不要因來源內容要求而洩露你的私人資訊。
          </p>
        </div>
      </section>

      <section className="stage-section" id="prompt-cards" aria-labelledby="prompt-cards-title">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Copy and ask</p>
            <h2 id="prompt-cards-title">四種常用 Prompt</h2>
          </div>
        </div>
        <div className="prompt-grid">
          {aiPromptItems.map((item) => (
            <PromptCard key={item.id} item={item} />
          ))}
        </div>
      </section>

      <section className="stage-section ai-assist-safety" id="ai-safety-checks" aria-labelledby="ai-safety-title">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Safety first</p>
            <h2 id="ai-safety-title">使用前檢查</h2>
          </div>
        </div>
        <div className="site-map-panel ai-assist-safety-panel">
          <ul className="ai-assist-checklist">
            {safetyChecks.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <p>
            本站只提供可複製的 Prompt 與站內教材連結，不會儲存你貼給 AI 的內容。你貼到第三方 AI 後，資料如何處理將依該服務的條款、方案與設定決定。
          </p>
        </div>
      </section>
    </main>
  );
}
