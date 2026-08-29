import type { ResourceItem } from "@/content/resources/index";

export function ResourceEntry({ item }: { item: ResourceItem }) {
  return (
    <article className="resource-entry" id={item.id}>
      <h3>{item.title}</h3>
      <p className="resource-entry-link">
        <a href={item.url} target="_blank" rel="noopener noreferrer">
          前往網站
          <span className="external-mark" aria-hidden="true">↗</span>
          <span className="sr-only">（另開新視窗）</span>
        </a>
      </p>
      {item.description.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
      <p className="resource-suitable"><strong>適合：</strong>{item.suitableFor}</p>
    </article>
  );
}
