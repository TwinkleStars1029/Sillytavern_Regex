"use client";

import Link from "@/components/common/BaseLink";
import { useEffect, useState } from "react";
import { readLearningState } from "@/lib/storage/progress-store";

type LessonLink = { id: string; slug: string; title: string };
export function ProgressSummary({ lessons }: { lessons: LessonLink[] }) {
  const [completed, setCompleted] = useState<string[]>([]);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const refresh = () => { setCompleted(readLearningState(window.localStorage).completedLessonIds); setReady(true); };
    refresh(); window.addEventListener("learning-state-change", refresh); return () => window.removeEventListener("learning-state-change", refresh);
  }, []);
  const next = lessons.find((lesson) => !completed.includes(lesson.id)) ?? lessons.at(-1);
  const percent = Math.round((completed.filter((id) => lessons.some((lesson) => lesson.id === id)).length / lessons.length) * 100);
  return (
    <div className="progress-summary" aria-live="polite">
      <div><strong>{ready ? `${percent}%` : "—"}</strong><span>整體完成度</span></div>
      <div className="progress-track" aria-hidden="true"><span style={{ width: `${percent}%` }} /></div>
      {next && <Link className="button secondary" href={`/learn/${next.slug}`}>{completed.length ? `繼續：${next.title}` : "從第 1 課開始"}</Link>}
    </div>
  );
}
