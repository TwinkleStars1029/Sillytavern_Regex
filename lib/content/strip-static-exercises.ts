const exerciseHeadingPattern = /^(#{1,2})[ \t]+[^\r\n]*練習(?:題|：|:|$)[^\r\n]*$/m;

export interface MarkdownRange {
  start: number;
  end: number;
}

export function findStaticExerciseSection(markdown: string): MarkdownRange | undefined {
  const exerciseHeading = exerciseHeadingPattern.exec(markdown);
  if (!exerciseHeading) return undefined;

  const headingLevel = exerciseHeading[1].length;
  const start = exerciseHeading.index;
  const afterHeading = start + exerciseHeading[0].length;
  const contentAfterHeading = markdown.slice(afterHeading);
  const nextSectionPattern = new RegExp(`^#{1,${headingLevel}}[ \\t]+.+$`, "m");
  const nextSection = nextSectionPattern.exec(contentAfterHeading);

  return { start, end: nextSection ? afterHeading + nextSection.index : markdown.length };
}

/**
 * Removes the authored exercise section that is replaced by the interactive
 * catalog. A section ends at the next heading of the same or a higher level,
 * so lesson recaps and subsequent material remain visible.
 */
export function stripStaticExerciseSection(markdown: string): string {
  const section = findStaticExerciseSection(markdown);
  if (!section) return markdown;
  return markdown.slice(0, section.start) + markdown.slice(section.end);
}
