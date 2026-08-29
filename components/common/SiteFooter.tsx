import Link from "@/components/common/BaseLink";
import { footerNavigationGroups } from "@/lib/navigation";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div><strong>Regex Tavern 互動教室</strong><p>獨立製作的非官方學習資源；提及第三方產品名稱僅為說明相容性與教學情境，不代表隸屬或背書。</p></div>
      <div className="site-footer-navigation">
        {footerNavigationGroups.map((group) => (
          <nav key={group.id} aria-labelledby={`footer-${group.id}`}>
            <strong id={`footer-${group.id}`}>{group.label}</strong>
            {group.items.map((item) => <Link key={item.href} href={item.href}>{item.label}</Link>)}
          </nav>
        ))}
      </div>
    </footer>
  );
}
