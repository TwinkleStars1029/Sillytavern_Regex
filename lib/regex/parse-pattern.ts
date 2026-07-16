import { normalizeFlags } from "./normalize-flags.ts";
import type { RegexErrorInfo } from "./types.ts";

export type PatternParseResult = { ok: true; pattern: string; flags: string; notation: "separate" | "literal" } | { ok: false; error: RegexErrorInfo };

function findLiteralEnd(value: string): number {
  let escaped = false;
  let inClass = false;
  for (let index = 1; index < value.length; index += 1) {
    const char = value[index];
    if (escaped) { escaped = false; continue; }
    if (char === "\\") { escaped = true; continue; }
    if (char === "[" && !inClass) { inClass = true; continue; }
    if (char === "]" && inClass) { inClass = false; continue; }
    if (char === "/" && !inClass) return index;
  }
  return -1;
}

export function parsePattern(patternInput: string, flagsInput = ""): PatternParseResult {
  if (patternInput.startsWith("/") && patternInput.length > 1) {
    const end = findLiteralEnd(patternInput);
    if (end >= 1) {
      const suffix = patternInput.slice(end + 1);
      if (!/^[a-zA-Z]*$/.test(suffix)) return { ok: false, error: { code: "INVALID_LITERAL", message: "斜線格式的結尾不正確。請使用 /pattern/flags。" } };
      if (flagsInput.trim()) return { ok: false, error: { code: "FLAG_CONFLICT", message: "Pattern 已包含 flags，請清空獨立 Flags 欄位，或改用分離格式。" } };
      const normalized = normalizeFlags(suffix);
      if (!normalized.ok) return normalized;
      return { ok: true, pattern: patternInput.slice(1, end), flags: normalized.flags, notation: "literal" };
    }
  }
  const normalized = normalizeFlags(flagsInput);
  if (!normalized.ok) return normalized;
  return { ok: true, pattern: patternInput, flags: normalized.flags, notation: "separate" };
}
