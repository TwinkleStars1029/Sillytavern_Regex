import sanitizeHtml from "sanitize-html";

export const PREVIEW_CSP = "default-src 'none'; script-src 'none'; connect-src 'none'; img-src data:; style-src 'unsafe-inline'; font-src 'none'; frame-src 'none'; object-src 'none'; media-src 'none'; form-action 'none'; base-uri 'none'; navigate-to 'none'; sandbox";

export function sanitizePreviewHtml(value: string): string {
  return sanitizeHtml(value, {
    allowedTags: ["div", "section", "article", "header", "footer", "main", "aside", "p", "span", "strong", "em", "b", "i", "u", "s", "small", "br", "hr", "ul", "ol", "li", "dl", "dt", "dd", "h1", "h2", "h3", "h4", "h5", "h6", "pre", "code", "blockquote", "table", "thead", "tbody", "tfoot", "tr", "th", "td", "details", "summary", "img"],
    allowedAttributes: { "*": ["class", "title", "aria-label", "role", "style"], img: ["src", "alt", "width", "height"] },
    allowedSchemesByTag: { img: ["data"] },
    allowedStyles: {
      "*": {
        color: [/^(?:#[0-9a-f]{3,8}|rgba?\([\d\s,.%]+\)|[a-z]+)$/i],
        "background-color": [/^(?:#[0-9a-f]{3,8}|rgba?\([\d\s,.%]+\)|[a-z]+)$/i],
        "text-align": [/^(?:left|right|center|justify)$/],
        "font-weight": [/^(?:normal|bold|[1-9]00)$/],
        "font-style": [/^(?:normal|italic)$/],
        padding: [/^[\d\s.%rempx-]+$/], margin: [/^[\d\s.%rempx-]+$/],
        border: [/^[#\w\d\s.%(),-]+$/], "border-radius": [/^[\d\s.%rempx-]+$/],
      },
    },
    disallowedTagsMode: "discard",
  });
}

export function buildPreviewDocument(value: string): string {
  const safe = sanitizePreviewHtml(value);
  return `<!doctype html><html lang="zh-Hant"><head><meta charset="utf-8"><meta http-equiv="Content-Security-Policy" content="${PREVIEW_CSP}"><meta name="referrer" content="no-referrer"><meta name="viewport" content="width=device-width,initial-scale=1"><style>body{margin:0;padding:16px;background:#fff;color:#222;font:16px/1.6 system-ui,sans-serif;overflow-wrap:anywhere}pre{white-space:pre-wrap}img{max-width:100%;height:auto}</style></head><body>${safe}</body></html>`;
}
