import type { MetadataRoute } from "next";
import { SEO_CONFIG } from "@/lib/seo";

/**
 * Generates dynamic XML sitemap for all public routes.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = SEO_CONFIG.siteUrl.replace(/\/$/, "");
  const lastModified = new Date("2026-12-12");

  return [
    {
      url: `${baseUrl}/`,
      lastModified,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${baseUrl}/programs`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/memberships`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/join`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.8,
    },
  ];
}
