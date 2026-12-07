export const dynamic = "force-static";

import type { MetadataRoute } from "next";
import { SITE_URL } from "@/data/recipes";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      // AI training crawlers: do not train on this content. These tokens
      // are separate from the search crawlers below, so blocking them does
      // not affect ChatGPT Search, Perplexity, Claude search, Apple or
      // Google AI Overviews eligibility.
      {
        userAgent: ["GPTBot", "ClaudeBot", "Google-Extended"],
        disallow: "/",
      },
      // AI search crawlers: explicitly allowed so the site stays eligible
      // to be cited in AI search answers.
      {
        userAgent: [
          "OAI-SearchBot",
          "PerplexityBot",
          "Claude-SearchBot",
          "Applebot",
          "Googlebot",
        ],
        allow: "/",
      },
      { userAgent: "*", allow: "/" },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
