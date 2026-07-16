"use client";
import Link from "@/components/common/BaseLink";
import { useLearningState } from "@/lib/storage/use-learning-state";

type Item = { id: string; lessonSlug: string; title: string };
export function ExerciseProgressSummary({ exercises }: { exercises: Item[] }) {
  const state = useLearningState();
  const passed = exercises.filter((item) => state.exerciseProgress[item.id]?.passed).length;
  const started = exercises.filter((item) => state.exerciseProgress[item.id]?.started).length;
  const next = exercises.find((item) => !state.exerciseProgress[item.id]?.passed);
  const percent = exercises.length ? Math.round(passed / exercises.length * 100) : 0;
  return <section className="exercise-progress-summary" aria-labelledby="exercise-progress-title"><div><p className="eyebrow">Interactive practice</p><h2 id="exercise-progress-title">互動練習進度</h2><p>已開始 {started} 題，通過 {passed}/{exercises.length} 題。資料只保存在這台裝置。</p></div><strong>{percent}%</strong><div className="progress-track"><span style={{ width: `${percent}%` }} /></div>{next && <Link className="button secondary" href={`/learn/${next.lessonSlug}#${next.id}`}>繼續：{next.title}</Link>}</section>;
}
