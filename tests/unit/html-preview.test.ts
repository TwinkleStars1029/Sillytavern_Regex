import assert from "node:assert/strict";
import test from "node:test";
import { buildPreviewDocument, PREVIEW_CSP, sanitizePreviewHtml } from "../../lib/security/html-preview.ts";

test("removes scripts, event handlers, forms, frames and dangerous URLs", () => {
  const dirty = `<script>parent.hacked=1</script><img src="javascript:alert(1)" onerror="alert(1)"><a href="javascript:alert(2)">go</a><form action="https://evil.test"><input></form><iframe srcdoc="<script>alert(3)</script>"></iframe><div style="background:url(https://evil.test/x)">safe</div>`;
  const safe = sanitizePreviewHtml(dirty);
  assert.doesNotMatch(safe, /script|onerror|javascript:|<form|<input|<iframe|https:\/\/evil|url\(/i);
  assert.match(safe, /safe/);
});

test("builds a strict CSP sandbox document", () => {
  const document = buildPreviewDocument("<strong>hello</strong>");
  for (const directive of ["default-src 'none'", "script-src 'none'", "connect-src 'none'", "form-action 'none'", "base-uri 'none'", "sandbox"]) assert.match(PREVIEW_CSP, new RegExp(directive.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")));
  assert.match(document, /Content-Security-Policy/); assert.match(document, /<strong>hello<\/strong>/);
});
