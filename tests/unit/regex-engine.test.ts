import assert from "node:assert/strict";
import test from "node:test";
import { executeRegex } from "../../lib/regex/execute.ts";
import { MAX_INPUT_LENGTH } from "../../lib/regex/types.ts";

const run = (pattern: string, flags: string, input: string, replacement = "") => executeRegex({ pattern, flags, input, replacement });

test("supports global/non-global, flags, multiline and dotAll", () => {
  const one = run("佐助", "", "佐助 佐助"); assert.ok(one.ok); if (one.ok) assert.equal(one.matches.length, 1);
  const all = run("佐助", "g", "佐助 佐助"); assert.ok(all.ok); if (all.ok) assert.equal(all.matches.length, 2);
  const insensitive = run("story", "i", "STORY"); assert.ok(insensitive.ok); if (insensitive.ok) assert.equal(insensitive.matches.length, 1);
  const multiline = run("^B", "gm", "A\nB"); assert.ok(multiline.ok); if (multiline.ok) assert.equal(multiline.matches[0].index, 2);
  const dotAll = run("A.B", "s", "A\nB"); assert.ok(dotAll.ok); if (dotAll.ok) assert.equal(dotAll.matches.length, 1);
});

test("returns numbered/named captures and replacement", () => {
  const result = run("(?<name>佐助):(\\d+)", "g", "佐助:12", "$2-{{match}}-$1");
  assert.ok(result.ok); if (!result.ok) return;
  assert.equal(result.matches[0].groups[0].value, "佐助"); assert.equal(result.matches[0].groups[1].value, "12");
  assert.equal(result.matches[0].namedGroups.name, "佐助"); assert.equal(result.replacement, "12-佐助:12-佐助");
});

test("advances zero-length global Unicode matches and enforces limits", () => {
  const zero = executeRegex({ pattern: "(?:)", flags: "gu", input: "😀", replacement: "", maxMatches: 20 });
  assert.ok(zero.ok); if (zero.ok) { assert.equal(zero.matches.length, 2); assert.deepEqual(zero.matches.map((match) => match.index), [0, 2]); }
  const limited = executeRegex({ pattern: "a", flags: "g", input: "aaaa", replacement: "", maxMatches: 2 });
  assert.ok(limited.ok); if (limited.ok) { assert.equal(limited.matches.length, 2); assert.equal(limited.truncated, true); }
});

test("returns structured syntax and input length errors", () => {
  const syntax = run("(", "", "text"); assert.equal(syntax.ok, false); if (!syntax.ok) assert.equal(syntax.error.code, "SYNTAX");
  const long = run("a", "", "a".repeat(MAX_INPUT_LENGTH + 1)); assert.equal(long.ok, false); if (!long.ok) assert.equal(long.error.code, "INPUT_TOO_LONG");
});
