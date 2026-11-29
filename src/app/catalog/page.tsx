import React from "react";
import { ROUTES } from "@/constants/routes";
import { buildMetadata } from "@/services/seo";
import { getAllUniqueProducts } from "@/data/store-data";
import { BrowseGamesClient } from "@/components/store/BrowseGamesClient";

export const metadata = buildMetadata({
  path: ROUTES.CATALOG,
  title: "O‘yinlar Katalogi",
  description:
    "PlayDay PS3, PS4 va PS5 barcha o‘yinlari katalogi — GTA 6, FIFA 26, UFC 5, RDR2, MK1 va 75+ o‘yinlar.",
});

export default async function CatalogPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>;
}) {
  const sp = await searchParams;
  return (
    <BrowseGamesClient
      products={getAllUniqueProducts()}
      initialCategory={sp.category ?? "all"}
      heading="Barcha O‘yinlar Katalogi"
    />
  );
}
