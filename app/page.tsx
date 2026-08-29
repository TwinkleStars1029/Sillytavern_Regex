import Link from "@/components/common/BaseLink";
import { ProgressSummary } from "@/components/progress/ProgressSummary";
import { getLessons } from "@/lib/content/loader";

const stages = [
  { name: "先讓規則抓得到", range: "第 1～5 課", body: "第一課不從外星密碼開始。我們先搜尋「鳴人」，把它換成「漩渦鳴人」。接著才看看句點、括號和長度不固定的文字要怎麼處理。" },
  { name: "再讓它知道哪裡該停", range: "第 6～10 課", body: "AI 多換一行、多寫一段，規則就一路吃到最後。這一階段要處理的，就是「能抓到，但抓太多」和「昨天成功，今天突然裝死」。" },
  { name: "AI 回覆優化", range: "第 11～15 課", body: "用 Regex 清理、擷取與重組 AI 回覆文字，再搭配 HTML／CSS 把正文、狀態與選項呈現成更好讀的面板。最後讓多條規則照順序合作，不再互相拆台。" },
  { name: "世界書搭配", range: "第 16～20 課", body: "把 Regex 用在世界書的關鍵字與觸發條件，整理角色別名、語境和掃描範圍。讓設定在需要時出場，無關時就先留在書裡。" },
];

export default function Home() {
  const lessons = getLessons();
  return <main className="home-page">
    <section className="hero"><p className="eyebrow">SillyTavern Regex 互動課程</p><h1>先別急著背 Regex。<br />先看它能替你的酒館做什麼。</h1><p>你可能會想說，Regex 那串符號是不是要全部背起來？沒有。我們會從最普通的文字搜尋開始，先讓規則抓得到，再讓它抓得準，最後把它用在 AI 回覆與世界書裡。</p><p>從「把兩個鳴人都換掉」開始，一路學到 AI 多換一行，規則也不會立刻躺平。</p><div className="hero-actions"><Link className="button primary" href="/learn/introduction">從前言開始</Link><Link className="button secondary" href="/learn">查看完整學習路線</Link><Link className="button secondary" href="/playground">我想先試試 Regex</Link></div></section>
    <section className="home-progress" aria-labelledby="continue-title"><div><p className="eyebrow">歡迎回來</p><h2 id="continue-title">從上次的位置繼續</h2></div><ProgressSummary lessons={lessons.map(({ id, slug, title }) => ({ id, slug, title }))} /></section>
    <section aria-labelledby="path-title"><div className="section-heading"><div><p className="eyebrow">Learning path</p><h2 id="path-title">四個階段，把「勉強能動」的規則變成可靠系統</h2><p>一條規則在測試器裡成功，還不代表它放進酒館也會成功。AI 會換行、漏標籤、改格式；多條規則還可能互相搶資料。那怎麼辦呢？我們就一層一層處理。</p></div><Link href="/learn">查看完整課程 →</Link></div><div className="stage-grid home-stage-grid">{stages.map((stage, index) => <article key={stage.name}><span>0{index + 1}</span><p>{stage.range}</p><h3>{stage.name}</h3><p>{stage.body}</p></article>)}</div></section>
    <aside className="unofficial-note"><strong>關於這份教材</strong><p>本站是獨立製作的非官方 SillyTavern 學習資源，不代表 SillyTavern 專案立場。範例請先在測試訊息中確認。看到結果符合預期，再套用到正式角色卡。</p><Link href="/about">閱讀完整聲明</Link></aside>
  </main>;
}
