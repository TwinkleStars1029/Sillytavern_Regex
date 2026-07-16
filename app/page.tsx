import Link from "@/components/common/BaseLink";
import { ProgressSummary } from "@/components/progress/ProgressSummary";
import { getLessons } from "@/lib/content/loader";

const stages = [
  { name: "初階 · 建立直覺", range: "第 1～5 課", body: "從搜尋、跳脫、量詞與捕捉開始，完成第一條酒館規則。" },
  { name: "進階 · 控制匹配", range: "第 6～10 課", body: "處理貪婪、多行、前後文與 flags，讓規則更穩定。" },
  { name: "應用 · 組成系統", range: "第 11～15 課", body: "把思考、正文、狀態與互動選項整理成完整輸出。" },
];

export default function Home() {
  const lessons = getLessons();
  return <main className="home-page">
    <section className="hero"><p className="eyebrow">Interactive Regex Learning</p><h1>看懂符號，<br />打造你的聊天介面。</h1><p>15 堂繁體中文教材，陪你從最簡單的文字搜尋，走到能維護的角色卡輸出規則。</p><div className="hero-actions"><Link className="button primary" href="/learn/introduction">從前言開始</Link><Link className="button secondary" href={`/learn/${lessons[0].slug}`}>直接進入第 1 課</Link><Link className="button secondary" href="/playground">開啟自由 Playground</Link></div></section>
    <section className="home-progress" aria-labelledby="continue-title"><div><p className="eyebrow">你的學習</p><h2 id="continue-title">從上次的位置繼續</h2></div><ProgressSummary lessons={lessons.map(({ id, slug, title }) => ({ id, slug, title }))} /></section>
    <section aria-labelledby="path-title"><div className="section-heading"><div><p className="eyebrow">Learning path</p><h2 id="path-title">三階段，逐步完成 15 堂課</h2></div><Link href="/learn">查看完整課程 →</Link></div><div className="stage-grid">{stages.map((stage, index) => <article key={stage.name}><span>0{index + 1}</span><p>{stage.range}</p><h3>{stage.name}</h3><p>{stage.body}</p></article>)}</div></section>
    <aside className="unofficial-note"><strong>關於這份教材</strong><p>本站是獨立製作的非官方 SillyTavern 學習資源，不代表 SillyTavern 專案立場。範例請先在測試訊息中確認，再套用到正式角色卡。</p><Link href="/about">閱讀完整聲明</Link></aside>
  </main>;
}
