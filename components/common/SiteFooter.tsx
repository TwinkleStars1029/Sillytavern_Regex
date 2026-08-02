import Link from "@/components/common/BaseLink";

export function SiteFooter() {
  return <footer className="site-footer"><div><strong>Regex Tavern 互動教室</strong><p>獨立製作的非官方學習資源；提及第三方產品名稱僅為說明相容性與教學情境，不代表隸屬或背書。</p></div><nav aria-label="頁尾導覽"><Link href="/learn">課程</Link><Link href="/site-map">本站導覽</Link><Link href="/about">使用聲明</Link></nav></footer>;
}
