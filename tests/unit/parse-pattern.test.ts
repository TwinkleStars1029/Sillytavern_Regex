import assert from "node:assert/strict";
import test from "node:test";
import { parsePattern } from "../../lib/regex/parse-pattern.ts";

test("parses separate and slash notation including empty flags", () => {
  assert.deepEqual(parsePattern("佐助", "ig"), { ok: true, pattern: "佐助", flags: "gi", notation: "separate" });
  assert.deepEqual(parsePattern("/佐助/gi"), { ok: true, pattern: "佐助", flags: "gi", notation: "literal" });
  assert.deepEqual(parsePattern("/佐助/"), { ok: true, pattern: "佐助", flags: "", notation: "literal" });
});

test("does not split escaped slash or slash inside a character class", () => {
  assert.deepEqual(parsePattern(String.raw`/foo\/bar/g`), { ok: true, pattern: String.raw`foo\/bar`, flags: "g", notation: "literal" });
  assert.deepEqual(parsePattern(String.raw`/[/]path/g`), { ok: true, pattern: "[/]path", flags: "g", notation: "literal" });
  assert.deepEqual(parsePattern(String.raw`/[a/b]+/i`), { ok: true, pattern: "[a/b]+", flags: "i", notation: "literal" });
});

test("returns friendly errors for invalid, duplicate or conflicting flags", () => {
  assert.equal(parsePattern("foo", "x").ok, false);
  const duplicate = parsePattern("/foo/gg"); assert.equal(duplicate.ok, false); if (!duplicate.ok) assert.equal(duplicate.error.code, "DUPLICATE_FLAG");
  const conflict = parsePattern("/foo/g", "i"); assert.equal(conflict.ok, false); if (!conflict.ok) assert.equal(conflict.error.code, "FLAG_CONFLICT");
  const invalidLiteral = parsePattern("/foo/g!"); assert.equal(invalidLiteral.ok, false);
});
