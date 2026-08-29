import { resourceCategories, type ResourceItem } from "@/content/resources/index";

export function ResourceComparison({ items }: { items: readonly ResourceItem[] }) {
  return (
    <nav className="resource-index" aria-label="推薦資源索引">
      {resourceCategories.map((category) => (
        <section className={`resource-index-group resource-index-group-${category.id}`} aria-labelledby={`resource-index-${category.id}`} key={category.id}>
          <h3 id={`resource-index-${category.id}`}>{category.title}</h3>
          <dl>
            {items.filter((item) => item.category === category.id).map((item) => (
              <div className="resource-index-row" key={item.id}>
                <dt><a href={`#${item.id}`}>{item.comparisonLabel}</a></dt>
                <dd>{item.positioning}</dd>
              </div>
            ))}
          </dl>
        </section>
      ))}
    </nav>
  );
}
