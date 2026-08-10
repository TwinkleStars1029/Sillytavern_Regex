import type { ExecutionScenario, Exercise, ExerciseAnswer, WritingRequirement } from "../../lib/grading/types.ts";

export const emptyAnswer = (): ExerciseAnswer => ({ pattern: "", flags: "", replacement: "", text: "", choiceId: "", ordering: [] });

type ScenarioDraft = Omit<ExecutionScenario, "label" | "hint"> & { label?: string; hint?: string };
type ExerciseDraft = Omit<Exercise, "version" | "status" | "starter" | "referenceAnswer" | "typicalWrongAnswer" | "stage" | "difficulty" | "collection" | "requirements" | "scenarios"> & {
  input?: string;
  starter?: Partial<ExerciseAnswer>;
  referenceAnswer: Partial<ExerciseAnswer>;
  typicalWrongAnswer: Partial<ExerciseAnswer>;
  stage?: Exercise["stage"];
  difficulty?: Exercise["difficulty"];
  collection?: Exercise["collection"];
  requirements?: WritingRequirement[];
  scenarios: ScenarioDraft[];
};

function scenarioCopy(scenario: ScenarioDraft, starterInput: string, index: number): Pick<ExecutionScenario, "label" | "hint"> {
  if (scenario.label && scenario.hint) return { label: scenario.label, hint: scenario.hint };
  const id = scenario.id.toLowerCase();
  const input = scenario.input ?? "";
  if (scenario.expectedOrder) return { label: scenario.label ?? "規則執行順序", hint: scenario.hint ?? "重新檢查每條規則依賴的原始資料與先後關係。" };
  if (scenario.expectedChoiceId || scenario.acceptedTexts) return { label: scenario.label ?? "題目回答", hint: scenario.hint ?? "重新對照題目描述與本課觀念。" };
  if (/rendered|rerun|second/.test(id)) return { label: scenario.label ?? "已處理內容再次執行", hint: scenario.hint ?? "檢查規則重跑時是否保持既有結果。" };
  if (/missing|unclosed|incomplete/.test(id)) return { label: scenario.label ?? "格式不完整的文字", hint: scenario.hint ?? "檢查缺少邊界時，規則是否依題意停止或不匹配。" };
  if (/mixed/.test(id)) return { label: scenario.label ?? "混合多種內容", hint: scenario.hint ?? "檢查規則是否只改動目標內容並保留其他文字。" };
  if (/boundary|preserve|context/.test(id)) return { label: scenario.label ?? "前後還有其他文字", hint: scenario.hint ?? "檢查匹配邊界，確認前後文字不會被誤改。" };
  if (/line|newline/.test(id) || input.includes("\n") && !starterInput.includes("\n")) return { label: scenario.label ?? "包含換行的文字", hint: scenario.hint ?? "檢查規則是否能正確處理換行內容。" };
  if (/(?:^|-)(?:multi|many|three|two)(?:-|$)/.test(id) || (scenario.expectedMatches?.length ?? scenario.expectedMatchCount ?? 0) > 1) return { label: scenario.label ?? "同時出現多筆內容", hint: scenario.hint ?? "檢查規則是否能處理所有符合項目。" };
  if (index === 0 || input === starterInput) return { label: scenario.label ?? "題目中的文字", hint: scenario.hint ?? "對照題目要求，檢查匹配內容與替換結果。" };
  return { label: scenario.label ?? "不同文字情境", hint: scenario.hint ?? "檢查規則的匹配範圍是否能套用到不同文字。" };
}

function flagRequirement(flag: string, forbidden = false): WritingRequirement {
  return {
    id: `${forbidden ? "forbid" : "require"}-flag-${flag}`,
    label: forbidden ? `不使用 ${flag} flag` : `使用 ${flag} flag`,
    type: forbidden ? "forbidden-flag" : "required-flag",
    value: flag,
    required: true,
    hint: forbidden ? `移除 Flags 欄位中的 ${flag}。` : `檢查 Flags 欄位是否包含 ${flag}。`,
  };
}

export const requireFlags = (...flags: string[]): WritingRequirement[] => flags.map((flag) => flagRequirement(flag));
export const forbidFlags = (...flags: string[]): WritingRequirement[] => flags.map((flag) => flagRequirement(flag, true));
export const requireTechnique = (value: Extract<WritingRequirement, { type: "required-technique" }>["value"], label: string, hint: string): WritingRequirement => ({ id: `technique-${value}`, label, type: "required-technique", value, required: true, hint });
export const requireCaptureGroups = (minimum = 1): WritingRequirement => ({ id: `capture-groups-${minimum}`, label: minimum === 1 ? "使用捕捉組保存內容" : `使用至少 ${minimum} 個捕捉組`, type: "required-capture-group", minimum, required: true, hint: "用括號保存稍後需要取用的內容。" });
export const requireReplacementToken = (value: string): WritingRequirement => ({ id: `replacement-${value.replace("$", "")}`, label: `在 Replace 使用 ${value}`, type: "required-replacement-token", value, required: true, hint: `先用捕捉組保存內容，再以 ${value} 放回。` });
export const requireTextConcepts = (id: string, label: string, value: string[][], hint: string): WritingRequirement => ({ id, label, type: "required-text-concepts", value, required: true, hint });

export function defineExercise(value: ExerciseDraft): Exercise {
  const order = Number(value.lessonId.replace(/\D/g, ""));
  const stage = value.stage ?? (order <= 5 ? "beginner" : order <= 10 ? "intermediate" : "applied");
  const starter = { ...emptyAnswer(), input: value.input ?? "", ...value.starter };
  const regexTypes = new Set<Exercise["type"]>(["regex-find", "regex-replace", "fix-regex", "flags"]);
  const usesRegex = regexTypes.has(value.type) || value.type === "open-design" && Boolean(value.referenceAnswer.pattern);
  const requirements: WritingRequirement[] = [
    ...(usesRegex ? [{ id: "valid-pattern", label: "Regex 語法可以執行", type: "valid-pattern" as const, required: true, hint: "檢查括號、方括號、跳脫字元與量詞是否完整。" }] : []),
    ...(value.requirements ?? []),
  ];
  const scenarios = value.scenarios.map((scenario, index) => ({ ...scenario, ...scenarioCopy(scenario, starter.input, index) }));
  const { input: _input, ...exercise } = value;
  void _input;
  return {
    ...exercise,
    version: 1,
    status: "published",
    stage,
    difficulty: value.difficulty ?? "basic",
    collection: value.collection ?? "lesson",
    starter,
    requirements,
    scenarios,
    referenceAnswer: { ...emptyAnswer(), ...value.referenceAnswer },
    typicalWrongAnswer: { ...emptyAnswer(), ...value.typicalWrongAnswer },
  };
}
