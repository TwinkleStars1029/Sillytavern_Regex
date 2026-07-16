import type { Metadata } from "next";
import Link from "@/components/common/BaseLink";
import { absoluteSiteUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "關於本站",
  description: "Regex Tavern 互動教室的定位、使用聲明與隱私說明。",
  alternates: { canonical: absoluteSiteUrl("/about") },
  openGraph: {
    title: "關於本站",
    description: "Regex Tavern 互動教室的定位、使用聲明與隱私說明。",
    url: absoluteSiteUrl("/about"),
  },
};

export default function AboutPage() {
  return (
    <main className="standard-page prose-page">
      <header className="page-hero">
        <p className="eyebrow">About · v1.0.0</p>
        <h1>關於本站</h1>
        <p>把難讀的 Regex 符號，整理成能一步步操作與驗證的繁體中文教材。</p>
      </header>
      <section>
        <h2>網站定位</h2>
        <p>
          本站聚焦 SillyTavern 常見的 Find／Replace
          使用情境，內容從基礎搜尋一路延伸到正文卡、變數更新與互動選項。
        </p>
      </section>
      <section id="sillytavern">
        <h2>非官方聲明</h2>
        <p>
          這是獨立製作的非官方教學網站，與 SillyTavern
          專案、維護者及相關服務沒有隸屬、合作或背書關係。
        </p>
      </section>
      <section>
        <h2>進度與隱私</h2>
        <p>
          完成進度、題目狀態、主題與字級只會寫入瀏覽器
          localStorage。Playground
          內容不會保存到進度，也不會上傳；案例載入使用讀取後即移除的 sessionStorage。
        </p>
      </section>
      <section>
        <h2>回報問題</h2>
        <p>
          一般內容或程式問題請使用 repository 的 issue
          管道；安全問題請依 repository 中的 <code>SECURITY.md</code>
          私密回報，切勿附上真實聊天或 API key。
        </p>
      </section>
      <Link className="button primary" href="/learn">
        前往課程總覽
      </Link>
    </main>
  );
}
