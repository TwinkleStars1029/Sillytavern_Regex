import type { Metadata } from "next";
import { MobileTableOfContents } from "@/components/lesson/MobileTableOfContents";
import { TableOfContents } from "@/components/lesson/TableOfContents";
import { ResourceComparison } from "@/components/resources/ResourceComparison";
import { ResourceEntry } from "@/components/resources/ResourceEntry";
import { resourceCategories, resourceItems } from "@/content/resources/index";
import type { TocItem } from "@/lib/content/loader";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata(
  "推薦網站｜Regex Tavern 互動教室",
  "整理 Regex 測試、學習影片、SillyTavern 教學站與 AI RP Wiki，依用途快速找到延伸資源。",
  "/resources",
);

const tocItems: TocItem[] = [
  { id: "resource-overview", text: "資源索引", level: 2 },
  ...resourceCategories.flatMap((category) => [
    { id: `${category.id}-resources`, text: category.title, level: 2 },
    ...resourceItems.filter((item) => item.category === category.id).map((item) => ({ id: item.id, text: item.title, level: 3 })),
  ]),
];

export default function ResourcesPage() {
  return (
    <main className="resource-lesson-page">
      <article className="resource-main">
        <header className="lesson-hero">
          <p className="eyebrow">Recommended resources</p>
          <h1>推薦網站</h1>
          <p>從 Regex 測試與實際應用，到 SillyTavern 操作、AI RP 原理與百科型知識庫，依照目前需求選擇適合的延伸資源。</p>
        </header>

        <MobileTableOfContents items={tocItems} />

        <div className="lesson-content resource-article-content">
          <section id="resource-overview" aria-labelledby="resource-overview-title">
            <h2 id="resource-overview-title">資源索引</h2>
            <p>依資源類型與用途快速找到適合的延伸內容，再前往下方閱讀完整介紹。</p>
            <ResourceComparison items={resourceItems} />
          </section>

          {resourceCategories.map((category) => (
            <section id={`${category.id}-resources`} aria-labelledby={`${category.id}-resources-title`} key={category.id}>
              <h2 id={`${category.id}-resources-title`}>{category.title}</h2>
              {resourceItems.filter((item) => item.category === category.id).map((item) => <ResourceEntry item={item} key={item.id} />)}
            </section>
          ))}

          <aside className="unofficial-note resource-disclaimer" aria-label="外部資源聲明">
            <strong>外部資源提醒</strong>
            <p>以上連結會前往第三方網站。各網站的內容、存取方式與服務條款可能變動；本站整理資源僅供延伸學習，不代表與對方隸屬、合作或互相背書。</p>
          </aside>
        </div>
      </article>

      <aside className="resource-toc-column">
        <TableOfContents items={tocItems} />
      </aside>
    </main>
  );
}
