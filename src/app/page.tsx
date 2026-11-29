import React from "react";
import { SITE_DESCRIPTION, SITE_TITLE_DEFAULT } from "@/constants/seo";
import { ROUTES } from "@/constants/routes";
import { buildMetadata } from "@/services/seo";
import {
  collectionPageJsonLd,
  organizationJsonLd,
  websiteJsonLd,
} from "@/services/seo/structured-data";
import { LatestStorePage } from "@/components/store/LatestStorePage";

export const metadata = buildMetadata({
  path: ROUTES.HOME,
  title: SITE_TITLE_DEFAULT,
  description: SITE_DESCRIPTION,
});

export default function HomePage() {
  const orgLd = organizationJsonLd();
  const siteLd = websiteJsonLd();
  const collectionLd = collectionPageJsonLd(
    SITE_TITLE_DEFAULT,
    SITE_DESCRIPTION,
    ROUTES.LATEST,
  );

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(orgLd) }}
        suppressHydrationWarning
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(siteLd) }}
        suppressHydrationWarning
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionLd) }}
        suppressHydrationWarning
      />
      <LatestStorePage />
    </>
  );
}
