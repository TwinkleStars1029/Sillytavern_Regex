import type { Metadata } from "next";
import Link from "@/components/common/BaseLink";
import { absoluteSiteUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "SillyTavern 設定指南",
  description: "依需求選擇 Regex Extension 或世界書設定指南，把課程內容放進正確的 SillyTavern 介面。",
  alternates: { canonical: absoluteSiteUrl("/sillytavern") },
  openGraph: {
    title: "SillyTavern 設定指南",
    description: "Regex Extension 與世界書的繁體中文操作指南。",
    url: absoluteSiteUrl("/sillytavern"),
  },
};

const guides = [
  {
    number: "01",
    eyebrow: "After generation",
    title: "Regex Extension 設定指南",
    description: "把 Find Regex 與 Replace With 掛進 SillyTavern，設定 Affects、Ephemerality、script 範圍、順序與 Test Mode。",
    outcome: "適合：清理、隱藏、重排或渲染模型已經輸出的文字。",
    href: "/sillytavern/regex",
    action: "開啟 Regex 設定指南 →",
  },
  {
    number: "02",
    eyebrow: "Before generation",
    title: "世界書設定指南",
    description: "建立世界書與條目，設定一般 Key、Regex Key、Optional Filter、Scan Depth、預算、插入順序與遞迴。",
    outcome: "適合：在模型生成之前，依情境提供人物、地點、事件或規則資料。",
    href: "/sillytavern/world-info",
    action: "開啟世界書設定指南 →",
  },
] as const;

export default function SillyTavernPage() {
  return <main className="standard-page">
    <header className="page-hero">
      <p className="eyebrow">Unofficial setup guides</p>
      <h1>SillyTavern 設定指南</h1>
      <p>先看你要改的是哪一段資料流：Regex Extension 在模型輸出後轉換文字；世界書在模型生成前選擇並插入知識。</p>
    </header>
    <aside className="document-note"><strong>內容維護狀態</strong><p>兩份介面圖片皆以 SillyTavern 1.18.0（繁體中文、深色主題）為基準；最後核對：2026-08-22。介面位置及翻譯仍可能隨版本調整。</p></aside>
    <section className="setup-guide-grid" aria-label="SillyTavern 設定指南選擇">
      {guides.map((guide) => <article key={guide.href}>
        <span className="setup-guide-number" aria-hidden="true">{guide.number}</span>
        <p className="eyebrow">{guide.eyebrow}</p>
        <h2>{guide.title}</h2>
        <p>{guide.description}</p>
        <strong>{guide.outcome}</strong>
        <Link className="button primary" href={guide.href}>{guide.action}</Link>
      </article>)}
    </section>
    <section className="course-ending">
      <h2>還是不確定？看有沒有 Replace</h2>
      <p>需要把匹配文字換掉、刪掉或包成 HTML，使用 Regex Extension；只想讓符合情境的背景資料進入 Prompt，使用世界書 Key。</p>
    </section>
  </main>;
}
