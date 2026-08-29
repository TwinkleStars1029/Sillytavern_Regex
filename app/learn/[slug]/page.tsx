import type { Metadata } from "next";
import { absoluteSiteUrl } from "@/lib/site";
import { notFound } from "next/navigation";
import { MarkdownLesson } from "@/components/content/MarkdownLesson";
import { ExerciseSection } from "@/components/exercise/ExerciseSection";
import { LessonNavigation } from "@/components/lesson/LessonNavigation";
import { LessonObjectives } from "@/components/lesson/LessonObjectives";
import { LessonSidebar } from "@/components/lesson/LessonSidebar";
import { MobileTableOfContents } from "@/components/lesson/MobileTableOfContents";
import { TableOfContents } from "@/components/lesson/TableOfContents";
import { CompleteLessonButton } from "@/components/progress/CompleteLessonButton";
import { getExercisesForLesson } from "@/lib/content/exercises";
import { getLessonBySlug, getLessonContent, getLessonNavigation, getLessons } from "@/lib/content/loader";

type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams() { return getLessons().map((lesson) => ({ slug: lesson.slug })); }
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const lesson = getLessonBySlug((await params).slug); if (!lesson) return {};
  const url = absoluteSiteUrl(`/learn/${lesson.slug}`);
  return { title: `第 ${lesson.order} 課｜${lesson.title}`, description: lesson.description, alternates: { canonical: url }, openGraph: { title: `第 ${lesson.order} 課｜${lesson.title}`, description: lesson.description, url } };
}
export default async function LessonPage({ params }: Props) {
  const lesson = getLessonBySlug((await params).slug); if (!lesson) notFound();
  const content = getLessonContent(lesson); const navigation = getLessonNavigation(lesson); const exercises = getExercisesForLesson(lesson.id);
  return <main className="lesson-page"><aside className="lesson-left"><LessonSidebar lessons={getLessons()} currentId={lesson.id} /></aside><div className="lesson-main"><header className="lesson-hero"><p className="eyebrow">第 {lesson.order} 課 · {lesson.stage}</p><h1>{lesson.title}</h1><p>{lesson.description}</p><div className="lesson-meta"><span>約 {content.readingMinutes} 分鐘</span><span>{exercises.length ? `${exercises.length} 題互動練習` : "含觀念與實作"}</span></div></header><LessonObjectives objectives={lesson.objectives} /><MobileTableOfContents items={content.toc} /><MarkdownLesson source={content.markdown} toc={content.toc} /><ExerciseSection exercises={exercises} /><div className="lesson-complete"><p>讀完了嗎？標記完成後，首頁與課程總覽會同步更新。</p><CompleteLessonButton lessonId={lesson.id} /></div><LessonNavigation {...navigation} /></div><aside className="lesson-right"><TableOfContents items={content.toc} /></aside></main>;
}
