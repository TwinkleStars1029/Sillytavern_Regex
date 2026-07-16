import type { RegexExecutionRequest, RegexExecutionResponse } from "../regex/types.ts";

export const exerciseTypes = ["regex-find", "regex-replace", "predict-match", "predict-groups", "multiple-choice", "fix-regex", "flags", "open-design", "ordering"] as const;
export type ExerciseType = (typeof exerciseTypes)[number];
export type ExerciseAnswer = { pattern: string; flags: string; replacement: string; text: string; choiceId: string; ordering: string[] };
export type ExerciseTest = { id: string; visibility: "public" | "hidden"; input?: string; expectedMatches?: string[]; expectedMatchCount?: number; expectedGroups?: string[][]; expectedOutput?: string; acceptedTexts?: string[]; expectedChoiceId?: string; expectedOrder?: string[] };
export type ExerciseChoice = { id: string; label: string };
export interface Exercise {
  id: string; lessonId: string; order: number; version: number; title: string; type: ExerciseType; prompt: string; status: "published" | "draft";
  stage: "beginner" | "intermediate" | "applied"; difficulty: "basic" | "debug" | "applied"; collection: "lesson" | "challenge";
  simulationNote?: string; orderingItems?: ExerciseChoice[]; orderingImpact?: string;
  starter: ExerciseAnswer & { input: string };
  tests: ExerciseTest[]; requiredFlags?: string[]; forbiddenFlags?: string[]; choices?: ExerciseChoice[]; minimumTextLength?: number;
  hints: string[]; referenceAnswer: ExerciseAnswer; typicalWrongAnswer: ExerciseAnswer; explanation: string; answerUnique: boolean;
}
export type GradeCase = { id: string; visibility: "public" | "hidden"; passed: boolean; reason?: string };
export type GradeReport = { passed: boolean; timedOut: boolean; cases: GradeCase[]; errors: string[]; publicPassed: number; publicTotal: number; hiddenPassed: number; hiddenTotal: number };
export type RegexRunner = (request: RegexExecutionRequest) => Promise<RegexExecutionResponse>;
