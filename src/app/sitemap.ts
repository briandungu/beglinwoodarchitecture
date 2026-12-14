import type { MetadataRoute } from "next";
import { projects } from "@/lib/projects";
import { getAllNews } from "@/lib/news";

const base = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/projects", "/about", "/news", "/contact"].map((p) => ({
    url: `${base}${p}`,
    changeFrequency: "monthly" as const,
    priority: p === "" ? 1 : 0.8,
  }));
  return [
    ...pages,
    ...projects.map((p) => ({ url: `${base}/projects/${p.slug}`, priority: 0.6 })),
    ...getAllNews().map((n) => ({ url: `${base}/news/${n.slug}`, lastModified: n.date, priority: 0.5 })),
  ];
}
