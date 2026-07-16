"use client";

import { useState } from "react";
import { readLearningState, toggleLesson, writeLearningState } from "@/lib/storage/progress-store";
import { useLearningState } from "@/lib/storage/use-learning-state";

export function CompleteLessonButton({ lessonId }: { lessonId: string }) {
  const stored = useLearningState();
  const [override, setOverride] = useState<boolean>();
  const completed = override ?? stored.completedLessonIds.includes(lessonId);
  function toggle() {
    const next = toggleLesson(readLearningState(window.localStorage), lessonId);
    writeLearningState(window.localStorage, next);
    setOverride(next.completedLessonIds.includes(lessonId));
    window.dispatchEvent(new CustomEvent("learning-state-change"));
  }
  return <button className={`complete-button${completed ? " is-complete" : ""}`} type="button" aria-pressed={completed} onClick={toggle}>{completed ? "✓ 已完成這一課" : "標記為已完成"}</button>;
}
