import type { Metadata } from "next";
import { SiteFooter } from "@/components/common/SiteFooter";
import { SiteHeader } from "@/components/common/SiteHeader";
import { absoluteSiteUrl, SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "@/lib/site";
import { BASE_PATH } from "@/lib/paths";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: SITE_NAME, template: `%s｜${SITE_NAME}` },
  description: SITE_DESCRIPTION,
  alternates: { canonical: SITE_URL },
  openGraph: { type: "website", locale: "zh_TW", siteName: SITE_NAME, title: SITE_NAME, description: SITE_DESCRIPTION, url: SITE_URL, images: [{ url: absoluteSiteUrl("/og.png"), width: 1200, height: 630, alt: SITE_NAME }] },
  twitter: { card: "summary_large_image", title: SITE_NAME, description: SITE_DESCRIPTION, images: [absoluteSiteUrl("/og.png")] },
  icons: { icon: `${BASE_PATH}/favicon.svg`, shortcut: `${BASE_PATH}/favicon.svg` },
  manifest: `${BASE_PATH}/site.webmanifest`,
};

const preferenceScript = `(function(){try{var s=JSON.parse(localStorage.getItem('sillytavern-regex-learning')||'{}');var t=['light','dark','system'].includes(s.theme)?s.theme:'system';var f=['small','medium','large'].includes(s.fontScale)?s.fontScale:'medium';document.documentElement.dataset.theme=t;document.documentElement.dataset.fontScale=f;document.documentElement.style.colorScheme=t==='system'?'light dark':t}catch(e){document.documentElement.dataset.theme='system';document.documentElement.dataset.fontScale='medium'}})()`;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="zh-Hant" suppressHydrationWarning><head><script dangerouslySetInnerHTML={{ __html: preferenceScript }} /></head><body><a className="skip-link" href="#main-content">跳至主要內容</a><SiteHeader /><div id="main-content" tabIndex={-1}>{children}</div><SiteFooter /></body></html>;
}
