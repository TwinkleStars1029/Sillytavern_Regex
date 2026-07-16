import { parsePattern } from "../regex/parse-pattern.ts";
import type { Exercise, ExerciseAnswer, ExerciseTest, GradeCase, GradeReport, RegexRunner } from "./types";

const normalizeText = (value: string) => value.trim().replace(/\r\n/g, "\n").replace(/[ \t]+/g, " ").toLowerCase();
const includesFlag = (flags: string, flag: string) => flags.includes(flag);

function finalize(cases: GradeCase[], errors: string[], timedOut = false): GradeReport {
  const publicCases = cases.filter((item) => item.visibility === "public"); const hidden = cases.filter((item) => item.visibility === "hidden");
  return { passed: !timedOut && errors.length === 0 && cases.every((item) => item.passed), timedOut, cases, errors, publicPassed: publicCases.filter((item) => item.passed).length, publicTotal: publicCases.length, hiddenPassed: hidden.filter((item) => item.passed).length, hiddenTotal: hidden.length };
}

function conceptualCase(test: ExerciseTest, answer: ExerciseAnswer) {
  if (test.expectedChoiceId) return answer.choiceId === test.expectedChoiceId;
  if (test.acceptedTexts) return test.acceptedTexts.some((value) => normalizeText(value) === normalizeText(answer.text));
  return false;
}

export async function gradeExercise(exercise: Exercise, answer: ExerciseAnswer, runRegex: RegexRunner): Promise<GradeReport> {
  const errors: string[] = [];
  if (exercise.type === "ordering") {
    const cases = exercise.tests.map((test) => {
      const passed = JSON.stringify(answer.ordering) === JSON.stringify(test.expectedOrder);
      return { id: test.id, visibility: test.visibility, passed, ...(!passed ? { reason: exercise.orderingImpact ?? "規則順序不正確。" } : {}) };
    });
    return finalize(cases, errors);
  }
  if (exercise.type === "multiple-choice" || exercise.type === "predict-match" || exercise.type === "predict-groups") {
    const cases = exercise.tests.map((test) => ({ id: test.id, visibility: test.visibility, passed: conceptualCase(test, answer), ...(!conceptualCase(test, answer) ? { reason: "答案與預期結果不同。" } : {}) }));
    return finalize(cases, errors);
  }
  if (exercise.type === "open-design" && answer.text && !answer.pattern) {
    const passed = normalizeText(answer.text).length >= (exercise.minimumTextLength ?? 20);
    return finalize(exercise.tests.map((test) => ({ id: test.id, visibility: test.visibility, passed, ...(!passed ? { reason: `請至少寫 ${(exercise.minimumTextLength ?? 20)} 個字，清楚說明設計。` } : {}) })), errors);
  }

  const parsed = parsePattern(answer.pattern, answer.flags);
  if (!parsed.ok) return finalize([], [parsed.error.message]);
  for (const flag of exercise.requiredFlags ?? []) if (!includesFlag(parsed.flags, flag)) errors.push(`這題需要 flag「${flag}」。`);
  for (const flag of exercise.forbiddenFlags ?? []) if (includesFlag(parsed.flags, flag)) errors.push(`這題不可使用 flag「${flag}」。`);
  if (errors.length) return finalize([], errors);

  const cases: GradeCase[] = [];
  for (const test of exercise.tests) {
    if (test.acceptedTexts || test.expectedChoiceId) { const passed = conceptualCase(test, answer); cases.push({ id: test.id, visibility: test.visibility, passed, ...(!passed ? { reason: "答案與預期不同。" } : {}) }); continue; }
    const result = await runRegex({ pattern: parsed.pattern, flags: parsed.flags, input: test.input ?? exercise.starter.input, replacement: answer.replacement });
    if (!result.ok) {
      if (result.error.code === "TIMEOUT") return finalize(cases, ["Regex 執行逾時，請縮小匹配範圍。"], true);
      cases.push({ id: test.id, visibility: test.visibility, passed: false, reason: result.error.message }); continue;
    }
    let passed = true; const reasons: string[] = [];
    if (test.expectedMatchCount !== undefined && result.matches.length !== test.expectedMatchCount) { passed = false; reasons.push("匹配數量不正確"); }
    if (test.expectedMatches && JSON.stringify(result.matches.map((match) => match.text)) !== JSON.stringify(test.expectedMatches)) { passed = false; reasons.push("匹配內容不正確"); }
    if (test.expectedGroups && JSON.stringify(result.matches.map((match) => match.groups.map((group) => group.value))) !== JSON.stringify(test.expectedGroups)) { passed = false; reasons.push("捕捉組不正確"); }
    if (test.expectedOutput !== undefined && result.replacement !== test.expectedOutput) { passed = false; reasons.push("替換輸出不正確"); }
    cases.push({ id: test.id, visibility: test.visibility, passed, ...(!passed ? { reason: reasons.join("、") } : {}) });
  }
  if (exercise.type === "open-design" && exercise.minimumTextLength) {
    const passed = normalizeText(answer.text).length >= exercise.minimumTextLength;
    cases.push({ id: "design-explanation", visibility: "public", passed, ...(!passed ? { reason: `設計說明至少需要 ${exercise.minimumTextLength} 個字。` } : {}) });
  }
  return finalize(cases, errors);
}
