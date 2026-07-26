import type { RegexExecutionResponse } from "../regex/types.ts";
import type { ExecutionScenario, Exercise, ExerciseAnswer, RegexRunner } from "../grading/types.ts";

export type ExplanationField = { label: string; value: string; orderedValues?: string[] };
export type ExerciseExplanationModel = {
  heading: "參考解法" | "正確答案";
  fields: ExplanationField[];
  scenario?: ExecutionScenario;
  input: string;
  referenceRun?: RegexExecutionResponse;
  wrongRun?: RegexExecutionResponse;
  predictionRun?: RegexExecutionResponse;
  steps: string[];
  wrongFields: ExplanationField[];
  commonMistakeReason: string;
  commonMistakeHint: string;
  alternativeAnswerNote?: string;
};

function displayValue(value: string, emptyLabel: string) {
  return value === "" ? emptyLabel : value;
}

function choiceLabel(exercise: Exercise, id: string) {
  return exercise.choices?.find((choice) => choice.id === id)?.label ?? id;
}

function orderingLabels(exercise: Exercise, ids: string[]) {
  return ids.map((id) => exercise.orderingItems?.find((item) => item.id === id)?.label ?? id);
}

function answerFields(exercise: Exercise, answer: ExerciseAnswer): ExplanationField[] {
  if (exercise.type === "multiple-choice") return [{ label: "選項", value: choiceLabel(exercise, answer.choiceId) }];
  if (exercise.type === "ordering") {
    const orderedValues = orderingLabels(exercise, answer.ordering);
    return [{ label: "執行順序", value: orderedValues.join(" → "), orderedValues }];
  }
  if (exercise.type === "predict-match") return [{ label: "預測結果", value: answer.text }];
  if (exercise.type === "predict-groups") return [{ label: "捕捉組", value: answer.text }];
  if (exercise.type === "open-design" && !answer.pattern) return answer.text ? [{ label: "設計說明", value: answer.text }] : [];

  const fields: ExplanationField[] = [];
  if (answer.pattern || exercise.type !== "open-design") fields.push({ label: exercise.type === "fix-regex" ? "修正版 Pattern" : "Find / Pattern", value: displayValue(answer.pattern, "留空") });
  fields.push({ label: "Flags", value: displayValue(answer.flags, "不需要") });
  if (exercise.type === "regex-replace" || exercise.type === "open-design") fields.push({ label: "Replace", value: displayValue(answer.replacement, "留空") });
  if (answer.text) fields.push({ label: "設計說明", value: answer.text });
  return fields;
}

function featuredScenario(exercise: Exercise) {
  const requested = exercise.explanationGuide?.featuredScenarioId;
  return exercise.scenarios.find((scenario) => scenario.id === requested)
    ?? exercise.scenarios.find((scenario) => scenario.input === exercise.starter.input)
    ?? exercise.scenarios[0];
}

function usesAnswerRegex(exercise: Exercise) {
  return ["regex-find", "regex-replace", "fix-regex", "flags", "open-design"].includes(exercise.type);
}

async function runAnswer(runRegex: RegexRunner, answer: ExerciseAnswer, input: string) {
  return runRegex({ pattern: answer.pattern, flags: answer.flags, replacement: answer.replacement, input });
}

export async function buildExerciseExplanation(exercise: Exercise, runRegex: RegexRunner): Promise<ExerciseExplanationModel> {
  const scenario = featuredScenario(exercise);
  const input = scenario?.input ?? exercise.starter.input;
  const regexBased = usesAnswerRegex(exercise);
  const predictionBased = exercise.type === "predict-match" || exercise.type === "predict-groups";
  const guide = exercise.explanationGuide;

  const [referenceRun, wrongRun, predictionRun] = await Promise.all([
    regexBased && exercise.referenceAnswer.pattern ? runAnswer(runRegex, exercise.referenceAnswer, input) : undefined,
    regexBased && exercise.typicalWrongAnswer.pattern ? runAnswer(runRegex, exercise.typicalWrongAnswer, input) : undefined,
    predictionBased && exercise.starter.pattern ? runAnswer(runRegex, exercise.starter, input) : undefined,
  ]);

  return {
    heading: exercise.answerUnique ? "正確答案" : "參考解法",
    fields: answerFields(exercise, exercise.referenceAnswer),
    scenario,
    input,
    referenceRun,
    wrongRun,
    predictionRun,
    steps: guide?.steps ?? [exercise.explanation],
    wrongFields: answerFields(exercise, exercise.typicalWrongAnswer),
    commonMistakeReason: guide?.commonMistakeReason ?? "這個填法未通過題目的執行情境；請對照上方實際結果。",
    commonMistakeHint: guide?.commonMistakeHint ?? exercise.hints.at(-1) ?? "回到題目條件，逐欄檢查答案。",
    alternativeAnswerNote: guide?.alternativeAnswerNote ?? (!exercise.answerUnique ? "答案不唯一；這裡展示一種可重現的參考寫法。" : undefined),
  };
}
