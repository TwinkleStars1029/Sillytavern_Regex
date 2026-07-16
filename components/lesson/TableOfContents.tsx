import type { TocItem } from "@/lib/content/loader";

export function TableOfContents({ items }: { items: TocItem[] }) {
  return <nav className="toc" aria-label="本頁章節"><strong>本頁章節</strong><ol>{items.map((item) => <li className={`toc-level-${item.level}`} key={item.id}><a href={`#${item.id}`}>{item.text}</a></li>)}</ol></nav>;
}
