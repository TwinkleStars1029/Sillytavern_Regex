import type { ExerciseAnswer, RequirementResult, WritingRequirement } from "./types.ts";

function captureGroupCount(pattern: string): number {
  let count = 0;
  for (let index = 0; index < pattern.length; index += 1) {
    if (pattern[index] === "\\") { index += 1; continue; }
    if (pattern[index] !== "(") continue;
    const suffix = pattern.slice(index + 1, index + 4);
    if (!suffix.startsWith("?") || suffix.startsWith("?<") && !suffix.startsWith("?<=") && !suffix.startsWith("?<!")) count += 1;
  }
  return count;
}

function hasTechnique(pattern: string, technique: Extract<WritingRequirement, { type: "required-technique" }>["value"]): boolean {
  if (technique === "lazy-quantifier") return /(?:\*|\+|\?|\{\d+(?:,\d*)?\})\?/.test(pattern);
  if (technique === "alternation") return /(^|[^\\])\|/.test(pattern);
  if (technique === "backreference") return /(^|[^\\])\\[1-9]/.test(pattern);
  return /\(\?=|\(\?!/.test(pattern);
}

export function checkRequirement(requirement: WritingRequirement, answer: ExerciseAnswer): RequirementResult {
  let passed = true;
  if (requirement.type === "required-flag") passed = answer.flags.includes(requirement.value);
  if (requirement.type === "forbidden-flag") passed = !answer.flags.includes(requirement.value);
  if (requirement.type === "required-capture-group") passed = captureGroupCount(answer.pattern) >= (requirement.minimum ?? 1);
  if (requirement.type === "required-replacement-token") passed = answer.replacement.includes(requirement.value);
  if (requirement.type === "required-technique") passed = hasTechnique(answer.pattern, requirement.value);
  return { ...requirement, passed };
}
