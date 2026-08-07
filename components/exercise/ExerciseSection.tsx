"use client";
import Link from "@/components/common/BaseLink";
import type { Exercise } from "@/lib/grading/types";
import { useLearningState } from "@/lib/storage/use-learning-state";
import { exampleItems } from "@/content/examples/index";
import { glossaryItems } from "@/content/glossary/index";
import { ExercisePanel } from "./ExercisePanel";
export function ExerciseSection({ exercises }: { exercises: Exercise[] }) {
 const state=useLearningState();if(!exercises.length)return null;const passed=exercises.filter((exercise)=>state.exerciseProgress[exercise.id]?.passed).length;const lessonId=exercises[0].lessonId;const relatedExamples=exampleItems.filter((item)=>item.lessonIds.includes(lessonId));const relatedTerms=glossaryItems.filter((item)=>item.lessonIds.includes(lessonId));
 return <section className="exercise-section" aria-labelledby="interactive-exercises"><header><p className="eyebrow">Interactive practice</p><h2 id="interactive-exercises">站內互動練習</h2><p>可先執行觀察結果，再按「檢查答案」。參考答案不是唯一寫法，系統以行為測試判分。</p><strong>{passed}/{exercises.length} 題通過</strong></header><nav className="exercise-jump" aria-label="練習快速導覽">{exercises.map((exercise)=><a key={exercise.id} href={`#${exercise.id}`}>{exercise.order}</a>)}</nav>{exercises.map((exercise)=><ExercisePanel key={exercise.id} exercise={exercise}/>)}{(relatedExamples.length>0||relatedTerms.length>0)&&<aside className="lesson-related"><h2>相關案例與術語</h2><p>{relatedExamples.map((item)=><Link key={item.id} href={`/examples/${item.slug}`}>{item.title}</Link>)}{relatedTerms.map((item)=><Link key={item.id} href={`/glossary#${item.id}`}>{item.termZh}（{item.termEn}）</Link>)}</p></aside>}</section>
}
