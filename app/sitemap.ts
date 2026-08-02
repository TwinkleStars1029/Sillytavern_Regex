import type { MetadataRoute } from "next";
import { getLessons } from "@/lib/content/loader";
import { SITE_URL } from "@/lib/site";
import { exampleItems } from "@/content/examples/index";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ["", "/learn", "/learn/introduction", "/playground", "/practice", "/practice/challenges", "/practice/review", "/cheatsheets", "/examples", "/glossary", "/sillytavern", "/progress", "/site-map", "/about", ...getLessons().map((lesson) => `/learn/${lesson.slug}`), ...exampleItems.map((item)=>`/examples/${item.slug}`)];
  return routes.map((route) => ({ url: `${SITE_URL}${route}`, lastModified: new Date("2026-07-14"), changeFrequency: route.startsWith("/learn/") ? "monthly" : "weekly", priority: route === "" ? 1 : .8 }));
}
