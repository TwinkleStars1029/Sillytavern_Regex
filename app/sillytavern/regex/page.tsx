import type { Metadata } from "next";
import Link from "@/components/common/BaseLink";
import { MarkdownLesson } from "@/components/content/MarkdownLesson";
import { MobileTableOfContents } from "@/components/lesson/MobileTableOfContents";
import { TableOfContents } from "@/components/lesson/TableOfContents";
import { regexAppendixDocument } from "@/lib/content/course-documents";
import { absoluteSiteUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "SillyTavern Regex 設定指南",
  description: "尋找正規表示式(Find Regex)、取代為(Replace With)、影響條目(Affects)、暫時性(Ephemerality)與規則範圍說明。",
  alternates: { canonical: absoluteSiteUrl("/sillytavern/regex") },
  openGraph: {
    title: "SillyTavern Regex 設定指南",
    description: "把課程規則安全掛進 SillyTavern 的完整操作指南。",
    url: absoluteSiteUrl("/sillytavern/regex"),
  },
};

export default function SillyTavernRegexPage() {
  return <main className="guide-lesson-page">
    <article className="guide-main prose-page">
      <header className="page-hero">
        <p className="eyebrow">Unofficial Regex setup guide</p>
        <h1>SillyTavern Regex 設定指南</h1>
        <p>把課程裡寫好的尋找正規表示式(Find Regex)與取代為(Replace With)掛進 SillyTavern，並正確設定影響條目(Affects)、執行模式與順序。</p>
      </header>
      <aside className="document-note"><strong>內容維護狀態</strong><p>介面圖片基準：SillyTavern 1.18.0（繁體中文、深色主題）；依官方 Regex 與 Reasoning 文件核對，最後核對：2026-08-15。</p></aside>
      <MobileTableOfContents items={regexAppendixDocument.toc} />
      <MarkdownLesson source={regexAppendixDocument.markdown} toc={regexAppendixDocument.toc} />
      <nav className="document-navigation" aria-label="Regex 設定指南後續導覽">
        <Link href="/sillytavern">回到酒館設定</Link>
        <Link className="button primary" href="/sillytavern/world-info">查看世界書設定指南 →</Link>
      </nav>
    </article>
    <aside className="guide-toc-column">
      <TableOfContents items={regexAppendixDocument.toc} />
    </aside>
  </main>;
}
