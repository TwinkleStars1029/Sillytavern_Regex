import type { Metadata } from "next";
import Link from "@/components/common/BaseLink";
import { StageLessons, type LessonSummary } from "@/components/lesson/StageLessons";
import { getLessonSummaries } from "@/lib/content/loader";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata("課程總覽", "依初階、進階與應用三階段瀏覽 15 堂酒館 Regex 教材。", "/learn");
const stageInfo = {
  beginner: ["第一階段 · 初階", "建立 Regex 的搜尋、跳脫、量詞與捕捉直覺。"],
  intermediate: ["第二階段 · 進階", "控制跨行、貪婪、前後文與 flags。"],
  applied: ["第三階段 · 應用", "把 Regex 用在真實的酒館輸出與介面。"],
} as const;

export default function LearnIndex() {
  const summaries = getLessonSummaries();
  return <main className="standard-page"><header className="page-hero"><p className="eyebrow">Curriculum</p><h1>課程總覽</h1><p>依照順序閱讀最容易建立完整觀念；你也可以直接挑一堂需要的主題。</p></header><section className="course-introduction"><div><p className="eyebrow">開始之前 · 00</p><h2>Regex 在 SillyTavern 裡是做什麼的？</h2><p>先用搜尋與取代的日常概念，理解 Regex 能幫你整理哪些對話內容。</p></div><Link className="button primary" href="/learn/introduction">閱讀前言 →</Link></section>{Object.entries(stageInfo).map(([stage, [title, description]]) => <StageLessons key={stage} title={title} description={description} lessons={summaries.filter((item) => item.lesson.stage === stage).map((item): LessonSummary => ({ ...item.lesson, readingMinutes: item.readingMinutes, exerciseCount: item.exerciseCount }))} />)}</main>;
}
