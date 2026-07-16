import assert from "node:assert/strict";
import test from "node:test";
import { exercises } from "../../content/exercises/index.ts";
import { gradeExercise } from "../../lib/grading/grade-exercise.ts";
import { trustedReferenceRunner } from "../../lib/grading/reference-runner.ts";

test("grades by behavior instead of requiring the reference pattern string", async () => {
  const exercise = exercises.find((item) => item.id === "l01-e01")!;
  const report = await gradeExercise(exercise, { ...exercise.referenceAnswer, pattern: "(?:鳴人)" }, trustedReferenceRunner);
  assert.equal(report.passed, true);
});

test("enforces required flags and rejects a typical wrong answer", async () => {
  const exercise = exercises.find((item) => item.id === "l01-e01")!;
  const report = await gradeExercise(exercise, exercise.typicalWrongAnswer, trustedReferenceRunner);
  assert.equal(report.passed, false); assert.match(report.errors.join(" "), /g/);
});

test("reports hidden totals without changing behavioral grading", async () => {
  const exercise = exercises.find((item) => item.id === "l04-e02")!;
  const report = await gradeExercise(exercise, exercise.referenceAnswer, trustedReferenceRunner);
  assert.equal(report.passed, true); assert.ok(report.hiddenTotal > 0); assert.equal(report.hiddenPassed, report.hiddenTotal);
});

test("turns a runner timeout into a timed-out grade", async () => {
  const exercise = exercises.find((item) => item.id === "l01-e02")!;
  const report = await gradeExercise(exercise, exercise.referenceAnswer, async () => ({ ok: false, error: { code: "TIMEOUT", message: "timeout" } }));
  assert.equal(report.passed, false); assert.equal(report.timedOut, true);
});
