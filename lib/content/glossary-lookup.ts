import type { GlossaryItem } from "../library/types.ts";

export function normalizeGlossaryName(value: string): string {
  return value.normalize("NFKC").toLocaleLowerCase("en-US");
}

export function buildGlossaryLookup(items: GlossaryItem[]): Map<string, GlossaryItem> {
  const lookup = new Map<string, GlossaryItem>();
  for (const item of items) {
    if (item.status !== "published") continue;
    for (const name of [item.termEn, item.termZh, ...item.aliases]) {
      const key = normalizeGlossaryName(name);
      const existing = lookup.get(key);
      if (existing && existing.id !== item.id) throw new Error(`Glossary name collision: ${name} maps to ${existing.id} and ${item.id}`);
      lookup.set(key, item);
    }
  }
  return lookup;
}

export function resolveGlossaryName(items: GlossaryItem[], name: string): GlossaryItem | undefined {
  return buildGlossaryLookup(items).get(normalizeGlossaryName(name));
}
