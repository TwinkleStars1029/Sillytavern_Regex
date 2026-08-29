import { access, readdir, readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const ignored = new Set([".git", ".next", ".wrangler", "dist", "node_modules", "work", "build"]);

async function markdownFiles(directory: string): Promise<string[]> {
  const output: string[] = [];
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    if (ignored.has(entry.name)) continue;
    const fullPath = path.join(directory, entry.name);
    if (entry.isDirectory()) output.push(...await markdownFiles(fullPath));
    else if (entry.name.endsWith(".md")) output.push(fullPath);
  }
  return output;
}

const failures: string[] = [];
let checked = 0;
for (const file of await markdownFiles(root)) {
  const source = await readFile(file, "utf8");
  const links = source.matchAll(/\[[^\]]*\]\(([^)]+)\)/g);
  for (const link of links) {
    const target = link[1].trim().replace(/^<|>$/g, "");
    if (/^(?:https?:|mailto:|#)/i.test(target)) continue;
    if (target.startsWith("/")) continue;
    checked += 1;
    const rawPath = target.split("#", 1)[0].replace(/\\/g, "/");
    let decoded = rawPath;
    try { decoded = decodeURIComponent(rawPath); } catch { failures.push(`${path.relative(root, file)}: invalid URL encoding in ${target}`); continue; }
    try { await access(path.resolve(path.dirname(file), decoded)); }
    catch { failures.push(`${path.relative(root, file)}: missing ${decoded}`); }
  }
}

if (failures.length) {
  console.error(`Link check failed:\n- ${failures.join("\n- ")}`);
  process.exitCode = 1;
} else console.log(`Link check passed: ${checked} local Markdown links resolve.`);
