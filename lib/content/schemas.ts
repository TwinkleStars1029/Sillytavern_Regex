export const lessonStages = ["beginner", "intermediate", "applied", "worldbook"] as const;
export const contentStatuses = ["draft", "coming-soon", "published"] as const;
export const exerciseTypes = ["regex-find", "regex-replace", "predict-match", "predict-groups", "multiple-choice", "fix-regex", "flags", "open-design", "ordering"] as const;

export type LessonStage = (typeof lessonStages)[number];
export type ContentStatus = (typeof contentStatuses)[number];

export interface Lesson {
  id: string;
  order: number;
  slug: string;
  title: string;
  description: string;
  stage: LessonStage;
  objectives: string[];
  prerequisites: string[];
  sourceFile: string;
  status: ContentStatus;
  updatedAt: string;
}


export type ValidationIssue = { path: string; message: string };
const isObject = (value: unknown): value is Record<string, unknown> => typeof value === "object" && value !== null && !Array.isArray(value);
const nonEmpty = (value: unknown): value is string => typeof value === "string" && value.trim().length > 0;

export function validateLesson(value: unknown): ValidationIssue[] {
  if (!isObject(value)) return [{ path: "$", message: "must be an object" }];
  const issues: ValidationIssue[] = [];
  for (const key of ["id", "slug", "title", "description", "sourceFile", "status", "updatedAt"])
    if (!nonEmpty(value[key])) issues.push({ path: key, message: "must be a non-empty string" });
  if (!Number.isInteger(value.order) || Number(value.order) < 1) issues.push({ path: "order", message: "must be a positive integer" });
  if (!lessonStages.includes(value.stage as LessonStage)) issues.push({ path: "stage", message: "must be a supported stage" });
  if (!contentStatuses.includes(value.status as ContentStatus)) issues.push({ path: "status", message: "must be a supported status" });
  for (const key of ["objectives", "prerequisites"])
    if (!Array.isArray(value[key]) || !(value[key] as unknown[]).every(nonEmpty)) issues.push({ path: key, message: "must be an array of strings" });
  if (nonEmpty(value.slug) && !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(value.slug)) issues.push({ path: "slug", message: "must be kebab-case" });
  if (nonEmpty(value.updatedAt) && Number.isNaN(Date.parse(value.updatedAt))) issues.push({ path: "updatedAt", message: "must be an ISO date" });
  return issues;
}

export const contentSchemas = {
  lesson: { validate: validateLesson },
  exercise: { required: ["id", "lessonId", "order", "title", "type", "prompt", "tests", "referenceAnswer", "explanation", "status"] },
  example: { required: ["id", "slug", "title", "category", "description", "find", "flags", "replace", "input", "output", "status"] },
  cheatsheet: { required: ["id", "slug", "title", "stage", "entries", "status"] },
  glossary: { required: ["id", "termEn", "termZh", "aliases", "category", "definition", "syntax", "lessonIds", "exampleSlugs", "status"] },
} as const;
