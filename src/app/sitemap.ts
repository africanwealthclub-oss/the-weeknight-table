export const dynamic = "force-static";

import type { MetadataRoute } from "next";
import { BOARDS, RECIPES, SITE_URL } from "@/data/recipes";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date("2026-12-07");
  return [
    { url: SITE_URL, lastModified: now, changeFrequency: "weekly", priority: 1 },
    { url: `${SITE_URL}/recipes`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: `${SITE_URL}/about`, lastModified: now, changeFrequency: "monthly", priority: 0.5 },
    ...RECIPES.map((r) => ({
      url: `${SITE_URL}/recipes/${r.slug}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    ...BOARDS.map((b) => ({
      url: `${SITE_URL}/boards/${b.slug}`,
      lastModified: now,
      changeFrequency: "weekly" as const,
      priority: 0.6,
    })),
  ];
}
