import type { Metadata } from "next";
import { OG_IMAGE_PATH, SITE_URL } from "@/constants/seo";
import { ROUTES } from "@/constants/routes";
import type { JsonLd, RobotsConfig, RouteDescriptor, SchemaType, SitemapEntry } from "@/types/seo";

export function canonicalUrl(path: string): string {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  if (normalized === "/") return SITE_URL;
  const withoutTrailing = normalized.endsWith("/")
    ? normalized.slice(0, -1)
    : normalized;
  return `${SITE_URL}${withoutTrailing}`;
}

export function buildMetadata(route: RouteDescriptor): Metadata {
  const canonical = canonicalUrl(route.path);
  const ogImageUrl = canonicalUrl(route.ogImage ?? OG_IMAGE_PATH);

  return {
    title: route.title,
    description: route.description,
    alternates: { canonical },
    openGraph: {
      title: route.title,
      description: route.description,
      url: canonical,
      images: [ogImageUrl],
    },
    twitter: {
      title: route.title,
      description: route.description,
      images: [ogImageUrl],
    },
  };
}

export function sitemapEntries(productSlugs: string[]): SitemapEntry[] {
  const today = new Date().toISOString().split("T")[0];
  const staticRoutes = [
    { path: ROUTES.HOME, changeFrequency: "daily" as const, priority: 1.0 },
    { path: ROUTES.LATEST, changeFrequency: "daily" as const, priority: 1.0 },
    { path: ROUTES.CATALOG, changeFrequency: "daily" as const, priority: 0.95 },
    { path: ROUTES.COLLECTIONS, changeFrequency: "weekly" as const, priority: 0.9 },
    { path: ROUTES.DEALS, changeFrequency: "daily" as const, priority: 0.9 },
    { path: ROUTES.SUBSCRIPTIONS, changeFrequency: "weekly" as const, priority: 0.8 },
    { path: ROUTES.BROWSE, changeFrequency: "daily" as const, priority: 0.9 },
    { path: ROUTES.LIKES, changeFrequency: "weekly" as const, priority: 0.5 },
    { path: ROUTES.CART, changeFrequency: "weekly" as const, priority: 0.5 },
    { path: ROUTES.LOGIN, changeFrequency: "monthly" as const, priority: 0.4 },
    { path: ROUTES.REGISTER, changeFrequency: "monthly" as const, priority: 0.4 },
    { path: ROUTES.PROFILE, changeFrequency: "monthly" as const, priority: 0.4 },
  ];

  const entries: SitemapEntry[] = staticRoutes.map((r) => ({
    url: canonicalUrl(r.path),
    lastModified: today,
    changeFrequency: r.changeFrequency,
    priority: r.priority,
  }));

  for (const slug of productSlugs) {
    entries.push({
      url: canonicalUrl(`/en-us/game/${slug}`),
      lastModified: today,
      changeFrequency: "weekly",
      priority: 0.7,
    });
  }

  return entries;
}

export function robots(): RobotsConfig {
  return {
    rules: [
      { userAgent: "*", allow: ["/"], disallow: ["/api/", "/_next/"] },
      { userAgent: "Googlebot", allow: ["/"] },
    ],
    sitemap: canonicalUrl("/sitemap.xml"),
    host: SITE_URL,
  };
}

export function structuredData(
  type: SchemaType,
  data: Record<string, unknown>,
): JsonLd {
  return { "@context": "https://schema.org", "@type": type, ...data };
}
