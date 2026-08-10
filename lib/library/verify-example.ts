import type { ExampleVerificationCase } from "../../content/examples/verification.ts";
import { executeRegex } from "../regex/execute.ts";
import type { ExampleItem } from "./types.ts";

export function runExampleVerification(
  item: ExampleItem,
  verification: ExampleVerificationCase,
): { ok: true; output: string } | { ok: false; error: string } {
  const rules = verification.mode === "pipeline"
    ? item.pipelineSteps ?? []
    : [{ find: item.find, flags: item.flags, replace: item.replace }];

  if (!rules.length) return { ok: false, error: "pipeline verification requires pipeline steps" };

  let output = verification.input;
  for (const rule of rules) {
    const result = executeRegex({
      pattern: rule.find,
      flags: rule.flags,
      input: output,
      replacement: rule.replace,
    });
    if (!result.ok) return { ok: false, error: result.error.message };
    output = result.replacement;
  }
  return { ok: true, output };
}
