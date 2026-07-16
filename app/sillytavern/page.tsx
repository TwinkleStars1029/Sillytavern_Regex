import type { Metadata } from "next";
import Link from "@/components/common/BaseLink";
import { MarkdownLesson } from "@/components/content/MarkdownLesson";
import { appendixDocument } from "@/lib/content/course-documents";
import { absoluteSiteUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "SillyTavern Regex 設定指南",
  description: "Find Regex、Replace With、Affects、Ephemerality、Global/Scoped 與順序說明。",
  alternates: { canonical: absoluteSiteUrl("/sillytavern") },
  openGraph: {
    title: "SillyTavern Regex 設定指南",
    description: "Find Regex、Replace With、Affects、Ephemerality、Global/Scoped 與順序說明。",
    url: absoluteSiteUrl("/sillytavern"),
  },
};

export default function SillyTavernPage() {
  return <main className="standard-page prose-page">
    <header className="page-hero">
      <p className="eyebrow">Unofficial setup guide</p>
      <h1>SillyTavern Regex 設定指南</h1>
      <p>完整附錄：把課程裡寫好的 Find／Replace 掛進 SillyTavern，並正確設定作用範圍、執行模式與順序。</p>
    </header>
    <aside className="document-note"><strong>內容維護狀態</strong><p>依官方 Regex 文件核對；最後核對：2026-07-16。介面位置及中文翻譯仍可能隨版本調整。</p></aside>
    <MarkdownLesson source={appendixDocument.markdown} toc={appendixDocument.toc} />
    <nav className="document-navigation" aria-label="附錄後續導覽">
      <Link href="/cheatsheets">前往模板速查</Link>
      <Link className="button primary" href="/examples">查看完整案例 →</Link>
    </nav>
  </main>;
}
