import type { Metadata } from "next";
import Link from "@/components/common/BaseLink";
import { MarkdownLesson } from "@/components/content/MarkdownLesson";
import { MobileTableOfContents } from "@/components/lesson/MobileTableOfContents";
import { TableOfContents } from "@/components/lesson/TableOfContents";
import { worldInfoAppendixDocument } from "@/lib/content/course-documents";
import { absoluteSiteUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "SillyTavern 世界書設定指南",
  description: "建立世界書與條目，設定一般 Key、Regex Key、Optional Filter、Scan Depth、預算、插入順序與遞迴。",
  alternates: { canonical: absoluteSiteUrl("/sillytavern/world-info") },
  openGraph: {
    title: "SillyTavern 世界書設定指南",
    description: "從建立第一筆條目到掃描、預算與遞迴除錯的完整繁體中文操作指南。",
    url: absoluteSiteUrl("/sillytavern/world-info"),
  },
};

export default function SillyTavernWorldInfoPage() {
  return <main className="guide-lesson-page">
    <article className="guide-main prose-page">
      <header className="page-hero">
        <p className="eyebrow">Unofficial World Info setup guide</p>
        <h1>SillyTavern 世界書設定指南</h1>
        <p>從世界資訊(World Info)入口建立條目，把一般 Key 或 Regex Key 放進正確欄位，並沿掃描、條件、預算與遞迴資料流完成驗證。</p>
      </header>
      <aside className="document-note"><strong>內容維護狀態</strong><p>介面圖片基準：SillyTavern 1.18.0、tag 51ad27f（繁體中文、深色主題）；依官方 World Info 文件與隔離實機畫面核對，最後核對：2026-08-22。</p></aside>
      <MobileTableOfContents items={worldInfoAppendixDocument.toc} />
      <MarkdownLesson source={worldInfoAppendixDocument.markdown} toc={worldInfoAppendixDocument.toc} />
      <nav className="document-navigation" aria-label="世界書設定指南後續導覽">
        <Link href="/sillytavern">回到酒館設定</Link>
        <Link className="button primary" href="/learn/world-info-regex-keys">從第 16 課理解設計原則 →</Link>
      </nav>
    </article>
    <aside className="guide-toc-column">
      <TableOfContents items={worldInfoAppendixDocument.toc} />
    </aside>
  </main>;
}
