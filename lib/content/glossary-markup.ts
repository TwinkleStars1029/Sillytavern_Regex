import type { GlossaryItem } from "../library/types.ts";
import { buildGlossaryLookup, normalizeGlossaryName } from "./glossary-lookup.ts";

interface HastText {
  type: "text";
  value: string;
}

interface HastElement {
  type: "element";
  tagName: string;
  properties: Record<string, string | string[]>;
  children: HastNode[];
}

interface HastParent {
  type: "root" | "element";
  tagName?: string;
  children: HastNode[];
}

type HastNode = HastText | HastElement | HastParent | { type: string };

const blockedTags = new Set(["a", "code", "pre", "h1", "h2", "h3", "h4", "h5", "h6", "script", "style"]);

function isParent(node: HastNode): node is HastParent | HastElement {
  return "children" in node && Array.isArray(node.children);
}

function isText(node: HastNode): node is HastText {
  return node.type === "text" && "value" in node && typeof node.value === "string";
}

function glossaryLink(text: string, item: GlossaryItem): HastElement {
  return {
    type: "element",
    tagName: "a",
    properties: {
      className: ["glossary-term"],
      dataGlossaryId: item.id,
      href: `/glossary#${item.id}`,
    },
    children: [{ type: "text", value: text }],
  };
}

function transformText(value: string, lookup: Map<string, GlossaryItem>): HastNode[] | undefined {
  const nodes: HastNode[] = [];
  let cursor = 0;
  let transformed = false;
  for (const marker of value.matchAll(/%([^%\r\n]+)%/g)) {
    const item = lookup.get(normalizeGlossaryName(marker[1]));
    if (!item || marker.index === undefined) continue;
    if (marker.index > cursor) nodes.push({ type: "text", value: value.slice(cursor, marker.index) });
    nodes.push(glossaryLink(marker[1], item));
    cursor = marker.index + marker[0].length;
    transformed = true;
  }
  if (!transformed) return undefined;
  if (cursor < value.length) nodes.push({ type: "text", value: value.slice(cursor) });
  return nodes;
}

export function transformGlossaryMarkerTree(tree: HastParent, items: GlossaryItem[]): void {
  const lookup = buildGlossaryLookup(items);

  function visit(parent: HastParent | HastElement, blocked = false): void {
    const nextBlocked = blocked || (parent.type === "element" && blockedTags.has(parent.tagName ?? ""));
    const children: HastNode[] = [];
    for (const child of parent.children) {
      if (isText(child) && !nextBlocked) children.push(...(transformText(child.value, lookup) ?? [child]));
      else {
        if (isParent(child)) visit(child, nextBlocked);
        children.push(child);
      }
    }
    parent.children = children;
  }

  visit(tree);
}

export function rehypeGlossaryMarkers(options: { items: GlossaryItem[] }) {
  return function transformer(tree: HastParent): void {
    transformGlossaryMarkerTree(tree, options.items);
  };
}
