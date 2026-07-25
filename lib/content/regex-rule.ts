export interface RegexRuleBlock {
  title?: string;
  input: string;
  find: string;
  replace: string;
  outputHtml: string;
}

export interface PlaygroundTestBlock {
  pattern: string;
  input: string;
  replace: string;
  flags?: string;
  expectedCapture?: string;
}

export function parseRegexRuleBlock(source: string): RegexRuleBlock | null {
  try {
    const value = JSON.parse(source) as Record<string, unknown>;
    if (!value || typeof value !== "object") return null;
    if (typeof value.input !== "string" || typeof value.find !== "string" || typeof value.replace !== "string" || typeof value.outputHtml !== "string") return null;
    if (!value.input.trim() || !value.find.trim() || !value.outputHtml.trim()) return null;
    if (value.title !== undefined && typeof value.title !== "string") return null;
    return { title: value.title, input: value.input, find: value.find, replace: value.replace, outputHtml: value.outputHtml };
  } catch {
    return null;
  }
}

export function parsePlaygroundTestBlock(source: string): PlaygroundTestBlock | null {
  try {
    const value = JSON.parse(source) as Record<string, unknown>;
    if (!value || typeof value !== "object") return null;
    if (typeof value.pattern !== "string" || typeof value.input !== "string" || typeof value.replace !== "string") return null;
    if (!value.pattern.trim() || !value.input.trim()) return null;
    if (value.flags !== undefined && typeof value.flags !== "string") return null;
    if (value.expectedCapture !== undefined && typeof value.expectedCapture !== "string") return null;
    return { pattern: value.pattern, input: value.input, replace: value.replace, flags: value.flags, expectedCapture: value.expectedCapture };
  } catch {
    return null;
  }
}
