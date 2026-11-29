import React from "react";
import { ROUTES } from "@/constants/routes";
import { buildMetadata } from "@/services/seo";
import { BundlesShowcase } from "@/components/store/BundlesShowcase";
import { ConsoleSelectionSection } from "@/components/store/ConsoleSelectionSection";

export const metadata = buildMetadata({
  path: ROUTES.COLLECTIONS,
  title: "To‘plamlar #1–#7",
  description: "PlayStation 3 (#1-#2), PlayStation 4 (#1-#3) va PlayStation 5 (#1-#7) oflayn to‘plamlar ro‘yxati.",
});

export default function CollectionsPage() {
  return (
    <main id="main" className="ps-main min-h-[75vh] pt-4">
      <BundlesShowcase />
      <ConsoleSelectionSection />
    </main>
  );
}
