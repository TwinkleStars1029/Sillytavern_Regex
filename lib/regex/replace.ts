export function normalizeReplacement(template: string): string {
  return template.replaceAll("{{match}}", () => "$&");
}

export function applyReplacement(input: string, regex: RegExp, template: string): string {
  regex.lastIndex = 0;
  return input.replace(regex, normalizeReplacement(template));
}

export function replacementWarnings(template: string, captureCount: number): string[] {
  const references = [...template.matchAll(/\$([1-9]\d?)/g)].map((match) => Number(match[1]));
  const missing = [...new Set(references.filter((number) => number > captureCount))];
  return missing.length ? [`Replace 引用了不存在的捕捉組：${missing.map((number) => `$${number}`).join("、")}。`] : [];
}
