import type { Exercise, ExerciseType } from "../grading/types.ts";
import type { LearningState } from "../storage/progress-store.ts";

export type PracticeStatus = "not-started" | "in-progress" | "passed" | "revealed";
export type PracticeFilters = { lessonId?: string; stage?: Exercise["stage"]; difficulty?: Exercise["difficulty"]; type?: ExerciseType; status?: PracticeStatus; incompleteOnly?: boolean; collection?: Exercise["collection"] };
export function exerciseStatus(exercise: Exercise, state: LearningState): PracticeStatus {
  const item = state.exerciseProgress[exercise.id];
  if (!item?.started) return "not-started";
  if (item.revealedAnswer) return "revealed";
  return item.passed ? "passed" : "in-progress";
}
export function selectQuestions(exercises: Exercise[], filters: PracticeFilters, state: LearningState) {
  return exercises.filter((exercise) => exercise.status === "published")
    .filter((exercise) => !filters.lessonId || exercise.lessonId === filters.lessonId)
    .filter((exercise) => !filters.stage || exercise.stage === filters.stage)
    .filter((exercise) => !filters.difficulty || exercise.difficulty === filters.difficulty)
    .filter((exercise) => !filters.type || exercise.type === filters.type)
    .filter((exercise) => !filters.collection || exercise.collection === filters.collection)
    .filter((exercise) => !filters.status || exerciseStatus(exercise, state) === filters.status)
    .filter((exercise) => !filters.incompleteOnly || !state.exerciseProgress[exercise.id]?.passed);
}
export function pickRandomQuestion(exercises: Exercise[], filters: PracticeFilters, state: LearningState, random = Math.random) {
  const candidates = selectQuestions(exercises, filters, state); if (!candidates.length) return undefined;
  return candidates[Math.min(candidates.length - 1, Math.floor(random() * candidates.length))];
}
