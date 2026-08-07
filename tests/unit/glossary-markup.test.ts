import assert from "node:assert/strict";
import test from "node:test";
import { glossaryItems } from "../../content/glossary/index.ts";
import { buildGlossaryLookup } from "../../lib/content/glossary-lookup.ts";
import { transformGlossaryMarkerTree } from "../../lib/content/glossary-markup.ts";
import type { GlossaryItem } from "../../lib/library/types.ts";

test("turns known markers and aliases into stable glossary links", () => {
  const tree = { type: "root" as const, children: [{ type: "element" as const, tagName: "p", properties: {}, children: [{ type: "text" as const, value: "%Pattern% 與 %前瞻% 可以查字典。" }] }] };
  transformGlossaryMarkerTree(tree, glossaryItems);
  const paragraph = tree.children[0];
  assert.equal(paragraph.children[0].type, "element");
  assert.deepEqual(paragraph.children[0], {
    type: "element",
    tagName: "a",
    properties: { className: ["glossary-term"], dataGlossaryId: "gl-pattern", href: "/glossary#gl-pattern" },
    children: [{ type: "text", value: "Pattern" }],
  });
  assert.equal(paragraph.children[1].type, "text");
  assert.deepEqual(paragraph.children[2], {
    type: "element",
    tagName: "a",
    properties: { className: ["glossary-term"], dataGlossaryId: "gl-lookahead", href: "/glossary#gl-lookahead" },
    children: [{ type: "text", value: "前瞻" }],
  });
});

test("leaves percentages, unknown names and blocked elements unchanged", () => {
  const tree = {
    type: "root" as const,
    children: [
      { type: "element" as const, tagName: "p", properties: {}, children: [{ type: "text" as const, value: "50%～80% 與 %Unknown%" }] },
      { type: "element" as const, tagName: "code", properties: {}, children: [{ type: "text" as const, value: "%Pattern%" }] },
      { type: "element" as const, tagName: "a", properties: { href: "/somewhere" }, children: [{ type: "text" as const, value: "%Pattern%" }] },
      { type: "element" as const, tagName: "h2", properties: {}, children: [{ type: "text" as const, value: "%Pattern%" }] },
    ],
  };
  const before = structuredClone(tree);
  transformGlossaryMarkerTree(tree, glossaryItems);
  assert.deepEqual(tree, before);
});

test("rejects normalized names that point to different glossary items", () => {
  const duplicate: GlossaryItem = { ...glossaryItems[0], id: "duplicate", termEn: "pattern", termZh: "重複模式", aliases: [] };
  assert.throws(() => buildGlossaryLookup([...glossaryItems, duplicate]), /Glossary name collision/);
});
