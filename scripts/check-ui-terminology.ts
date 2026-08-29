import { readdir, readFile, stat } from "node:fs/promises";
import { extname, relative, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const projectRoot = fileURLToPath(new URL("../", import.meta.url));
const allowedExtensions = new Set([".json", ".md", ".ts", ".tsx"]);
const targets = [
  "app",
  "components",
  "content/cheatsheets",
  "content/course",
  "content/exercises",
  "content/examples",
  "content/glossary/index.ts",
  "content/sillytavern",
] as const;

const supersededTerms = [
  { term: "作用對象", use: "影響條目（Affects）" },
  { term: "角色規則腳本", use: "區域腳本（Scoped scripts）" },
  { term: "替換內容", use: "「取代為」欄位內容（Replace With）" },
] as const;

async function collectFiles(path: string): Promise<string[]> {
  const info = await stat(path);
  if (info.isFile()) return allowedExtensions.has(extname(path)) ? [path] : [];
  const entries = await readdir(path, { withFileTypes: true });
  return (await Promise.all(entries.map((entry) => collectFiles(resolve(path, entry.name))))).flat();
}

const files = (await Promise.all(targets.map((target) => collectFiles(resolve(projectRoot, target))))).flat();
const violations: string[] = [];

for (const file of files) {
  const source = await readFile(file, "utf8");
  for (const rule of supersededTerms) {
    let offset = source.indexOf(rule.term);
    while (offset !== -1) {
      const line = source.slice(0, offset).split(/\r?\n/u).length;
      violations.push(`${relative(projectRoot, file)}:${line}: 「${rule.term}」請改用「${rule.use}」`);
      offset = source.indexOf(rule.term, offset + rule.term.length);
    }
  }
}

if (violations.length) {
  console.error(`UI terminology check failed (${violations.length})\n${violations.map((item) => `- ${item}`).join("\n")}`);
  process.exitCode = 1;
} else {
  console.log(`UI terminology check passed: ${files.length} user-facing files use SillyTavern 1.18.0 labels.`);
}
