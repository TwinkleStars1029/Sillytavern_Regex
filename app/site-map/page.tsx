import type { Metadata } from "next";
import Link from "@/components/common/BaseLink";
import { cheatsheetItems } from "@/content/cheatsheets/index";
import { exampleItems } from "@/content/examples/index";
import { glossaryItems } from "@/content/glossary/index";
import { exercises } from "@/lib/content/exercises";
import { getLessons } from "@/lib/content/loader";
import { pageMetadata } from "@/lib/metadata";
import { mobileNavigationGroups } from "@/lib/navigation";

export const metadata: Metadata = pageMetadata(
  "本站導覽",
  "依學習目標瀏覽 Regex Tavern 的課程、練習、工具、資料庫與 SillyTavern 設定指南。",
  "/site-map",
);

const stageLabels = {
  beginner: "初階 · 建立直覺",
  intermediate: "進階 · 控制匹配",
  applied: "應用 · 組成系統",
  worldbook: "世界書 · 建立索引",
} as const;

const startingPoints = [
  {
    number: "01",
    title: "第一次接觸 Regex",
    body: "先看課程前言，再從第 1 課建立文字搜尋的直覺。",
    links: [
      { href: "/learn/introduction", label: "閱讀課程前言" },
      { href: "/learn/regex-as-text-detector", label: "開始第 1 課" },
    ],
  },
  {
    number: "02",
    title: "手上已經有一條規則",
    body: "直接測試 Find、Flags 與 Replace，或從速查模板找相近寫法。",
    links: [
      { href: "/playground", label: "開啟 Playground" },
      { href: "/cheatsheets", label: "查看速查模板" },
    ],
  },
  {
    number: "03",
    title: "想解決一個實際情境",
    body: "從完整案例理解規則用途、執行順序、限制與常見失敗。",
    links: [
      { href: "/examples", label: "瀏覽案例庫" },
      { href: "/glossary", label: "查詢術語" },
    ],
  },
  {
    number: "04",
    title: "要在 SillyTavern 實際設定",
    body: "依需求選擇 Regex Extension 或世界書，對照欄位與測試流程完成設定。",
    links: [
      { href: "/sillytavern", label: "查看酒館設定指南" },
      { href: "/sillytavern/world-info", label: "建立世界書條目" },
    ],
  },
];

const [learningNavigation, toolsNavigation, sillytavernNavigation, siteNavigation] = mobileNavigationGroups;

