"use client";

import Link from "@/components/common/BaseLink";
import { useEffect, useState } from "react";
import { readLearningState } from "@/lib/storage/progress-store";

export type LessonSummary = { id: string; order: number; slug: string; title: string; description: string; readingMinutes: number; exerciseCount: number; status: string };

export function StageLessons({ title, description, lessons }: { title: string; description: string; lessons: LessonSummary[] }) {
  const [completed, setCompleted] = useState<string[]>([]);
  useEffect(() => {
    const refresh = () => setCompleted(readLearningState(window.localStorage).completedLessonIds);
    refresh(); window.addEventListener("learning-state-change", refresh); return () => window.removeEventListener("learning-state-change", refresh);
  }, []);
  const done = lessons.filter((lesson) => completed.includes(lesson.id)).length;
  const percent = Math.round(done / lessons.length * 100);
  return <section className="stage-section"><div className="stage-heading"><div><p>{done}/{lessons.length} 完成</p><h2>{title}</h2><span>{description}</span></div><strong>{percent}%</strong></div><div className="progress-track"><span style={{ width: `${percent}%` }} /></div><ol className="course-list">{lessons.map((lesson) => <li key={lesson.id} className={completed.includes(lesson.id) ? "is-complete" : ""}><Link href={`/learn/${lesson.slug}`}><span className="lesson-number">{String(lesson.order).padStart(2, "0")}</span><div><h3>{lesson.title}</h3><p>{lesson.description}</p><small>{lesson.readingMinutes} 分鐘 · {lesson.exerciseCount ? `${lesson.exerciseCount} 個練習段落` : "觀念與實作"}</small></div><span className="completion-mark" aria-label={completed.includes(lesson.id) ? "已完成" : "未完成"}>{completed.includes(lesson.id) ? "✓" : "→"}</span></Link></li>)}</ol></section>;
}
