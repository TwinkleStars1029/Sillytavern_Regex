import { readFile } from "node:fs/promises";
import { glob } from "node:fs/promises";
import { exercises } from "../content/exercises/index.ts";
import { gradeExercise } from "../lib/grading/grade-exercise.ts";
import { trustedReferenceRunner } from "../lib/grading/reference-runner.ts";
import { exerciseTypes } from "../lib/grading/types.ts";

const errors: string[] = [];
const fail = (id: string, message: string) => errors.push(`${id}: ${message}`);
const expectedCounts: Record<string, number> = { "lesson-01": 3, "lesson-02": 5, "lesson-03": 8, "lesson-04": 10, "lesson-05": 7, "lesson-06": 5, "lesson-07": 5, "lesson-08": 5, "lesson-09": 5, "lesson-10": 5, "lesson-11": 3, "lesson-12": 3, "lesson-13": 3, "lesson-14": 3, "lesson-15": 4, "lesson-16": 3, "lesson-17": 3, "lesson-18": 3, "lesson-19": 3, "lesson-20": 4 };
const behavioral = new Set(["regex-find", "regex-replace", "fix-regex", "flags", "open-design", "ordering"]);
const supportedRequirements = new Set(["valid-pattern", "required-flag", "forbidden-flag", "required-capture-group", "required-replacement-token", "required-technique", "required-text-concepts"]);
const explanationCalibrationIds = new Set(["l01-e01", "l01-e02", "l01-e03", "l02-e02", "l02-e05", "l04-e01", "l05-e02", "l10-e02", "l11-e03"]);

