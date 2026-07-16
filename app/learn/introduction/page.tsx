import type { Metadata } from "next";
import Link from "@/components/common/BaseLink";
import { MarkdownLesson } from "@/components/content/MarkdownLesson";
import { introductionDocument } from "@/lib/content/course-documents";
import { getLessons } from "@/lib/content/loader";
import { absoluteSiteUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "前言：Regex 在 SillyTavern 裡是做什麼的？",
  description: "開始十五堂課以前，先認識 Regex 能替 SillyTavern 對話完成哪些文字整理工作。",
  alternates: { canonical: absoluteSiteUrl("/learn/introduction") },
  openGraph: {
    title: "前言：Regex 在 SillyTavern 裡是做什麼的？",
    description: "開始十五堂課以前，先認識 Regex 能替 SillyTavern 對話完成哪些文字整理工作。",
    url: absoluteSiteUrl("/learn/introduction"),
  },
};

export default function IntroductionPage() {
  const firstLesson = getLessons()[0];
  return <main className="standard-page prose-page">
    <header className="page-hero">
      <p className="eyebrow">課程導讀 · 00</p>
      <h1>Regex 在 SillyTavern 裡是做什麼的？</h1>
      <p>開始學習符號以前，先理解 Regex 能幫你整理什麼，以及它做不到什麼。</p>
    </header>
    <MarkdownLesson source={introductionDocument.markdown} toc={introductionDocument.toc} />
    <nav className="document-navigation" aria-label="前言後續導覽">
      <Link href="/learn">← 返回課程總覽</Link>
      <Link className="button primary" rel="next" href={`/learn/${firstLesson.slug}`}>開始第 1 課 →</Link>
    </nav>
  </main>;
}
