import assert from "node:assert/strict";
import test from "node:test";
import { exercises } from "../../content/exercises/index.ts";
import { gradeExercise } from "../../lib/grading/grade-exercise.ts";
import { trustedReferenceRunner } from "../../lib/grading/reference-runner.ts";

test("lessons 1–5 contain the planned 33 exercises", () => {
  assert.deepEqual([1, 2, 3, 4, 5].map((order) => exercises.filter((item) => item.lessonId === `lesson-0${order}`).length), [3, 5, 8, 10, 7]);
});

test("every reference passes and every authored wrong fixture fails", async () => {
  for (const exercise of exercises) {
    assert.equal((await gradeExercise(exercise, exercise.referenceAnswer, trustedReferenceRunner)).passed, true, `${exercise.id} reference`);
    assert.equal((await gradeExercise(exercise, exercise.typicalWrongAnswer, trustedReferenceRunner)).passed, false, `${exercise.id} wrong fixture`);
  }
});

test("lessons 6–20 and three challenge stages meet catalog coverage", () => {
  assert.deepEqual([6,7,8,9,10].map((order) => exercises.filter((item) => item.lessonId === `lesson-${String(order).padStart(2,"0")}`).length), [5,5,5,5,5]);
  assert.deepEqual([11,12,13,14,15].map((order) => exercises.filter((item) => item.lessonId === `lesson-${order}`).length), [3,3,3,3,4]);
  assert.deepEqual([16,17,18,19,20].map((order) => exercises.filter((item) => item.lessonId === `lesson-${order}`).length), [3,3,3,3,4]);
  for (const stage of ["beginner","intermediate","applied"]) assert.ok(exercises.some((item) => item.collection === "challenge" && item.stage === stage));
  assert.equal(exercises.filter((item) => item.status === "published").length, 94);
});
