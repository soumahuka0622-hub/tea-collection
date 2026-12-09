import type { MetadataRoute } from "next";
import { ALL_TEAS } from "@/data/teas";
import { TEA_QUALIFICATIONS } from "@/data/qualifications";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://tea-collection.example.com";
  const now = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    "",
    "/encyclopedia",
    "/origin",
    "/guide",
    "/qualification",
    "/favorites",
    "/about",
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: now,
    changeFrequency: "weekly",
    priority: route === "" ? 1 : 0.8,
  }));

  const teaRoutes: MetadataRoute.Sitemap = ALL_TEAS.map((tea) => ({
    url: `${baseUrl}/encyclopedia/${tea.id}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.6,
  }));

  const qualificationRoutes: MetadataRoute.Sitemap = TEA_QUALIFICATIONS.map((qual) => ({
    url: `${baseUrl}/qualification/${qual.id}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  return [...staticRoutes, ...teaRoutes, ...qualificationRoutes];
}
