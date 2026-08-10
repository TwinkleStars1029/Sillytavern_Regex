import type { RegexExecutionRequest, RegexExecutionResponse } from "../regex/types.ts";

export const exerciseTypes = ["regex-find", "regex-replace", "predict-match", "predict-groups", "multiple-choice", "fix-regex", "flags", "open-design", "ordering"] as const;
export type ExerciseType = (typeof exerciseTypes)[number];
export type ExerciseAnswer = { pattern: string; flags: string; replacement: string; text: string; choiceId: string; ordering: string[] };

type RequirementBase = { id: string; label: string; required: boolean; hint: string };
export type WritingRequirement =
  | (RequirementBase & { type: "valid-pattern" })
  | (RequirementBase & { type: "required-flag" | "forbidden-flag"; value: string })
  | (RequirementBase & { type: "required-capture-group"; minimum?: number })
  | (RequirementBase & { type: "required-replacement-token"; value: string })
  | (RequirementBase & { type: "required-technique"; value: "lazy-quantifier" | "alternation" | "backreference" | "lookahead" })
  | (RequirementBase & { type: "required-text-concepts"; value: string[][] });

export type ExecutionScenario = {
  id: string;
  label: string;
  hint: string;
  input?: string;
  expectedMatches?: string[];
  expectedMatchCount?: number;
  expectedGroups?: string[][];
  expectedOutput?: string;
  acceptedTexts?: string[];
  expectedChoiceId?: string;
  expectedOrder?: string[];
};

export type ExerciseChoice = { id: string; label: string };
export type ExerciseExplanationGuide = {
  featuredScenarioId?: string;
  steps: string[];
  commonMistakeReason: string;
  commonMistakeHint: string;
  alternativeAnswerNote?: string;
};
export interface Exercise {
  id: string; lessonId: string; order: number; version: number; title: string; type: ExerciseType; prompt: string; status: "published" | "draft";
  stage: "beginner" | "intermediate" | "applied"; difficulty: "basic" | "debug" | "applied"; collection: "lesson" | "challenge";
  simulationNote?: string; orderingItems?: ExerciseChoice[]; orderingImpact?: string;
  starter: ExerciseAnswer & { input: string };
  requirements: WritingRequirement[];
  scenarios: ExecutionScenario[];
  choices?: ExerciseChoice[]; minimumTextLength?: number;
  hints: string[]; referenceAnswer: ExerciseAnswer; typicalWrongAnswer: ExerciseAnswer; explanation: string; explanationGuide?: ExerciseExplanationGuide; answerUnique: boolean;
}

export type RequirementResult = WritingRequirement & { passed: boolean };
export type ScenarioResult = { id: string; label: string; hint: string; passed: boolean; reason?: string };
export type GradeReport = {
  status: "passed" | "failed" | "timed-out";
  passed: boolean;
  timedOut: boolean;
  requirementResults: RequirementResult[];
  scenarioResults: ScenarioResult[];
  blockingErrors: string[];
};
export type RegexRunner = (request: RegexExecutionRequest) => Promise<RegexExecutionResponse>;
