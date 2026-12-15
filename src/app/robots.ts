import type { MetadataRoute } from "next";
import { SEO_CONFIG } from "@/lib/seo";

/**
 * Generates robots.txt rules pointing crawlers to the XML sitemap.
 */
export default function robots(): MetadataRoute.Robots {
  const baseUrl = SEO_CONFIG.siteUrl.replace(/\/$/, "");

  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: "/api/",
    },
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
