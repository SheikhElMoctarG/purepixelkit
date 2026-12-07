import type { MetadataRoute } from "next";
import { ALL_PROGRAMMATIC_PAGES, EDITORIAL_GUIDES } from "@/lib/seo-catalog";
import { getSiteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = getSiteUrl();
  const now = new Date();

  const staticRoutes = [
    { path: "/", priority: 1.0, changeFrequency: "weekly" as const },
    { path: "/compress", priority: 0.95, changeFrequency: "weekly" as const },
    { path: "/convert", priority: 0.95, changeFrequency: "weekly" as const },
    { path: "/resize", priority: 0.95, changeFrequency: "weekly" as const },
    { path: "/heic-converter", priority: 0.95, changeFrequency: "weekly" as const },
    { path: "/pdf-tools", priority: 0.95, changeFrequency: "weekly" as const },
    { path: "/remove-background", priority: 0.95, changeFrequency: "weekly" as const },
    { path: "/redact-watermark", priority: 0.9, changeFrequency: "weekly" as const },
    { path: "/screenshot-beautifier", priority: 0.9, changeFrequency: "weekly" as const },
    { path: "/crop-split", priority: 0.9, changeFrequency: "weekly" as const },
    { path: "/svg-base64", priority: 0.9, changeFrequency: "weekly" as const },
    { path: "/metadata", priority: 0.9, changeFrequency: "weekly" as const },
    { path: "/favicon-generator", priority: 0.9, changeFrequency: "weekly" as const },
    { path: "/qr-code", priority: 0.85, changeFrequency: "weekly" as const },
    { path: "/color-tools", priority: 0.85, changeFrequency: "weekly" as const },
    { path: "/tools", priority: 0.9, changeFrequency: "weekly" as const },
    { path: "/guides", priority: 0.85, changeFrequency: "weekly" as const },
    { path: "/about", priority: 0.5, changeFrequency: "monthly" as const },
    { path: "/privacy", priority: 0.5, changeFrequency: "monthly" as const },
    { path: "/terms", priority: 0.4, changeFrequency: "monthly" as const },
    { path: "/contact", priority: 0.5, changeFrequency: "monthly" as const },
  ];

  const programmaticRoutes = ALL_PROGRAMMATIC_PAGES.map((page) => ({
    url: `${baseUrl}/${page.slug}`,
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: 0.85,
  }));

  const guideRoutes = EDITORIAL_GUIDES.map((guide) => ({
    url: `${baseUrl}/guides/${guide.slug}`,
    lastModified: new Date(guide.updatedAt),
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  return [
    ...staticRoutes.map((r) => ({
      url: `${baseUrl}${r.path}`,
      lastModified: now,
      changeFrequency: r.changeFrequency,
      priority: r.priority,
    })),
    ...programmaticRoutes,
    ...guideRoutes,
  ];
}
