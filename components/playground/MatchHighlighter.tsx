import type { RegexMatch } from "@/lib/regex/types";

export function MatchHighlighter({ input, matches }: { input: string; matches: RegexMatch[] }) {
  const nodes: React.ReactNode[] = []; let cursor = 0;
  for (const match of matches) {
    if (match.index < cursor) continue;
    if (match.index > cursor) { nodes.push(<span key={`text-${cursor}`}>{input.slice(cursor, match.index)}</span>); cursor = match.index; }
    if (match.index === match.end) nodes.push(<mark className="zero-match" key={`match-${match.number}-${match.index}`} title={`Match ${match.number}：零長度匹配`} data-match={match.number}>∅</mark>);
    else { nodes.push(<mark key={`match-${match.number}-${match.index}`} title={`Match ${match.number}`} data-match={match.number}>{input.slice(match.index, match.end)}</mark>); cursor = match.end; }
  }
  if (cursor < input.length) nodes.push(<span key={`text-${cursor}`}>{input.slice(cursor)}</span>);
  return <pre className="match-highlighter" aria-label="匹配高亮結果">{nodes.length ? nodes : input}</pre>;
}
