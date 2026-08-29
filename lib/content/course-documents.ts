import appendixRaw from "@/content/course/附錄-在SillyTavern掛上規則.md?raw";
import introductionRaw from "@/content/course/前言：Regex簡介.md?raw";
import worldInfoAppendixRaw from "@/content/course/附錄-在SillyTavern設定世界書.md?raw";
import { extractToc, type TocItem } from "./loader";

export interface CourseDocument {
  markdown: string;
  toc: TocItem[];
}

function prepareDocument(source: string): CourseDocument {
  const markdown = source
    .replace(/^(?:#\s*)?.*\r?\n/, "")
    .replace(/^(#{1,5})(\s+)/gm, (_, hashes: string, space: string) => `${"#".repeat(hashes.length + 1)}${space}`)
    .trim();
  return { markdown, toc: extractToc(markdown) };
}

export const introductionDocument = prepareDocument(introductionRaw);
export const regexAppendixDocument = prepareDocument(appendixRaw);
export const worldInfoAppendixDocument = prepareDocument(worldInfoAppendixRaw);

/** @deprecated Prefer regexAppendixDocument so the guide responsibility is explicit. */
export const appendixDocument = regexAppendixDocument;
