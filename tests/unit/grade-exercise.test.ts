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

test("accepts equivalent multiline syntax when it meets requirements and scenarios", async () => {
  const exercise = exercises.find((item) => item.id === "l06-e01")!;
  const report = await gradeExercise(exercise, { ...exercise.referenceAnswer, pattern: "<story>.*?</story>", flags: "gs" }, trustedReferenceRunner);
  assert.equal(report.passed, true);
});

test("reports a missing required flag as a writing requirement", async () => {
  const exercise = exercises.find((item) => item.id === "l01-e01")!;
  const report = await gradeExercise(exercise, exercise.typicalWrongAnswer, trustedReferenceRunner);
  assert.equal(report.passed, false);
  assert.equal(report.requirementResults.find((item) => item.id === "require-flag-g")?.passed, false);
});

test("a required lesson technique can fail even when one result happens to match", async () => {
  const base = exercises.find((item) => item.id === "l06-e01")!;
  const exercise = { ...base, scenarios: [{ ...base.scenarios[0], input: "<story>A</story>", expectedMatches: ["<story>A</story>"] }], requirements: [...base.requirements, { id: "lazy", label: "使用非貪婪量詞", type: "required-technique" as const, value: "lazy-quantifier" as const, required: true, hint: "在量詞後加上 ?。" }] };
  const answer = { ...base.referenceAnswer, pattern: "<story>[\\s\\S]*</story>" };
  const report = await gradeExercise(exercise, answer, trustedReferenceRunner);
  assert.equal(report.scenarioResults[0].passed, true);
  assert.equal(report.requirementResults.find((item) => item.id === "lazy")?.passed, false);
  assert.equal(report.passed, false);
});

test("returns named scenarios and actionable hints", async () => {
  const exercise = exercises.find((item) => item.id === "l04-e02")!;
  const report = await gradeExercise(exercise, exercise.typicalWrongAnswer, trustedReferenceRunner);
  assert.ok(report.scenarioResults.length > 0);
  assert.ok(report.scenarioResults.every((item) => item.label && item.hint));
});

test("syntax errors block scenario execution", async () => {
  const exercise = exercises.find((item) => item.id === "l01-e01")!;
  const report = await gradeExercise(exercise, { ...exercise.referenceAnswer, pattern: "[" }, trustedReferenceRunner);
  assert.equal(report.passed, false);
  assert.equal(report.scenarioResults.length, 0);
  assert.ok(report.blockingErrors.length > 0);
});

test("turns a runner timeout into a timed-out grade", async () => {
  const exercise = exercises.find((item) => item.id === "l01-e02")!;
  const report = await gradeExercise(exercise, exercise.referenceAnswer, async () => ({ ok: false, error: { code: "TIMEOUT", message: "timeout" } }));
  assert.equal(report.passed, false);
  assert.equal(report.status, "timed-out");
});

test("does not pass a long open-design answer that omits required concepts", async () => {
  const exercise = exercises.find((item) => item.id === "l05-e07")!;
  const report = await gradeExercise(exercise, { ...exercise.referenceAnswer, text: "這是一段長度足夠，但只重複空泛敘述且完全沒有回答資料如何從輸入流向輸出的設計說明。" }, trustedReferenceRunner);
  assert.equal(report.passed, false);
  assert.equal(report.requirementResults.some((item) => item.type === "required-text-concepts" && !item.passed), true);
});
