"use client";

import Link from "@/components/common/BaseLink";
import { useEffect, useState } from "react";
import type { LessonStage } from "@/lib/content/schemas";
import { readLearningState } from "@/lib/storage/progress-store";

export type LessonGuide = { question: string; core: string; outcome: string };
export type LessonSummary = {
  id: string;
  order: number;
  slug: string;
  title: string;
  description: string;
  stage: LessonStage;
  readingMinutes: number;
  exerciseCount: number;
  status: string;
  guide?: LessonGuide;
};

const stageCheckpoints: Partial<Record<LessonStage, { title: string; description: string; href: string; label: string }>> = {
  beginner: {
    title: "先確認：你已經能把文字找出來、留下來、換掉了嗎？",
    description: "這一關會把搜尋、量詞、捕捉組與替換串在一起。不用追求一次答對；看得出自己卡在哪個觀念，就已經有收穫。",
    href: "/practice/challenges#beginner",
    label: "進行初階整合挑戰",
  },
  intermediate: {
    title: "現在來檢查：規則遇到真實輸出，還抓得準嗎？",
    description: "這一關會混合跨行、停止點、替代分支與 flags。重點不是背語法，而是知道規則為什麼在這裡停下來。",
    href: "/practice/challenges#intermediate",
    label: "進行中階整合挑戰",
  },
  applied: {
    title: "最後驗收：你能讓多條規則一起工作嗎？",
    description: "這一關要同時顧到資料結構、顯示責任與規則相依關係。完成後，再決定要不要挑戰整套課程的總整合題。",
    href: "/practice/challenges#applied",
    label: "進行應用整合挑戰",
  },
};

export function StageLessons({ title, description, lessons }: { title: string; description: string; lessons: LessonSummary[] }) {
  const [completed, setCompleted] = useState<string[]>([]);
  useEffect(() => {
    const refresh = () => setCompleted(readLearningState(window.localStorage).completedLessonIds);
    refresh();
    window.addEventListener("learning-state-change", refresh);
    return () => window.removeEventListener("learning-state-change", refresh);
  }, []);

  const done = lessons.filter((lesson) => completed.includes(lesson.id)).length;
  const percent = lessons.length ? Math.round((done / lessons.length) * 100) : 0;
  const firstStage = lessons[0]?.stage;
  const checkpoint = firstStage && lessons.every((lesson) => lesson.stage === firstStage) ? stageCheckpoints[firstStage] : undefined;

  return (
    <section className="stage-section" id={firstStage}>
      <div className="stage-heading">
        <div>
          <p>{done}/{lessons.length} 完成</p>
          <h2>{title}</h2>
          <span>{description}</span>
        </div>
        <strong>{percent}%</strong>
      </div>
      <div className="progress-track"><span style={{ width: `${percent}%` }} /></div>
      <ol className="course-list">
        {lessons.map((lesson) => (
          <li key={lesson.id} className={completed.includes(lesson.id) ? "is-complete" : ""}>
            <Link href={`/learn/${lesson.slug}`}>
              <span className="lesson-number">{String(lesson.order).padStart(2, "0")}</span>
              <div>
                <h3>{lesson.title}</h3>
                {lesson.guide ? (
                  <div className="lesson-guide">
                    <p><strong>這課先處理：</strong>{lesson.guide.question}</p>
                    <p><strong>核心觀念：</strong>{lesson.guide.core}</p>
                    <p><strong>上完你會：</strong>{lesson.guide.outcome}</p>
                  </div>
                ) : <p>{lesson.description}</p>}
                <small>{lesson.readingMinutes} 分鐘 · {lesson.exerciseCount ? `${lesson.exerciseCount} 個練習段落` : "觀念與實作"}</small>
              </div>
              <span className="completion-mark" aria-label={completed.includes(lesson.id) ? "已完成" : "未完成"}>{completed.includes(lesson.id) ? "✓" : "→"}</span>
            </Link>
          </li>
        ))}
      </ol>
      {checkpoint ? (
        <aside className="stage-checkpoint" aria-label={`${title}階段驗收`}>
          <div>
            <p className="eyebrow">Checkpoint · 階段驗收</p>
            <h3>{checkpoint.title}</h3>
            <p>{checkpoint.description}</p>
          </div>
          <div className="stage-checkpoint-actions">
            <Link className="button primary" href={checkpoint.href}>{checkpoint.label} →</Link>
            {firstStage === "applied" ? <Link className="button secondary" href="/practice/challenges#final">可選：全課程總挑戰 →</Link> : null}
          </div>
        </aside>
      ) : null}
    </section>
  );
}