if (exercises.length !== 94) fail("catalog", `expected 94 exercises, found ${exercises.length}`);
const ids = new Set<string>();
for (const exercise of exercises) {
  if (ids.has(exercise.id)) fail(exercise.id, "duplicate id");
  ids.add(exercise.id);
  if (!exerciseTypes.includes(exercise.type)) fail(exercise.id, `unknown type ${exercise.type}`);
  if (exercise.status !== "published") fail(exercise.id, "must be published");
  if (exercise.hints.length < 2 || exercise.hints.length > 3) fail(exercise.id, "must provide 2–3 hints");
  if (!exercise.explanation.trim()) fail(exercise.id, "missing explanation");
  if (explanationCalibrationIds.has(exercise.id) && !exercise.explanationGuide) fail(exercise.id, "missing calibration explanation guide");
  if (exercise.explanationGuide) {
    const guide = exercise.explanationGuide;
    if (guide.steps.length < 2 || guide.steps.length > 4 || guide.steps.some((step) => !step.trim())) fail(exercise.id, "explanation guide must provide 2–4 non-empty steps");
    if (!guide.commonMistakeReason.trim()) fail(exercise.id, "explanation guide missing common mistake reason");
    if (!guide.commonMistakeHint.trim()) fail(exercise.id, "explanation guide missing common mistake hint");
    if (guide.featuredScenarioId && !exercise.scenarios.some((scenario) => scenario.id === guide.featuredScenarioId)) fail(exercise.id, `unknown featured scenario ${guide.featuredScenarioId}`);
  }
  if (!exercise.scenarios.length) fail(exercise.id, "missing execution scenario");
  const scenarioIds = new Set<string>();
  const scenarioAssertions = new Set<string>();
  for (const scenario of exercise.scenarios) {
    if (scenarioIds.has(scenario.id)) fail(exercise.id, `duplicate scenario id ${scenario.id}`);
    scenarioIds.add(scenario.id);
    if (!scenario.label.trim()) fail(exercise.id, `scenario ${scenario.id} missing label`);
    if (!scenario.hint.trim()) fail(exercise.id, `scenario ${scenario.id} missing hint`);
    const assertion = JSON.stringify({ input: scenario.input, expectedMatches: scenario.expectedMatches, expectedMatchCount: scenario.expectedMatchCount, expectedGroups: scenario.expectedGroups, expectedOutput: scenario.expectedOutput, acceptedTexts: scenario.acceptedTexts, expectedChoiceId: scenario.expectedChoiceId, expectedOrder: scenario.expectedOrder });
    if (scenarioAssertions.has(assertion)) fail(exercise.id, `scenario ${scenario.id} duplicates another assertion`);
    scenarioAssertions.add(assertion);
  }
  const requirementIds = new Set<string>();
  for (const requirement of exercise.requirements) {
    if (requirementIds.has(requirement.id)) fail(exercise.id, `duplicate requirement id ${requirement.id}`);
    requirementIds.add(requirement.id);
    if (!supportedRequirements.has(requirement.type)) fail(exercise.id, `unsupported requirement ${requirement.type}`);
    if (!requirement.label.trim() || !requirement.hint.trim()) fail(exercise.id, `requirement ${requirement.id} needs label and hint`);
    if (requirement.type === "required-text-concepts" && (!requirement.value.length || requirement.value.some((alternatives) => !alternatives.length || alternatives.some((term) => !term.trim())))) fail(exercise.id, `requirement ${requirement.id} needs non-empty concept alternatives`);
  }
  if (exercise.type === "open-design" && !exercise.requirements.some((requirement) => requirement.type === "required-text-concepts")) fail(exercise.id, "open-design exercise must check its required explanation concepts");
  const serialized = JSON.stringify(exercise);
  if (serialized.includes("[sS]")) fail(exercise.id, "contains a runtime [sS] escape typo; source likely needs [\\s\\S]");
  if (behavioral.has(exercise.type) && exercise.type !== "ordering") {
    const inputs = exercise.scenarios.map((scenario) => scenario.input).filter((input): input is string => input !== undefined);
    if (inputs.length > 1 && new Set(inputs).size < 2) fail(exercise.id, "behavioral scenarios must use distinct inputs");
  }
  const reference = await gradeExercise(exercise, exercise.referenceAnswer, trustedReferenceRunner);
  if (!reference.passed) fail(exercise.id, `reference answer failed (${reference.blockingErrors.join("; ") || [...reference.requirementResults, ...reference.scenarioResults].filter((item) => !item.passed).map((item) => item.id).join(", ")})`);
  const wrong = await gradeExercise(exercise, exercise.typicalWrongAnswer, trustedReferenceRunner);
  if (wrong.passed) fail(exercise.id, "typical wrong answer unexpectedly passed");
}
for (const stage of ["beginner", "intermediate", "applied"]) if (!exercises.some((exercise) => exercise.collection === "challenge" && exercise.stage === stage && exercise.status === "published")) fail(`challenge-${stage}`, "missing published stage challenge");
for (const [lessonId, count] of Object.entries(expectedCounts)) {
  const list = exercises.filter((exercise) => exercise.lessonId === lessonId).sort((a, b) => a.order - b.order);
  if (list.length !== count) fail(lessonId, `expected ${count}, found ${list.length}`);
  if (list.some((exercise, index) => exercise.order !== index + 1)) fail(lessonId, "orders must be continuous from 1");
}

const stalePatterns = [/visibility\s*:\s*["'](?:public|hidden)["']/, /publicPassed|publicTotal|hiddenPassed|hiddenTotal/, /公開測試|隱藏測試/];
for await (const file of glob(["content/exercises/*.ts", "lib/grading/*.ts", "components/exercise/*.tsx"])) {
  const source = await readFile(file, "utf8");
  for (const pattern of stalePatterns) if (pattern.test(source)) fail(file, `contains retired grading term ${pattern}`);
}

if (errors.length) {
  console.error(`Exercise validation failed (${errors.length})\n${errors.map((item) => `- ${item}`).join("\n")}`);
  process.exitCode = 1;
} else {
  console.log(`Exercise validation passed: ${exercises.length} exercises use named requirements and scenarios; all reference answers pass and wrong fixtures fail.`);
}
