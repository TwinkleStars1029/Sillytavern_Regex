import type { Exercise } from "../grading/types.ts";
import type { LearningState } from "../storage/progress-store.ts";

export function reviewPriority(exercise: Exercise, state: LearningState) {
  const item = state.exerciseProgress[exercise.id]; if (!item || item.consecutivePasses >= 2) return 0;
  return (item.lastPassed === false ? 100 : 0) + item.failures * 10 + (item.revealedAnswer ? 5 : 0) + (item.attempts >= 2 ? 2 : 0);
}
export function buildReviewQueue(exercises: Exercise[], state: LearningState) {
  return exercises.filter((exercise) => exercise.status === "published" && reviewPriority(exercise, state) > 0).toSorted((a, b) => reviewPriority(b, state) - reviewPriority(a, state));
}
