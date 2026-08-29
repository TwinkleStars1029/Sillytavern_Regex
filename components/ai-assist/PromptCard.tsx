import Link from "@/components/common/BaseLink";
import type { AiPromptItem } from "@/content/ai-prompts/index";
import { CopyPromptButton } from "@/components/ai-assist/CopyPromptButton";

export function PromptCard({ item }: { item: AiPromptItem }) {
  return (
    <article className="prompt-card" id={`prompt-${item.id}`} aria-labelledby={`prompt-title-${item.id}`}>
      <header className="prompt-card-header">
        <div>
          <p className="eyebrow">Prompt</p>
          <h3 id={`prompt-title-${item.id}`}>{item.title}</h3>
          <p>{item.summary}</p>
        </div>
        <CopyPromptButton label={item.title} prompt={item.prompt} />
      </header>

      <p className="prompt-card-use-when">{item.useWhen}</p>

      <div className="prompt-card-body">
        <section aria-labelledby={`prompt-body-${item.id}`}>
          <h4 id={`prompt-body-${item.id}`}>完整 Prompt</h4>
          <pre className="prompt-card-pre">
            <code>{item.prompt}</code>
          </pre>
        </section>

        <section aria-labelledby={`prompt-placeholders-${item.id}`}>
          <h4 id={`prompt-placeholders-${item.id}`}>待替換欄位</h4>
          <ul className="prompt-card-placeholders">
            {item.placeholders.map((placeholder) => (
              <li key={placeholder}>
                <code>{placeholder}</code>
              </li>
            ))}
          </ul>
        </section>
      </div>

      <footer className="prompt-card-footer">
        <p>相關本站入口</p>
        <ul className="prompt-card-links">
          {item.relatedLinks.map((link) => (
            <li key={link.href}>
              <Link href={link.href}>{link.label} →</Link>
            </li>
          ))}
        </ul>
      </footer>
    </article>
  );
}
