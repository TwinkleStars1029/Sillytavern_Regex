import Link from "next/link";

export function SiteFooter() {
  return <footer className="site-footer"><div><strong>酒館 Regex 互動教室</strong><p>獨立製作的非官方學習資源，與 SillyTavern 專案無隸屬或背書關係。</p></div><nav aria-label="頁尾導覽"><Link href="/learn">課程</Link><Link href="/about">使用聲明</Link></nav></footer>;
}
