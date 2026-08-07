"use client";

import Link from "@/components/common/BaseLink";
import { useMemo, useState } from "react";
import { filterGlossary } from "@/lib/library/filter-items";
import { glossaryCategories, glossaryCategoryLabels, type GlossaryCategory, type GlossaryItem } from "@/lib/library/types";

export function GlossaryLibrary({ items, lessonSlugs }: { items: GlossaryItem[]; lessonSlugs: Record<string, string> }) {
  const [q, setQ] = useState("");
  const [category, setCategory] = useState<GlossaryCategory>();
  const publishedItems = useMemo(() => items.filter((item) => item.status === "published"), [items]);
  const categoryCounts = useMemo(() => new Map(glossaryCategories.map((item) => [item.id, publishedItems.filter((term) => term.category === item.id).length])), [publishedItems]);
  const result = useMemo(() => filterGlossary(publishedItems, { q, category }), [publishedItems, q, category]);

  return <>
    <section className="library-filters glossary-filters" aria-label="字典篩選">
      <label>搜尋術語<input type="search" value={q} onChange={(event) => setQ(event.target.value)} placeholder="捕捉組、Lookahead、Affects…" /></label>
      <fieldset className="glossary-category-filter">
        <legend>依分類瀏覽</legend>
        <div className="glossary-category-options">
          <button type="button" aria-pressed={!category} onClick={() => setCategory(undefined)}>全部 <span>{publishedItems.length}</span></button>
          {glossaryCategories.map((item) => <button type="button" key={item.id} aria-pressed={category === item.id} onClick={() => setCategory(item.id)}>{item.label} <span>{categoryCounts.get(item.id) ?? 0}</span></button>)}
        </div>
      </fieldset>
    </section>
    <p className="glossary-result-count" aria-live="polite">找到 {result.length} 個術語{category ? ` · ${glossaryCategoryLabels.get(category)}` : ""}</p>
    <dl className="glossary-list">
      {result.map((item) => <div id={item.id} data-glossary-category={item.category} key={item.id}>
        <dt className="glossary-term-heading">
          <span><small>中文</small><strong>{item.termZh}</strong></span>
          <span lang="en"><small>English</small><strong>{item.termEn}</strong></span>
        </dt>
        <dd>
          <p className="glossary-category-badge">{glossaryCategoryLabels.get(item.category)}</p>
          {item.aliases.length > 0 && <p className="glossary-aliases"><strong>其他名稱：</strong>{item.aliases.join("／")}</p>}
          <p>{item.definition}</p>
          <code>{item.syntax}</code>
          <p>相關：{item.lessonIds.map((id) => <Link key={id} href={`/learn/${lessonSlugs[id]}`}>{id}</Link>)}{item.exampleSlugs.map((slug) => <Link key={slug} href={`/examples/${slug}`}>{slug}</Link>)}</p>
        </dd>
      </div>)}
    </dl>
    {!result.length && <div className="practice-empty"><h2>找不到符合條件的術語</h2><p>可以清除搜尋文字，或改回顯示全部分類。</p><div className="glossary-empty-actions">{q && <button type="button" onClick={() => setQ("")}>清除搜尋</button>}{category && <button type="button" onClick={() => setCategory(undefined)}>顯示全部分類</button>}</div></div>}
  </>;
}
