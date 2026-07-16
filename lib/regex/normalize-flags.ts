import type { RegexErrorInfo } from "./types.ts";

const supportedFlags = "gimsu";
export type FlagResult = { ok: true; flags: string } | { ok: false; error: RegexErrorInfo };

export function normalizeFlags(value: string): FlagResult {
  const flags = value.trim();
  const seen = new Set<string>();
  for (const flag of flags) {
    if (!supportedFlags.includes(flag)) return { ok: false, error: { code: "INVALID_FLAG", message: `不支援 flag「${flag}」。目前可使用 g、i、m、s、u。` } };
    if (seen.has(flag)) return { ok: false, error: { code: "DUPLICATE_FLAG", message: `flag「${flag}」重複了，請只保留一個。` } };
    seen.add(flag);
  }
  return { ok: true, flags: [...supportedFlags].filter((flag) => seen.has(flag)).join("") };
}
