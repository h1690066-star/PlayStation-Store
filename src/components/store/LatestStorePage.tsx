import React from "react";
import { BLACK_FRIDAY_HERO } from "@/data/store-data";
import { HeroBlueprint } from "./HeroBlueprint";
import { ConsoleSelectionSection } from "./ConsoleSelectionSection";
import { GamesCatalogSection } from "./GamesCatalogSection";
import { BundlesShowcase } from "./BundlesShowcase";

export function LatestStorePage() {
  return (
    <main id="main" className="ps-main">
      <div className="ps-main__inner">
        {/* 1. Hero Banner: GTA 6 — Endi PlayDay’da */}
        <HeroBlueprint data={BLACK_FRIDAY_HERO} priority />

        {/* 2. PlayStation Konsollarini Tanlash (PS3, PS4, PS5 + Add to Cart) */}
        <ConsoleSelectionSection />

        {/* 3. Yagona O‘yinlar Bo‘limi: ENG MASHHUR O‘YINLARIMIZ (VIP) + Moslik tekshiruvi */}
        <GamesCatalogSection />

        {/* 4. Tayyor Oflayn To‘plamlar (#1–#7) */}
        <BundlesShowcase />
      </div>
    </main>
  );
}
