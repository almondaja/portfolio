import type { MetadataRoute } from "next";
import { experiments, projects, siteUrl } from "@/data/portfolio";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: siteUrl, changeFrequency: "monthly", priority: 1 },
    { url: `${siteUrl}/produk`, changeFrequency: "monthly", priority: 0.7 },
    ...projects.map((p) => ({
      url: `${siteUrl}/projects/${p.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    ...experiments
      .filter((experiment) => (experiment.notes?.length ?? 0) > 0)
      .map((e) => ({
        url: `${siteUrl}/experiments/${e.slug}`,
        changeFrequency: "monthly" as const,
        priority: 0.6,
      })),
  ];
}
