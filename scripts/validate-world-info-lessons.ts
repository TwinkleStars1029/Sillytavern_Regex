import { readFile } from "node:fs/promises";
import path from "node:path";

const root = process.cwd();
const lessonFiles = ["ch16.md", "ch17.md", "ch18.md", "ch19.md", "ch20.md"];
const referenceFile = "16~20課的世界書索引速查表.md";
const sources = new Map<string, string>();
const errors: string[] = [];

for (const file of [...lessonFiles, referenceFile]) {
  sources.set(file, await readFile(path.join(root, "content", "course", file), "utf8"));
}

const requiredTerms: Record<string, string[]> = {
  "ch16.md": ["Regex Extension", "Affects: World Info", "Regex Key", "/pattern/flags", "啟用資格"],
  "ch17.md": ["alternation", "Regex Key", "正例", "反例"],
  "ch18.md": ["Primary Key", "Optional Filter", "AND ANY", "AND ALL", "NOT ANY", "NOT ALL"],
  "ch19.md": ["Scan Depth", "Include Names", "Additional Matching Sources", "\\x01", "Context %／Budget", "插入順序"],
  "ch20.md": ["Recursive Scan", "Prevent further recursion", "Max Recursion Steps", "預算／順序", "測試矩陣"],
};

for (const [file, terms] of Object.entries(requiredTerms)) {
  const source = sources.get(file) ?? "";
  for (const term of terms) if (!source.includes(term)) errors.push(`${file}: missing current World Info term ${term}`);
}

const regexLiteral = /\/((?:\\.|[^/\r\n])+)\/([a-z]*)/g;
let checkedPatterns = 0;
for (const [file, source] of sources) {
  const withoutMarkdownLinks = source.replace(/\[[^\]]*\]\([^)]*\)/g, "");
  for (const match of withoutMarkdownLinks.matchAll(regexLiteral)) {
    const [, pattern, flags] = match;
    if (pattern === "pattern" && flags === "flags") continue;
    try {
      new RegExp(pattern, flags);
      checkedPatterns += 1;
    } catch (error) {
      errors.push(`${file}: invalid JavaScript regex /${pattern}/${flags} (${error instanceof Error ? error.message : String(error)})`);
    }
  }
}

if (checkedPatterns < 20) errors.push(`expected at least 20 authored World Info regex literals, found ${checkedPatterns}`);

if (errors.length) {
  console.error(`World Info lesson validation failed (${errors.length})\n${errors.map((error) => `- ${error}`).join("\n")}`);
  process.exitCode = 1;
} else {
  console.log(`World Info lesson validation passed: 5 lessons use current terminology and ${checkedPatterns} JavaScript regex literals compile.`);
}
