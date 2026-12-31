import type { MetadataRoute } from "next";
import { projects, siteConfig } from "@/data/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const projectUrls: MetadataRoute.Sitemap = projects.map((project) => ({
    url: `${siteConfig.siteUrl}/work/${project.slug}`,
    lastModified: new Date("2026-12-31"),
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  return [
    {
      url: siteConfig.siteUrl,
      lastModified: new Date("2026-12-31"),
      changeFrequency: "monthly",
      priority: 1,
    },
    ...projectUrls,
  ];
}
