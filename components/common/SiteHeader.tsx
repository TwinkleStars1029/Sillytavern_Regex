import Link from "@/components/common/BaseLink";
import { headerNavigationItems, mobileNavigationGroups } from "@/lib/navigation";
import { MobileNavigation } from "./MobileNavigation";
import { ThemeControls } from "./ThemeControls";

export function SiteHeader() {
  return (
    <header className="site-header">
      <div className="site-header-inner">
        <Link className="brand" href="/" aria-label="Regex Tavern 教學首頁"><span aria-hidden="true">/.*?/</span> Regex Tavern</Link>
        <nav className="desktop-nav" aria-label="主要導覽">
          {headerNavigationItems.map((item) => <Link key={item.href} href={item.href}>{item.label}</Link>)}
        </nav>
        <div className="desktop-preferences"><ThemeControls /></div>
        <MobileNavigation groups={mobileNavigationGroups} />
      </div>
    </header>
  );
}
