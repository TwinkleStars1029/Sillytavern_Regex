import { parsePattern } from "../regex/parse-pattern.ts";
import { checkRequirement } from "./check-requirement.ts";
import type { Exercise, ExerciseAnswer, ExecutionScenario, GradeReport, RegexRunner, RequirementResult, ScenarioResult } from "./types";

const normalizeText = (value: string) => value.trim().replace(/\r\n/g, "\n").replace(/[ \t]+/g, " ").toLowerCase();

function finalize(requirementResults: RequirementResult[], scenarioResults: ScenarioResult[], blockingErrors: string[] = [], timedOut = false): GradeReport {
  const passed = !timedOut && blockingErrors.length === 0 && requirementResults.every((item) => !item.required || item.passed) && scenarioResults.every((item) => item.passed);
  return { status: passed ? "passed" : timedOut ? "timed-out" : "failed", passed, timedOut, requirementResults, scenarioResults, blockingErrors };
}

function conceptualCase(scenario: ExecutionScenario, answer: ExerciseAnswer) {
  if (scenario.expectedChoiceId) return answer.choiceId === scenario.expectedChoiceId;
  if (scenario.acceptedTexts) return scenario.acceptedTexts.some((value) => normalizeText(value) === normalizeText(answer.text));
  return false;
}

function scenarioResult(scenario: ExecutionScenario, passed: boolean, reason?: string): ScenarioResult {
  return { id: scenario.id, label: scenario.label, hint: scenario.hint, passed, ...(!passed && reason ? { reason } : {}) };
}

export async function gradeExercise(exercise: Exercise, answer: ExerciseAnswer, runRegex: RegexRunner): Promise<GradeReport> {
  if (exercise.type === "ordering") {
    const results = exercise.scenarios.map((scenario) => {
      const passed = JSON.stringify(answer.ordering) === JSON.stringify(scenario.expectedOrder);
      return scenarioResult(scenario, passed, exercise.orderingImpact ?? "規則順序不正確。");
    });
    return finalize([], results);
  }

  if (exercise.type === "multiple-choice" || exercise.type === "predict-match" || exercise.type === "predict-groups") {
    const results = exercise.scenarios.map((scenario) => {
      const passed = conceptualCase(scenario, answer);
      return scenarioResult(scenario, passed, "答案與預期結果不同。");
    });
    return finalize([], results);
  }

  if (exercise.type === "open-design" && answer.text && !answer.pattern) {
    const minimum = exercise.minimumTextLength ?? 20;
    const passed = normalizeText(answer.text).length >= minimum;
    const requirementResults = exercise.requirements.map((requirement) => checkRequirement(requirement, answer));
    return finalize(requirementResults, exercise.scenarios.map((scenario) => scenarioResult(scenario, passed, `請至少寫 ${minimum} 個字，清楚說明設計。`)));
  }

  const parsed = parsePattern(answer.pattern, answer.flags);
  if (!parsed.ok) {
    const requirementResults = exercise.requirements.map((requirement) => ({ ...checkRequirement(requirement, answer), ...(requirement.type === "valid-pattern" ? { passed: false } : {}) }));
    return finalize(requirementResults, [], [parsed.error.message]);
  }

  try {
    new RegExp(parsed.pattern, parsed.flags);
  } catch (error) {
    const message = error instanceof Error ? error.message : "Regex 語法無效。";
    const requirementResults = exercise.requirements.map((requirement) => ({ ...checkRequirement(requirement, answer), ...(requirement.type === "valid-pattern" ? { passed: false } : {}) }));
    return finalize(requirementResults, [], [message]);
  }

  const normalizedAnswer = { ...answer, pattern: parsed.pattern, flags: parsed.flags };
  const requirementResults = exercise.requirements.map((requirement) => checkRequirement(requirement, normalizedAnswer));
  const results: ScenarioResult[] = [];

  for (const scenario of exercise.scenarios) {
    if (scenario.acceptedTexts || scenario.expectedChoiceId) {
      const passed = conceptualCase(scenario, answer);
      results.push(scenarioResult(scenario, passed, "答案與預期結果不同。"));
      continue;
    }
    const result = await runRegex({ pattern: parsed.pattern, flags: parsed.flags, input: scenario.input ?? exercise.starter.input, replacement: answer.replacement });
    if (!result.ok) {
      if (result.error.code === "TIMEOUT") return finalize(requirementResults, results, ["Regex 執行逾時，請縮小匹配範圍。"], true);
      results.push(scenarioResult(scenario, false, result.error.message));
      continue;
    }
    let passed = true;
    const reasons: string[] = [];
    if (scenario.expectedMatchCount !== undefined && result.matches.length !== scenario.expectedMatchCount) { passed = false; reasons.push("匹配數量不正確"); }
    if (scenario.expectedMatches && JSON.stringify(result.matches.map((match) => match.text)) !== JSON.stringify(scenario.expectedMatches)) { passed = false; reasons.push("匹配內容不正確"); }
    if (scenario.expectedGroups && JSON.stringify(result.matches.map((match) => match.groups.map((group) => group.value))) !== JSON.stringify(scenario.expectedGroups)) { passed = false; reasons.push("捕捉組不正確"); }
    if (scenario.expectedOutput !== undefined && result.replacement !== scenario.expectedOutput) { passed = false; reasons.push("替換輸出不正確"); }
    results.push(scenarioResult(scenario, passed, reasons.join("、")));
  }

  if (exercise.type === "open-design" && exercise.minimumTextLength) {
    const passed = normalizeText(answer.text).length >= exercise.minimumTextLength;
    results.push({ id: "design-explanation", label: "設計說明完整度", hint: `請至少寫 ${exercise.minimumTextLength} 個字，清楚說明設計。`, passed, ...(!passed ? { reason: "設計說明太短" } : {}) });
  }
  return finalize(requirementResults, results);
}
