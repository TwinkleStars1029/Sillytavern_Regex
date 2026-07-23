const exerciseHeadingPattern = /^(#{1,2})[ \t]+[^\r\n]*練習(?:題|：|:|$)[^\r\n]*$/m;

/**
 * Removes the authored exercise section that is replaced by the interactive
 * catalog. A section ends at the next heading of the same or a higher level,
 * so lesson recaps and subsequent material remain visible.
 */
export function stripStaticExerciseSection(markdown: string): string {
  const exerciseHeading = exerciseHeadingPattern.exec(markdown);
  if (!exerciseHeading) return markdown;

  const headingLevel = exerciseHeading[1].length;
  const sectionStart = exerciseHeading.index;
  const contentAfterHeading = markdown.slice(sectionStart + exerciseHeading[0].length);
  const nextSectionPattern = new RegExp(`^#{1,${headingLevel}}[ \\t]+.+$`, "m");
  const nextSection = nextSectionPattern.exec(contentAfterHeading);

  if (!nextSection) return markdown.slice(0, sectionStart);
  return markdown.slice(0, sectionStart) + contentAfterHeading.slice(nextSection.index);
}
