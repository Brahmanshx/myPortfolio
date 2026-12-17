import type { MetadataRoute } from "next";
import { portfolio } from "@/config/portfolio";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://your-domain.vercel.app";
  return [
    { url: base, lastModified: new Date(), changeFrequency: "monthly", priority: 1 },
    ...portfolio.projects.map((project) => ({ url: `${base}/projects/${project.slug}`, lastModified: new Date(), changeFrequency: "monthly" as const, priority: 0.8 })),
  ];
}
