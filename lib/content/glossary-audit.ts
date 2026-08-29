import type { Root } from "mdast";
import { unified } from "unified";
import remarkParse from "remark-parse";
import type { GlossaryItem } from "../library/types.ts";
import { normalizeGlossaryName } from "./glossary-lookup.ts";
import { findStaticExerciseSection } from "./strip-static-exercises.ts";

export type GlossaryCandidateRisk = "low" | "medium" | "high";
export type GlossaryMatchKind = "term" | "alias";
export type GlossaryAuditItem = Pick<GlossaryItem, "id" | "termEn" | "termZh" | "aliases"> & Partial<Pick<GlossaryItem, "status">>;

export interface GlossaryAuditLesson {
  id: string;
  order: number;
  slug: string;
  title: string;
  sourceFile: string;
}

export interface GlossaryCandidate {
  lessonId: string;
  lessonOrder: number;
  lessonSlug: string;
  sourceFile: string;
  line: number;
  column: number;
  glossaryId: string;
  termEn: string;
  termZh: string;
  matchedText: string;
  matchedName: string;
  matchKind: GlossaryMatchKind;
  risk: GlossaryCandidateRisk;
  context: string;
}

interface GlossaryVariant {
  item: GlossaryAuditItem;
  name: string;
  normalizedName: string;
  matchKind: GlossaryMatchKind;
  risk: GlossaryCandidateRisk;
}

interface TextNode {
  type: "text";
  value: string;
  position?: { start?: { offset?: number } };
}

interface ParentNode {
  type: string;
  children: AuditNode[];
}

type AuditNode = Root | TextNode | ParentNode | { type: string };

const blockedNodeTypes = new Set([
  "code",
  "inlineCode",
  "html",
  "heading",
  "link",
  "linkReference",
  "definition",
  "image",
  "imageReference",
]);

const ambiguousAliases = new Set(["或", "模式", "選擇", "前瞻"]);
const auditExcludedNames = new Set(["name"]);

function variantRisk(name: string, matchKind: GlossaryMatchKind): GlossaryCandidateRisk {
  if (ambiguousAliases.has(name) || /^[\p{Script=Han}]{1,2}$/u.test(name)) return "high";
  if (matchKind === "term") return "low";
  if (/^[\x20-\x7e]+$/.test(name)) return "low";
  return "medium";
}

function buildVariants(items: GlossaryAuditItem[]): GlossaryVariant[] {
  const variants: GlossaryVariant[] = [];
  for (const item of items) {
    if (item.status === "draft") continue;
    for (const [index, name] of [item.termEn, item.termZh, ...item.aliases].entries()) {
      variants.push({
        item,
        name,
        normalizedName: normalizeGlossaryName(name),
        matchKind: index < 2 ? "term" : "alias",
        risk: variantRisk(name, index < 2 ? "term" : "alias"),
      });
    }
  }
  return variants
    .filter((variant) => variant.normalizedName.length > 0 && !auditExcludedNames.has(variant.normalizedName))
    .toSorted((a, b) => b.normalizedName.length - a.normalizedName.length || Number(a.matchKind === "alias") - Number(b.matchKind === "alias") || a.item.id.localeCompare(b.item.id));
}

function maskStaticExerciseSection(markdown: string): string {
  const section = findStaticExerciseSection(markdown);
  if (!section) return markdown;
  return markdown.slice(0, section.start) + markdown.slice(section.start, section.end).replace(/[^\r\n]/g, " ") + markdown.slice(section.end);
}

function lineStarts(source: string): number[] {
  const starts = [0];
  for (let index = 0; index < source.length; index++) if (source[index] === "\n") starts.push(index + 1);
  return starts;
}

function sourceLocation(starts: number[], offset: number): { line: number; column: number } {
  let low = 0;
  let high = starts.length;
  while (low + 1 < high) {
    const middle = Math.floor((low + high) / 2);
    if (starts[middle] <= offset) low = middle;
    else high = middle;
  }
  return { line: low + 1, column: offset - starts[low] + 1 };
}

function normalizedTextWithOffsets(value: string): { text: string; starts: number[]; ends: number[] } {
  let text = "";
  const starts: number[] = [];
  const ends: number[] = [];
  for (let offset = 0; offset < value.length;) {
    const codePoint = value.codePointAt(offset);
    if (codePoint === undefined) break;
    const character = String.fromCodePoint(codePoint);
    const normalized = normalizeGlossaryName(character);
    text += normalized;
    for (let index = 0; index < normalized.length; index++) {
      starts.push(offset);
      ends.push(offset + character.length);
    }
    offset += character.length;
  }
  return { text, starts, ends };
}

function isAsciiWordCharacter(value: string | undefined): boolean {
  return value !== undefined && /[A-Za-z0-9_]/.test(value);
}

