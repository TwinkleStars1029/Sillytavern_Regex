import type { Exercise, ExerciseAnswer } from "../../lib/grading/types.ts";

export const emptyAnswer = (): ExerciseAnswer => ({ pattern: "", flags: "", replacement: "", text: "", choiceId: "", ordering: [] });
export function defineExercise(value: Omit<Exercise, "version" | "status" | "starter" | "referenceAnswer" | "typicalWrongAnswer" | "stage" | "difficulty" | "collection"> & { input?: string; starter?: Partial<ExerciseAnswer>; referenceAnswer: Partial<ExerciseAnswer>; typicalWrongAnswer: Partial<ExerciseAnswer>; stage?: Exercise["stage"]; difficulty?: Exercise["difficulty"]; collection?: Exercise["collection"] }): Exercise {
  const order = Number(value.lessonId.replace(/\D/g, ""));
  const stage = value.stage ?? (order <= 5 ? "beginner" : order <= 10 ? "intermediate" : "applied");
  return { ...value, version: 1, status: "published", stage, difficulty: value.difficulty ?? "basic", collection: value.collection ?? "lesson", starter: { ...emptyAnswer(), input: value.input ?? "", ...value.starter }, referenceAnswer: { ...emptyAnswer(), ...value.referenceAnswer }, typicalWrongAnswer: { ...emptyAnswer(), ...value.typicalWrongAnswer } };
}
