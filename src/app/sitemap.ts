import type { MetadataRoute } from "next";
import { sitemapEntries } from "@/services/seo";
import { getAllUniqueProducts } from "@/data/store-data";

export default function sitemap(): MetadataRoute.Sitemap {
  const slugs = getAllUniqueProducts().map((p) => p.slug);
  return sitemapEntries(slugs).map((e) => ({
    url: e.url,
    lastModified: e.lastModified ? new Date(e.lastModified) : new Date(),
    changeFrequency: e.changeFrequency,
    priority: e.priority,
  }));
}
