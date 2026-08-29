import { isValidElement, type ReactNode } from "react";
import ReactMarkdown, { type Components } from "react-markdown";
import rehypeRaw from "rehype-raw";
import rehypeSanitize, { defaultSchema } from "rehype-sanitize";
import remarkGfm from "remark-gfm";
import { CodeBlock } from "./CodeBlock";
import { GlossaryInteraction } from "./GlossaryInteraction";
import { PlaygroundTestCard, RegexRuleCard } from "./RegexRuleCard";
import { SetupScreenshot } from "./SetupScreenshot";
import { SillyTavernInterfaceGuide } from "./SillyTavernInterfaceGuide";
import { SillyTavernWorldInfoGuide, SillyTavernWorldInfoPanel } from "./SillyTavernWorldInfoGuide";
import { glossaryItems } from "@/content/glossary/index";
import { rehypeGlossaryMarkers } from "@/lib/content/glossary-markup";
import type { TocItem } from "@/lib/content/loader";
import { parsePlaygroundTestBlock, parseRegexRuleBlock } from "@/lib/content/regex-rule";
import { parseSetupScreenshotBlock } from "@/lib/content/setup-screenshot";
import { parseWorldInfoInterfacePanel } from "@/lib/content/world-info-interface-panel";
import { withBasePath } from "@/lib/paths";
import { sanitizePreviewHtml } from "@/lib/security/html-preview";

const anchorAttributes = (defaultSchema.attributes?.a ?? []).filter((attribute) => !Array.isArray(attribute) || attribute[0] !== "className");
const safeSchema = {
  ...defaultSchema,
  tagNames: [...(defaultSchema.tagNames ?? []), "details", "summary", "kbd"],
  attributes: {
    ...defaultSchema.attributes,
    a: [...anchorAttributes, "target", "rel", "dataGlossaryId", ["className", "data-footnote-backref", "glossary-term"]],
    code: [...(defaultSchema.attributes?.code ?? []), "className"],
  },
};

function textContent(node: ReactNode): string {
  if (typeof node === "string" || typeof node === "number") return String(node);
  if (Array.isArray(node)) return node.map(textContent).join("");
  if (isValidElement<{ children?: ReactNode }>(node)) return textContent(node.props.children);
  return "";
}

export function MarkdownLesson({ source, toc }: { source: string; toc: TocItem[] }) {
  let headingIndex = 0;
  const heading = (level: 2 | 3 | 4) => function Heading({ children }: { children?: ReactNode }) {
    const item = toc[headingIndex++];
    const Tag = `h${level}` as const;
    return <Tag id={item?.id}>{children}<a className="heading-anchor" href={`#${item?.id}`} aria-label={`連結到${textContent(children)}`}>#</a></Tag>;
  };
  const components: Components = {
    h2: heading(2), h3: heading(3), h4: heading(4),
    pre({ children }) {
      const child = isValidElement<{ children?: ReactNode; className?: string }>(children) ? children : undefined;
      const code = textContent(child?.props.children).replace(/\n$/, "");
      const language = child?.props.className?.match(/language-([\w-]+)/)?.[1];
      if (language === "regex-rule") {
        const rule = parseRegexRuleBlock(code);
        if (rule) return <RegexRuleCard {...rule} safeOutputHtml={sanitizePreviewHtml(rule.outputHtml)} />;
      }
      if (language === "playground-test") {
        const test = parsePlaygroundTestBlock(code);
        if (test) return <PlaygroundTestCard {...test} />;
      }
      if (language === "sillytavern-ui-guide") return <SillyTavernInterfaceGuide />;
      if (language === "world-info-ui-guide") return <SillyTavernWorldInfoGuide />;
      if (language === "world-info-ui-panel") {
        const panel = parseWorldInfoInterfacePanel(code);
        if (panel) return <SillyTavernWorldInfoPanel panel={panel} />;
      }
      if (language === "sillytavern-shot") {
        const screenshot = parseSetupScreenshotBlock(code);
        if (screenshot) return <SetupScreenshot {...screenshot} />;
      }
      return <CodeBlock code={code} language={language} />;
    },
    a({ href = "", children, ...rest }) {
      const { node, ...anchorProps } = rest;
      void node;
      const external = /^https?:\/\//i.test(href);
      return <a href={external ? href : withBasePath(href)} {...anchorProps} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>{children}{external && <span className="external-mark" aria-label="（另開新視窗）">↗</span>}</a>;
    },
    blockquote({ children }) { return <blockquote className="callout">{children}</blockquote>; },
    table({ children }) { return <div className="table-scroll" tabIndex={0}><table>{children}</table></div>; },
  };
  return <GlossaryInteraction><article className="lesson-content"><ReactMarkdown remarkPlugins={[remarkGfm]} rehypePlugins={[rehypeRaw, [rehypeGlossaryMarkers, { items: glossaryItems }], [rehypeSanitize, safeSchema]]} components={components}>{source}</ReactMarkdown></article></GlossaryInteraction>;
}
