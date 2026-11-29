import { AUTHOR_NAME, SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "@/constants/seo";
import type { JsonLd } from "@/types/seo";
import type { StoreProduct } from "@/types/store";
import { canonicalUrl, structuredData } from "./index";

export function organizationJsonLd(): JsonLd {
  return structuredData("Organization", {
    "@id": `${SITE_URL}/#organization`,
    name: AUTHOR_NAME,
    url: SITE_URL,
    sameAs: [
      "https://www.facebook.com/playstation",
      "https://twitter.com/PlayStation",
      "https://www.youtube.com/user/PlayStation",
      "https://www.instagram.com/PlayStation",
    ],
  });
}

export function websiteJsonLd(): JsonLd {
  return structuredData("WebSite", {
    "@id": `${SITE_URL}/#website`,
    url: SITE_URL,
    name: SITE_NAME,
    description: SITE_DESCRIPTION,
    publisher: { "@id": `${SITE_URL}/#organization` },
    potentialAction: {
      "@type": "SearchAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: `${SITE_URL}/en-us/pages/browse?q={search_term_string}`,
      },
      "query-input": "required name=search_term_string",
    },
  });
}

export function collectionPageJsonLd(
  title: string,
  description: string,
  path: string,
): JsonLd {
  const url = canonicalUrl(path);
  return structuredData("CollectionPage", {
    "@id": url,
    name: title,
    description,
    url,
    isPartOf: { "@id": `${SITE_URL}/#website` },
  });
}

export function videoGameJsonLd(product: StoreProduct): JsonLd {
  const url = canonicalUrl(`/en-us/game/${product.slug}`);
  return structuredData("VideoGame", {
    "@id": url,
    name: product.title,
    url,
    image: canonicalUrl(product.image),
    gamePlatform: product.platforms ?? ["PlayStation 5"],
    publisher: product.publisher ?? "Sony Interactive Entertainment",
    offers: {
      "@type": "Offer",
      price: product.priceNumeric,
      priceCurrency: "UZS",
      availability: "https://schema.org/InStock",
    },
  });
}

export function breadcrumbListJsonLd(
  items: Array<{ name: string; url: string }>,
): JsonLd {
  return structuredData("BreadcrumbList", {
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: item.url,
    })),
  });
}
