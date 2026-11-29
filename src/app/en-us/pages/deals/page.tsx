import React from "react";
import { ROUTES } from "@/constants/routes";
import { buildMetadata } from "@/services/seo";
import { BLACK_FRIDAY_HERO, getAllUniqueProducts } from "@/data/store-data";
import { HeroBlueprint } from "@/components/store/HeroBlueprint";
import { ConsoleSelectionSection } from "@/components/store/ConsoleSelectionSection";
import { BrowseGamesClient } from "@/components/store/BrowseGamesClient";

export const metadata = buildMetadata({
  path: ROUTES.DEALS,
  title: "Aksiya & Bepul Dostavka",
  description: "Barcha PS5 larda GTA 6 mavjud va Toshkent bo‘ylab yetkazib berish bepul.",
});

export default function DealsPage() {
  return (
    <main id="main" className="ps-main">
      <div className="ps-main__inner">
        <HeroBlueprint data={BLACK_FRIDAY_HERO} priority />
        <ConsoleSelectionSection />
        <BrowseGamesClient
          products={getAllUniqueProducts()}
          initialCategory="vip"
          heading="VIP TOP O‘YINLAR"
          embedded
        />
      </div>
    </main>
  );
}
