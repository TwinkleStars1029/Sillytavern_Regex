import type { RegexMatch } from "@/lib/regex/types";

export function CaptureGroupTable({ matches }: { matches: RegexMatch[] }) {
  if (!matches.length) return <p className="empty-result">目前沒有匹配。</p>;
  return <div className="capture-list">{matches.map((match) => <details key={`${match.number}-${match.index}`} open={match.number === 1}><summary>Match {match.number} · index {match.index}–{match.end} · {match.text || "（空字串）"}</summary><div className="capture-table-wrap"><table><thead><tr><th>群組</th><th>內容</th><th>位置</th></tr></thead><tbody><tr><td>完整匹配</td><td><code>{match.text || "（空字串）"}</code></td><td>{match.index}–{match.end}</td></tr>{match.groups.map((group) => <tr key={group.number}><td>${group.number}</td><td><code>{group.value ?? "（未參與匹配）"}</code></td><td>{group.start === undefined ? "—" : `${group.start}–${group.end}`}</td></tr>)}{Object.entries(match.namedGroups).map(([name, value]) => <tr key={name}><td>&lt;{name}&gt;</td><td><code>{value ?? "（未參與匹配）"}</code></td><td>named</td></tr>)}</tbody></table></div></details>)}</div>;
}
