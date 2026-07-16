export const STORAGE_KEY = "sillytavern-regex-learning";
export const STORAGE_VERSION = 3;

export type ThemePreference = "system" | "light" | "dark";
export type FontScale = "small" | "medium" | "large";
export interface ExerciseProgress {
  version: number;
  started: boolean;
  passed: boolean;
  attempts: number;
  revealedAnswer: boolean;
  failures: number;
  consecutivePasses: number;
  lastPassed?: boolean;
}
export interface LearningState {
  version: 3;
  completedLessonIds: string[];
  exerciseProgress: Record<string, ExerciseProgress>;
  theme: ThemePreference;
  fontScale: FontScale;
  lastLessonId?: string;
}
export interface StorageLike { getItem(key: string): string | null; setItem(key: string, value: string): void; removeItem(key: string): void; }

export const defaultLearningState = (): LearningState => ({ version: STORAGE_VERSION, completedLessonIds: [], exerciseProgress: {}, theme: "system", fontScale: "medium" });
const themes = new Set<ThemePreference>(["system", "light", "dark"]);
const scales = new Set<FontScale>(["small", "medium", "large"]);

export function migrateLearningState(value: unknown): LearningState {
  if (Array.isArray(value)) return { ...defaultLearningState(), completedLessonIds: [...new Set(value.filter((item): item is string => typeof item === "string"))] };
  if (!value || typeof value !== "object") return defaultLearningState();
  const candidate = value as Record<string, unknown>;
  const completed = Array.isArray(candidate.completedLessonIds) ? candidate.completedLessonIds.filter((item): item is string => typeof item === "string") : [];
  const exerciseProgress: Record<string, ExerciseProgress> = {};
  if (candidate.exerciseProgress && typeof candidate.exerciseProgress === "object" && !Array.isArray(candidate.exerciseProgress)) {
    for (const [id, raw] of Object.entries(candidate.exerciseProgress as Record<string, unknown>)) {
      if (!raw || typeof raw !== "object" || Array.isArray(raw)) continue;
      const item = raw as Record<string, unknown>;
      exerciseProgress[id] = {
        version: Math.max(1, Number.isInteger(item.version) ? Number(item.version) : 1),
        started: Boolean(item.started), passed: Boolean(item.passed),
        attempts: Math.max(0, Number.isInteger(item.attempts) ? Number(item.attempts) : 0),
        revealedAnswer: Boolean(item.revealedAnswer), failures: Math.max(0, Number.isInteger(item.failures) ? Number(item.failures) : 0), consecutivePasses: Math.max(0, Number.isInteger(item.consecutivePasses) ? Number(item.consecutivePasses) : 0),
        ...(typeof item.lastPassed === "boolean" ? { lastPassed: item.lastPassed } : {}),
      };
    }
  }
  return {
    version: STORAGE_VERSION,
    completedLessonIds: [...new Set(completed)],
    exerciseProgress,
    theme: themes.has(candidate.theme as ThemePreference) ? candidate.theme as ThemePreference : "system",
    fontScale: scales.has(candidate.fontScale as FontScale) ? candidate.fontScale as FontScale : "medium",
    ...(typeof candidate.lastLessonId === "string" ? { lastLessonId: candidate.lastLessonId } : {}),
  };
}

export function updateExerciseProgress(state: LearningState, exerciseId: string, update: { started?: boolean; attempted?: boolean; passed?: boolean; revealedAnswer?: boolean; version?: number }): LearningState {
  const previous = state.exerciseProgress[exerciseId] ?? { version: update.version ?? 1, started: false, passed: false, attempts: 0, revealedAnswer: false, failures: 0, consecutivePasses: 0 };
  return {
    ...state,
    exerciseProgress: {
      ...state.exerciseProgress,
      [exerciseId]: {
        version: update.version ?? previous.version,
        started: previous.started || Boolean(update.started) || Boolean(update.attempted),
        passed: previous.passed || Boolean(update.passed),
        attempts: previous.attempts + (update.attempted ? 1 : 0),
        revealedAnswer: previous.revealedAnswer || Boolean(update.revealedAnswer),
        failures: previous.failures + (update.attempted && !update.passed ? 1 : 0),
        consecutivePasses: update.attempted ? (update.passed ? previous.consecutivePasses + 1 : 0) : previous.consecutivePasses,
        ...(update.attempted ? { lastPassed: Boolean(update.passed) } : previous.lastPassed === undefined ? {} : { lastPassed: previous.lastPassed }),
      },
    },
  };
}

export function readLearningState(storage?: StorageLike): LearningState {
  if (!storage) return defaultLearningState();
  try {
    const raw = storage.getItem(STORAGE_KEY);
    if (!raw) return defaultLearningState();
    return migrateLearningState(JSON.parse(raw));
  } catch { return defaultLearningState(); }
}

export function writeLearningState(storage: StorageLike | undefined, state: LearningState): LearningState {
  const safe = migrateLearningState(state);
  try { storage?.setItem(STORAGE_KEY, JSON.stringify(safe)); } catch { /* Storage may be disabled or full. */ }
  return safe;
}

export function toggleLesson(state: LearningState, lessonId: string): LearningState {
  const completed = new Set(state.completedLessonIds);
  if (completed.has(lessonId)) completed.delete(lessonId); else completed.add(lessonId);
  return { ...state, completedLessonIds: [...completed], lastLessonId: lessonId };
}

export function clearLearningState(storage?: StorageLike): LearningState {
  try { storage?.removeItem(STORAGE_KEY); } catch { /* ignore */ }
  return defaultLearningState();
}
