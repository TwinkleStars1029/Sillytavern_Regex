import assert from "node:assert/strict";
import test from "node:test";
import { clearLearningState, defaultLearningState, migrateLearningState, readLearningState, STORAGE_KEY, toggleLesson, updateExerciseProgress, writeLearningState, type StorageLike } from "../../lib/storage/progress-store.ts";

class MemoryStorage implements StorageLike {
  value = new Map<string, string>();
  getItem(key: string) { return this.value.get(key) ?? null; }
  setItem(key: string, value: string) { this.value.set(key, value); }
  removeItem(key: string) { this.value.delete(key); }
}

test("uses safe defaults for empty or corrupted storage", () => {
  const storage = new MemoryStorage();
  assert.deepEqual(readLearningState(storage), defaultLearningState());
  storage.setItem(STORAGE_KEY, "{invalid");
  assert.deepEqual(readLearningState(storage), defaultLearningState());
});

test("migrates legacy lesson arrays and sanitizes preferences", () => {
  assert.deepEqual(migrateLearningState(["lesson-01", "lesson-01", 4]).completedLessonIds, ["lesson-01"]);
  const migrated = migrateLearningState({ version: 999, completedLessonIds: ["lesson-02", null], theme: "unknown", fontScale: "large" });
  assert.equal(migrated.version, 3); assert.equal(migrated.theme, "system"); assert.equal(migrated.fontScale, "large"); assert.deepEqual(migrated.exerciseProgress, {});
});

test("tracks exercise attempts, pass state and revealed answers without losing prior success", () => {
  let state = updateExerciseProgress(defaultLearningState(), "l01-e01", { started: true, version: 1 });
  state = updateExerciseProgress(state, "l01-e01", { attempted: true, passed: true, version: 1 });
  state = updateExerciseProgress(state, "l01-e01", { attempted: true, passed: false, revealedAnswer: true, version: 1 });
  assert.deepEqual(state.exerciseProgress["l01-e01"], { version: 1, started: true, passed: true, attempts: 2, revealedAnswer: true, failures: 1, consecutivePasses: 0, lastPassed: false });
  assert.equal(migrateLearningState({ version: 1, completedLessonIds: ["lesson-01"] }).version, 3);
});

test("persists, toggles and clears progress", () => {
  const storage = new MemoryStorage();
  const completed = toggleLesson(defaultLearningState(), "lesson-01");
  writeLearningState(storage, completed);
  assert.deepEqual(readLearningState(storage).completedLessonIds, ["lesson-01"]);
  assert.deepEqual(toggleLesson(completed, "lesson-01").completedLessonIds, []);
  clearLearningState(storage); assert.equal(storage.getItem(STORAGE_KEY), null);
});
