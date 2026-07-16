"use client";
import type { Exercise } from "@/lib/grading/types";
import { buildReviewQueue, reviewPriority } from "@/lib/practice/review-queue";
import { useLearningState } from "@/lib/storage/use-learning-state";
import { ExercisePanel } from "@/components/exercise/ExercisePanel";
export function ReviewPractice({ exercises }: { exercises: Exercise[] }) { const state=useLearningState(); const queue=buildReviewQueue(exercises,state); return queue.length?<><p>依「最近失敗、失敗次數、看過答案、多次嘗試」排序。連續通過兩次後移出。</p>{queue.map((exercise)=><section key={exercise.id}><p className="review-priority">複習優先度 {reviewPriority(exercise,state)}</p><ExercisePanel exercise={exercise}/></section>)}</>:<div className="practice-empty"><h2>目前沒有錯題</h2><p>答錯、嘗試多次或看過答案的題目會出現在這裡。</p></div>; }
