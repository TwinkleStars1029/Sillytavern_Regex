import type { Metadata } from "next";
import { absoluteSiteUrl } from "@/lib/site";

export function pageMetadata(title: string, description: string, path: string): Metadata {
  return {
    title,
    description,
    alternates: { canonical: absoluteSiteUrl(path) },
    openGraph: {
      title,
      description,
      url: absoluteSiteUrl(path),
      images: [{ url: absoluteSiteUrl("/og.png"), width: 1200, height: 630, alt: title }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [absoluteSiteUrl("/og.png")],
    },
  };
}
