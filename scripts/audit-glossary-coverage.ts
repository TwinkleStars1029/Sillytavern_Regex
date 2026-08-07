import { readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { glossaryItems } from "../content/glossary/index.ts";
import lessonsJson from "../content/lessons/index.json" with { type: "json" };
import {
  filterAuditLessons,
  filterGlossaryItems,
  scanLessonGlossaryCandidates,
  type GlossaryAuditLesson,
  type GlossaryCandidate,
} from "../lib/content/glossary-audit.ts";

interface CliOptions {
  lesson?: string;
  term?: string;
  format: "text" | "json";
  help: boolean;
}

const usage = `Usage: npm run audit:glossary -- [options]

Options:
  --lesson <id|order|slug>  Only scan one published lesson
  --term <id|term|alias>    Only report one published glossary item
  --format <text|json>      Output format (default: text)
  --help                    Show this help

This command is read-only and never modifies course Markdown.`;

function parseOptions(args: string[]): CliOptions {
  const options: CliOptions = { format: "text", help: false };
  for (let index = 0; index < args.length; index++) {
    const argument = args[index];
    if (argument === "--help" || argument === "-h") options.help = true;
    else if (argument === "--lesson" || argument === "--term" || argument === "--format") {
      const value = args[++index];
      if (!value || value.startsWith("--")) throw new Error(`${argument} requires a value`);
      if (argument === "--lesson") options.lesson = value;
      else if (argument === "--term") options.term = value;
      else if (value === "text" || value === "json") options.format = value;
      else throw new Error(`unsupported format: ${value}`);
    } else throw new Error(`unknown option: ${argument}`);
  }
  return options;
}

function textReport(candidates: GlossaryCandidate[], lessons: GlossaryAuditLesson[]): string {
  const counts = { low: 0, medium: 0, high: 0 };
  for (const candidate of candidates) counts[candidate.risk]++;
  const lines = [
    `Glossary audit: ${lessons.length} lesson${lessons.length === 1 ? "" : "s"}, ${candidates.length} candidates (low ${counts.low}, medium ${counts.medium}, high ${counts.high})`,
    "Read-only report: review candidates by lesson before adding any %term% marker.",
  ];
  for (const lesson of lessons) {
    const lessonCandidates = candidates.filter((candidate) => candidate.lessonId === lesson.id);
    lines.push("", `## ${lesson.id} · ${lesson.title} (${lessonCandidates.length})`);
    if (!lessonCandidates.length) {
      lines.push("No candidates.");
      continue;
    }
    for (const candidate of lessonCandidates) {
      lines.push(
        `${candidate.sourceFile}:${candidate.line}:${candidate.column} [${candidate.risk}] ${candidate.glossaryId} · ${candidate.termEn}／${candidate.termZh} (${candidate.matchKind}: ${candidate.matchedText})`,
        `  ${candidate.context}`,
      );
    }
  }
  return lines.join("\n");
}

async function main(): Promise<void> {
  let options: CliOptions;
  try {
    options = parseOptions(process.argv.slice(2));
  } catch (error) {
    console.error(error instanceof Error ? error.message : String(error));
    console.error(usage);
    process.exitCode = 1;
    return;
  }
  if (options.help) {
    console.log(usage);
    return;
  }

  const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
  const publishedLessons = (lessonsJson as GlossaryAuditLesson[]).filter((lesson) => (lesson as GlossaryAuditLesson & { status?: string }).status === "published");
  const lessons = filterAuditLessons(publishedLessons, options.lesson);
  const terms = filterGlossaryItems(glossaryItems, options.term);
  if (options.lesson && !lessons.length) throw new Error(`unknown published lesson: ${options.lesson}`);
  if (options.term && !terms.length) throw new Error(`unknown published glossary item: ${options.term}`);

  const candidates: GlossaryCandidate[] = [];
  for (const lesson of lessons) {
    const markdown = await readFile(path.join(root, lesson.sourceFile), "utf8");
    candidates.push(...scanLessonGlossaryCandidates(lesson, markdown, terms));
  }

  if (options.format === "json") console.log(JSON.stringify({ lessons, candidates }, null, 2));
  else console.log(textReport(candidates, lessons));
}

main().catch((error) => {
  console.error(error instanceof Error ? error.message : String(error));
  process.exitCode = 1;
});
