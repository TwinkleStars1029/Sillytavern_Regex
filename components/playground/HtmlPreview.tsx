import { buildPreviewDocument } from "@/lib/security/html-preview";

export function HtmlPreview({ html }: { html: string }) {
  return <div className="html-preview"><p>預覽已清理，並在無 script、表單、同源權限與導覽權限的 sandbox iframe 中顯示。</p><iframe title="安全 HTML 渲染預覽" sandbox="" referrerPolicy="no-referrer" srcDoc={buildPreviewDocument(html)} /></div>;
}
