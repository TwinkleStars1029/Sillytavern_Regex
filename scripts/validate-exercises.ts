import { exercises } from "../content/exercises/index.ts";
import { gradeExercise } from "../lib/grading/grade-exercise.ts";
import { trustedReferenceRunner } from "../lib/grading/reference-runner.ts";
import { exerciseTypes } from "../lib/grading/types.ts";

const errors: string[] = [];
const fail = (id: string, message: string) => errors.push(`${id}: ${message}`);
const expectedCounts: Record<string, number> = { "lesson-01": 3, "lesson-02": 5, "lesson-03": 8, "lesson-04": 10, "lesson-05": 7, "lesson-06": 5, "lesson-07": 5, "lesson-08": 5, "lesson-09": 5, "lesson-10": 5, "lesson-11": 3, "lesson-12": 3, "lesson-13": 3, "lesson-14": 3, "lesson-15": 3 };
const behavioral = new Set(["regex-find", "regex-replace", "fix-regex", "flags", "open-design", "ordering"]);

if (exercises.length !== 77) fail("catalog", `expected 77 exercises, found ${exercises.length}`);
const ids = new Set<string>();
for (const exercise of exercises) {
  if (ids.has(exercise.id)) fail(exercise.id, "duplicate id");
  ids.add(exercise.id);
  if (!exerciseTypes.includes(exercise.type)) fail(exercise.id, `unknown type ${exercise.type}`);
  if (exercise.status !== "published") fail(exercise.id, "must be published");
  if (exercise.hints.length < 2 || exercise.hints.length > 3) fail(exercise.id, "must provide 2–3 hints");
  if (!exercise.explanation.trim()) fail(exercise.id, "missing explanation");
  if (!exercise.tests.some((test) => test.visibility === "public")) fail(exercise.id, "missing public test");
  if (behavioral.has(exercise.type) && (exercise.tests.some((test) => test.input !== undefined) || exercise.type === "ordering")) {
    const visible = exercise.tests.filter((test) => test.visibility === "public");
    const hidden = exercise.tests.filter((test) => test.visibility === "hidden");
    if (!hidden.length) fail(exercise.id, "behavioral exercise needs a hidden test");
    if (exercise.type !== "ordering" && hidden.length && visible.some((item) => hidden.some((secret) => item.input === secret.input))) fail(exercise.id, "hidden input duplicates a public input");
  }
  const reference = await gradeExercise(exercise, exercise.referenceAnswer, trustedReferenceRunner);
  if (!reference.passed) fail(exercise.id, `reference answer failed (${reference.errors.join("; ") || reference.cases.filter((item) => !item.passed).map((item) => item.id).join(", ")})`);
  const wrong = await gradeExercise(exercise, exercise.typicalWrongAnswer, trustedReferenceRunner);
  if (wrong.passed) fail(exercise.id, "typical wrong answer unexpectedly passed");
}
for (const stage of ["beginner", "intermediate", "applied"]) if (!exercises.some((exercise) => exercise.collection === "challenge" && exercise.stage === stage && exercise.status === "published")) fail(`challenge-${stage}`, "missing published stage challenge");
for (const [lessonId, count] of Object.entries(expectedCounts)) {
  const list = exercises.filter((exercise) => exercise.lessonId === lessonId).sort((a, b) => a.order - b.order);
  if (list.length !== count) fail(lessonId, `expected ${count}, found ${list.length}`);
  if (list.some((exercise, index) => exercise.order !== index + 1)) fail(lessonId, "orders must be continuous from 1");
}

if (errors.length) {
  console.error(`Exercise validation failed (${errors.length})\n${errors.map((item) => `- ${item}`).join("\n")}`);
  process.exitCode = 1;
} else {
  console.log(`Exercise validation passed: ${exercises.length} exercises, all reference answers pass and wrong fixtures fail.`);
}
