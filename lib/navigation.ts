export type NavigationItem = {
  href: string;
  label: string;
  description: string;
};

export type NavigationGroup = {
  id: string;
  label: string;
  eyebrow: string;
  items: readonly NavigationItem[];
};

export const navigationItems = {
  learn: { href: "/learn", label: "課程", description: "從前言與學習路線開始" },
  practice: { href: "/practice", label: "練習", description: "依課程、難度與狀態篩選題目" },
  aiAssist: { href: "/ai-assist", label: "AI 協助", description: "複製 Prompt，請自己的 AI 協助解說與除錯" },
  progress: { href: "/progress", label: "學習進度", description: "查看課程與練習完成狀態" },
  cheatsheets: { href: "/cheatsheets", label: "速查", description: "尋找常用 Regex 規則與模板" },
  examples: { href: "/examples", label: "案例", description: "依情境查找完整規則" },
  glossary: { href: "/glossary", label: "字典", description: "查詢 Regex 與 SillyTavern 術語" },
  playground: { href: "/playground", label: "Playground", description: "自由測試 Find、Flags 與 Replace" },
  resources: { href: "/resources", label: "推薦網站", description: "延伸的 Regex 工具、學習與 SillyTavern 資源" },
  sillytavern: { href: "/sillytavern", label: "酒館設定", description: "選擇 Regex Extension 或世界書操作指南" },
  siteMap: { href: "/site-map", label: "本站導覽", description: "瀏覽完整內容地圖" },
  about: { href: "/about", label: "關於本站", description: "了解網站定位、製作方式、隱私與聲明" },
  changelog: { href: "/changelog", label: "版本更新", description: "查看教材、工具與指南的歷次更新" },
} as const satisfies Record<string, NavigationItem>;

export const headerNavigationItems = [
  navigationItems.learn,
  navigationItems.practice,
  navigationItems.cheatsheets,
  navigationItems.examples,
  navigationItems.glossary,
  navigationItems.sillytavern,
  navigationItems.playground,
  navigationItems.siteMap,
] as const;

export const mobileNavigationGroups = [
  {
    id: "learning",
    label: "開始學習",
    eyebrow: "Learn",
    items: [navigationItems.learn, navigationItems.practice, navigationItems.aiAssist, navigationItems.progress],
  },
  {
    id: "tools",
    label: "查詢與工具",
    eyebrow: "Tools",
    items: [navigationItems.cheatsheets, navigationItems.examples, navigationItems.glossary, navigationItems.playground, navigationItems.resources],
  },
  {
    id: "sillytavern",
    label: "酒館設定",
    eyebrow: "SillyTavern",
    items: [navigationItems.sillytavern],
  },
  {
    id: "site",
    label: "本站資訊",
    eyebrow: "About",
    items: [navigationItems.siteMap, navigationItems.about, navigationItems.changelog],
  },
] as const satisfies readonly NavigationGroup[];

export const footerNavigationGroups = [
  {
    id: "support",
    label: "學習支援",
    items: [navigationItems.aiAssist, navigationItems.progress, navigationItems.resources],
  },
  {
    id: "site",
    label: "本站資訊",
    items: [navigationItems.about, navigationItems.changelog],
  },
] as const;
