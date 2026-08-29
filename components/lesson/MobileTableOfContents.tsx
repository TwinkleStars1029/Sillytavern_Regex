import type { TocItem } from "@/lib/content/loader";
import { TableOfContents } from "@/components/lesson/TableOfContents";

export function MobileTableOfContents({ items }: { items: TocItem[] }) {
  return (
    <details className="mobile-toc">
      <summary>
        <span className="mobile-toc-summary-copy">
          <span className="mobile-toc-kicker">Page index</span>
          <span className="mobile-toc-title-row">
            <strong>本頁章節</strong>
            <small>{items.length} 個段落</small>
          </span>
        </span>
        <span className="mobile-toc-toggle" aria-hidden="true" />
      </summary>
      <div className="mobile-toc-panel">
        <TableOfContents items={items} />
      </div>
    </details>
  );
}