function hasValidAsciiBoundaries(text: string, start: number, name: string): boolean {
  const before = text[start - 1];
  const after = text[start + name.length];
  if (isAsciiWordCharacter(name[0]) && isAsciiWordCharacter(before)) return false;
  if (isAsciiWordCharacter(name[name.length - 1]) && isAsciiWordCharacter(after)) return false;
  return true;
}

function markedRanges(value: string): Array<{ start: number; end: number }> {
  return [...value.matchAll(/%[^%\r\n]+%/g)].map((match) => ({ start: match.index, end: match.index + match[0].length }));
}

function overlapsMarkedRange(start: number, end: number, ranges: Array<{ start: number; end: number }>): boolean {
  return ranges.some((range) => start < range.end && end > range.start);
}

function contextFor(value: string, start: number, end: number): string {
  const radius = 70;
  const left = Math.max(0, start - radius);
  const right = Math.min(value.length, end + radius);
  const prefix = left > 0 ? "…" : "";
  const suffix = right < value.length ? "…" : "";
  return `${prefix}${value.slice(left, right).replace(/\s+/g, " ").trim()}${suffix}`;
}

function isParentNode(node: AuditNode): node is ParentNode | Root {
  return "children" in node && Array.isArray(node.children);
}

export function scanLessonGlossaryCandidates(
  lesson: GlossaryAuditLesson,
  markdown: string,
  glossaryItems: GlossaryAuditItem[],
): GlossaryCandidate[] {
  const source = maskStaticExerciseSection(markdown);
  const tree = unified().use(remarkParse).parse(source) as Root;
  const variants = buildVariants(glossaryItems);
  const starts = lineStarts(source);
  const candidates: GlossaryCandidate[] = [];

  function visit(node: AuditNode, blocked = false): void {
    const nextBlocked = blocked || blockedNodeTypes.has(node.type);
    if (node.type === "text" && !nextBlocked) {
      const textNode = node as TextNode;
      const baseOffset = textNode.position?.start?.offset;
      if (baseOffset === undefined) return;
      const normalized = normalizedTextWithOffsets(textNode.value);
      const markers = markedRanges(textNode.value);
      const matches: Array<{ start: number; end: number; variant: GlossaryVariant }> = [];

      for (const variant of variants) {
        let index = 0;
        while ((index = normalized.text.indexOf(variant.normalizedName, index)) !== -1) {
          const normalizedEnd = index + variant.normalizedName.length;
          const originalStart = normalized.starts[index];
          const originalEnd = normalized.ends[normalizedEnd - 1];
          if (originalStart !== undefined && originalEnd !== undefined && hasValidAsciiBoundaries(normalized.text, index, variant.normalizedName) && !overlapsMarkedRange(originalStart, originalEnd, markers)) {
            matches.push({ start: originalStart, end: originalEnd, variant });
          }
          index += Math.max(variant.normalizedName.length, 1);
        }
      }

      matches.sort((a, b) => a.start - b.start || b.end - b.start - (a.end - a.start) || Number(a.variant.matchKind === "alias") - Number(b.variant.matchKind === "alias"));
      let acceptedUntil = -1;
      for (const match of matches) {
        if (match.start < acceptedUntil) continue;
        acceptedUntil = match.end;
        const offset = baseOffset + match.start;
        const location = sourceLocation(starts, offset);
        candidates.push({
          lessonId: lesson.id,
          lessonOrder: lesson.order,
          lessonSlug: lesson.slug,
          sourceFile: lesson.sourceFile,
          line: location.line,
          column: location.column,
          glossaryId: match.variant.item.id,
          termEn: match.variant.item.termEn,
          termZh: match.variant.item.termZh,
          matchedText: textNode.value.slice(match.start, match.end),
          matchedName: match.variant.name,
          matchKind: match.variant.matchKind,
          risk: match.variant.risk,
          context: contextFor(textNode.value, match.start, match.end),
        });
      }
    }
    if (isParentNode(node)) for (const child of node.children) visit(child, nextBlocked);
  }

  visit(tree);
  return candidates.toSorted((a, b) => a.line - b.line || a.column - b.column || a.glossaryId.localeCompare(b.glossaryId));
}

export function filterAuditLessons(lessons: GlossaryAuditLesson[], query?: string): GlossaryAuditLesson[] {
  if (!query) return lessons;
  const normalized = normalizeGlossaryName(query);
  return lessons.filter((lesson) => [lesson.id, lesson.slug, String(lesson.order)].some((value) => normalizeGlossaryName(value) === normalized));
}

export function filterGlossaryItems(items: GlossaryItem[], query?: string): GlossaryItem[] {
  const published = items.filter((item) => item.status === "published");
  if (!query) return published;
  const normalized = normalizeGlossaryName(query);
  return published.filter((item) => [item.id, item.termEn, item.termZh, ...item.aliases].some((value) => normalizeGlossaryName(value) === normalized));
}