export default function SiteMapPage() {
  const lessons = getLessons();
  const publishedExercises = exercises.filter((item) => item.status === "published");
  const publishedCheatsheets = cheatsheetItems.filter((item) => item.status === "published");
  const publishedExamples = exampleItems.filter((item) => item.status === "published");
  const publishedGlossary = glossaryItems.filter((item) => item.status === "published");

  return (
    <main className="standard-page site-map-page">
      <header className="page-hero">
        <p className="eyebrow">Site guide</p>
        <h1>本站導覽</h1>
        <p>
          不需要先理解網站架構。告訴自己現在想做什麼，就能找到下一站；下方也保留完整內容地圖，方便快速跳轉。
        </p>
      </header>

      <section aria-labelledby="start-title" className="site-map-start">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Choose a route</p>
            <h2 id="start-title">你現在想完成什麼？</h2>
          </div>
        </div>
        <div className="site-map-route-grid">
          {startingPoints.map((point) => (
            <article key={point.number}>
              <span aria-hidden="true">{point.number}</span>
              <h3>{point.title}</h3>
              <p>{point.body}</p>
              <ul>
                {point.links.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href}>{link.label} →</Link>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section aria-labelledby="all-pages-title" className="site-map-all">
        <header>
          <p className="eyebrow">All sections</p>
          <h2 id="all-pages-title">完整內容地圖</h2>
          <p>課程列出每一單元；可篩選的題庫與資料庫則保留單一入口，避免同一份目錄分散維護。</p>
        </header>

        <div className="site-map-section-grid">
          <section className="site-map-panel site-map-lessons" aria-labelledby="map-lessons">
            <div className="site-map-panel-heading">
              <div>
                <p className="eyebrow">{learningNavigation.eyebrow}</p>
                <h3 id="map-lessons">{learningNavigation.label}</h3>
              </div>
              <strong>{lessons.length} 課</strong>
            </div>
            <p><Link href="/learn/introduction">課程前言：Regex 在 SillyTavern 裡是做什麼的？</Link></p>
            {Object.entries(stageLabels).map(([stage, label]) => (
              <div className="site-map-lesson-stage" key={stage}>
                <h4>{label}</h4>
                <ol>
                  {lessons.filter((lesson) => lesson.stage === stage).map((lesson) => (
                    <li key={lesson.id}>
                      <Link href={`/learn/${lesson.slug}`}>
                        <span>{String(lesson.order).padStart(2, "0")}</span>
                        {lesson.title}
                      </Link>
                    </li>
                  ))}
                </ol>
              </div>
            ))}
            <p className="site-map-panel-action"><Link href="/learn">查看課程總覽與學習路線 →</Link></p>
            <ul className="site-map-link-list">
              {learningNavigation.items.slice(1).map((item) => {
                const description = item.href === "/practice" ? `${publishedExercises.length} 題，${item.description}` : item.description;
                return <li key={item.href}><Link href={item.href}>{item.label}<span>{description}</span></Link></li>;
              })}
              <li><Link href="/practice/challenges">綜合挑戰<span>練習跨觀念解題</span></Link></li>
              <li><Link href="/practice/review">錯題重練<span>回到尚未通過的題目</span></Link></li>
            </ul>
          </section>

          <div className="site-map-side-stack">
            <section className="site-map-panel" aria-labelledby="map-tools">
              <div className="site-map-panel-heading">
                <div><p className="eyebrow">{toolsNavigation.eyebrow}</p><h3 id="map-tools">{toolsNavigation.label}</h3></div>
              </div>
              <ul className="site-map-link-list">
                {toolsNavigation.items.map((item) => {
                  const description = item.href === "/cheatsheets" ? `${publishedCheatsheets.length} 個規則與指南`
                    : item.href === "/examples" ? `${publishedExamples.length} 個可篩選案例`
                      : item.href === "/glossary" ? `${publishedGlossary.length} 個常用術語`
                        : item.description;
                  return <li key={item.href}><Link href={item.href}>{item.label}<span>{description}</span></Link></li>;
                })}
              </ul>
            </section>

            <section className="site-map-panel" aria-labelledby="map-sillytavern">
              <div className="site-map-panel-heading">
                <div><p className="eyebrow">{sillytavernNavigation.eyebrow}</p><h3 id="map-sillytavern">{sillytavernNavigation.label}</h3></div>
              </div>
              <ul className="site-map-link-list">
                {sillytavernNavigation.items.map((item) => <li key={item.href}><Link href={item.href}>{item.label}<span>{item.description}</span></Link></li>)}
                <li><Link href="/sillytavern/regex">Regex Extension 設定<span>掛載、測試與除錯文字轉換規則</span></Link></li>
                <li><Link href="/sillytavern/world-info">世界書設定<span>建立條目、Key、掃描、預算與遞迴</span></Link></li>
              </ul>
            </section>

            <section className="site-map-panel" aria-labelledby="map-support">
              <div className="site-map-panel-heading">
                <div><p className="eyebrow">{siteNavigation.eyebrow}</p><h3 id="map-support">{siteNavigation.label}</h3></div>
              </div>
              <ul className="site-map-link-list">
                {siteNavigation.items.map((item) => <li key={item.href}><Link href={item.href}>{item.label}<span>{item.description}</span></Link></li>)}
              </ul>
            </section>
          </div>
        </div>
      </section>
    </main>
  );
}
