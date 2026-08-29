import type { Metadata } from "next";
import { StageLessons, type LessonSummary } from "@/components/lesson/StageLessons";
import { ClearProgressButton } from "@/components/progress/ClearProgressButton";
import { ExerciseProgressSummary } from "@/components/progress/ExerciseProgressSummary";
import { exercises } from "@/lib/content/exercises";
import { getLessonSummaries, getLessons } from "@/lib/content/loader";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata("學習進度", "查看課程與互動練習進度。", "/progress");
export default function ProgressPage() {
  const summaries = getLessonSummaries();
  const lessons: LessonSummary[] = summaries.map((item) => ({ ...item.lesson, readingMinutes: item.readingMinutes, exerciseCount: exercises.filter((exercise) => exercise.lessonId === item.lesson.id).length }));
  const slugById = new Map(getLessons().map((lesson) => [lesson.id, lesson.slug]));
  const exerciseLinks = exercises.map((exercise) => ({ id: exercise.id, title: exercise.title, lessonSlug: slugById.get(exercise.lessonId) ?? "" }));
  return <main className="standard-page"><header className="page-hero"><p className="eyebrow">Local progress</p><h1>學習進度</h1><p>課程與練習進度保存在你的瀏覽器，不會上傳，也不需要登入。</p></header><ExerciseProgressSummary exercises={exerciseLinks} /><StageLessons title="全部課程" description="完成閱讀後可標記課程；20 課皆有站內互動練習。" lessons={lessons} /><section className="danger-zone"><h2>清除本機進度</h2><p>這會移除課程完成狀態、練習作答紀錄與偏好設定。</p><ClearProgressButton /></section></main>;
}
