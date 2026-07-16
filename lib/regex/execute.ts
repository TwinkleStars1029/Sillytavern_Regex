import { applyReplacement, replacementWarnings } from "./replace.ts";
import { MAX_INPUT_LENGTH, MAX_MATCHES, type RegexExecutionRequest, type RegexExecutionResponse, type RegexMatch } from "./types.ts";

const supportsIndices = (() => { try { return new RegExp("", "d").hasIndices; } catch { return false; } })();

function advanceIndex(input: string, index: number, unicode: boolean): number {
  if (!unicode || index + 1 >= input.length) return index + 1;
  const first = input.charCodeAt(index);
  if (first < 0xd800 || first > 0xdbff) return index + 1;
  const second = input.charCodeAt(index + 1);
  return second >= 0xdc00 && second <= 0xdfff ? index + 2 : index + 1;
}

function friendlySyntax(error: unknown) {
  const detail = error instanceof Error ? error.message.replace(/^Invalid regular expression:\s*/i, "") : "無法建立這條 Regex。";
  return { code: "SYNTAX" as const, message: "Regex 語法有誤，請檢查括號、方括號與跳脫字元。", detail };
}

export function executeRegex(request: RegexExecutionRequest): RegexExecutionResponse {
  const started = performance.now();
  if (request.input.length > MAX_INPUT_LENGTH) return { ok: false, error: { code: "INPUT_TOO_LONG", message: `測試文字超過 ${MAX_INPUT_LENGTH.toLocaleString()} 字元，請縮短後再試。` } };
  const limit = Math.min(Math.max(request.maxMatches ?? MAX_MATCHES, 1), MAX_MATCHES);
  let regex: RegExp;
  try { regex = new RegExp(request.pattern, supportsIndices ? `${request.flags}d` : request.flags); }
  catch (error) { return { ok: false, error: friendlySyntax(error), durationMs: performance.now() - started }; }

  const matches: RegexMatch[] = [];
  const global = request.flags.includes("g");
  const unicode = request.flags.includes("u");
  let match: RegExpExecArray | null;
  do {
    match = regex.exec(request.input);
    if (!match) break;
    const indices = match.indices;
    matches.push({
      number: matches.length + 1,
      index: match.index,
      end: match.index + match[0].length,
      text: match[0],
      groups: match.slice(1).map((value, index) => ({ number: index + 1, value, ...(indices?.[index + 1] ? { start: indices[index + 1][0], end: indices[index + 1][1] } : {}) })),
      namedGroups: { ...(match.groups ?? {}) },
    });
    if (!global) break;
    if (match[0] === "") regex.lastIndex = advanceIndex(request.input, regex.lastIndex, unicode);
  } while (matches.length < limit);

  const truncated = global && matches.length >= limit && regex.exec(request.input) !== null;
  let replacementRegex: RegExp;
  try { replacementRegex = new RegExp(request.pattern, request.flags); }
  catch (error) { return { ok: false, error: friendlySyntax(error), durationMs: performance.now() - started }; }
  const captureCount = Math.max(0, ...matches.map((item) => item.groups.length));
  return { ok: true, pattern: request.pattern, flags: request.flags, matches, replacement: applyReplacement(request.input, replacementRegex, request.replacement), durationMs: performance.now() - started, truncated, warnings: [...replacementWarnings(request.replacement, captureCount), ...(truncated ? [`匹配已達 ${limit.toLocaleString()} 筆上限，後續結果未顯示。`] : [])] };
}
