export function LessonObjectives({ objectives }: { objectives: string[] }) {
  return <aside className="objectives" aria-labelledby="objectives-title"><h2 id="objectives-title">這堂課會學到</h2><ul>{objectives.map((objective) => <li key={objective}>{objective}</li>)}</ul></aside>;
}
