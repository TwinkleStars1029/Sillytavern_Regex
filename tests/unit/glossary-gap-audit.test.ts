import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import { glossaryGapCandidates } from "../../content/glossary/phase-2-candidates.ts";
import { glossaryItems } from "../../content/glossary/index.ts";
import { glossaryAuditDocuments } from "../../lib/content/glossary-audit-documents.ts";
import { scanLessonGlossaryCandidates } from "../../lib/content/glossary-audit.ts";
import { normalizeGlossaryName } from "../../lib/content/glossary-lookup.ts";
import { glossaryCategories } from "../../lib/library/types.ts";

test("Phase 2 scans all lessons plus the introduction and both SillyTavern appendices", () => {
  assert.equal(glossaryAuditDocuments.length, 23);
  assert.equal(glossaryAuditDocuments[0].id, "course-introduction");
  assert.deepEqual(glossaryAuditDocuments.slice(1, 21).map((document) => document.id), Array.from({ length: 20 }, (_, index) => `lesson-${String(index + 1).padStart(2, "0")}`));
  assert.equal(glossaryAuditDocuments[21].id, "sillytavern-appendix");
  assert.equal(glossaryAuditDocuments[22].id, "world-info-appendix");
});

test("Phase 2 candidates remain unique and published candidates keep their original IDs", () => {
  assert.equal(glossaryGapCandidates.length, 25);
  assert.equal(new Set(glossaryGapCandidates.map((candidate) => candidate.id)).size, glossaryGapCandidates.length);
  const categoryIds = new Set(glossaryCategories.map((category) => category.id));
  const publishedNames = new Map(glossaryItems.flatMap((item) => [item.termEn, item.termZh, ...item.aliases].map((name) => [normalizeGlossaryName(name), item.id] as const)));
  const candidateNames = new Set<string>();
  for (const candidate of glossaryGapCandidates) {
    assert.ok(categoryIds.has(candidate.category), candidate.id);
    for (const name of [candidate.termEn, candidate.termZh, ...candidate.aliases]) {
      const normalized = normalizeGlossaryName(name);
      const publishedId = publishedNames.get(normalized);
      assert.ok(!publishedId || publishedId === candidate.id, `${candidate.id}: ${name} now maps to ${publishedId}`);
      assert.ok(!candidateNames.has(normalized), `${candidate.id}: duplicate candidate name ${name}`);
      candidateNames.add(normalized);
    }
  }
});

test("every high-priority gap has prose evidence in the Phase 2 corpus", async () => {
  const highPriority = glossaryGapCandidates.filter((candidate) => candidate.priority === "high");
  const counts = new Map(highPriority.map((candidate) => [candidate.id, 0]));
  const seenDocuments = new Set<string>();
  for (const document of glossaryAuditDocuments) {
    const markdown = await readFile(new URL(`../../${document.sourceFile}`, import.meta.url), "utf8");
    const matches = scanLessonGlossaryCandidates(document, markdown, highPriority);
    if (matches.length) seenDocuments.add(document.id);
    for (const match of matches) counts.set(match.glossaryId, (counts.get(match.glossaryId) ?? 0) + 1);
  }
  for (const [id, count] of counts) assert.ok(count > 0, `${id}: no prose evidence`);
  assert.ok(seenDocuments.has("course-introduction"));
  assert.ok(seenDocuments.has("sillytavern-appendix"));
  assert.ok(seenDocuments.has("world-info-appendix"));
});
