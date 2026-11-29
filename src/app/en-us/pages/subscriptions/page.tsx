import React from "react";
import { ROUTES } from "@/constants/routes";
import { buildMetadata } from "@/services/seo";
import { PLAYDAY_CONTACT } from "@/data/store-data";
import { ConsoleSelectionSection } from "@/components/store/ConsoleSelectionSection";

export const metadata = buildMetadata({
  path: ROUTES.SUBSCRIPTIONS,
  title: "Ijara Shartlari va Aloqa",
  description: "PlayStation 3, 4 va 5 ijarasi shartlari, narxlar, qo‘shimcha geympad va aloqa raqamlari.",
});

export default function SubscriptionsPage() {
  return (
    <main id="main" className="ps-main min-h-[75vh]">
      <div className="ps-section-container py-10 space-y-6">
        <h1 className="text-3xl font-bold text-[var(--pd-text)]">
          PlayDay Ijara Shartlari va Aloqa
        </h1>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-5 rounded-xl border border-[var(--pd-border)] bg-[var(--pd-surface)]">
            <h2 className="font-bold text-[#0070cc] mb-2">Bepul Yetkazib Berish</h2>
            <p className="text-sm text-[var(--pd-text-muted)]">
              Toshkent shahri bo‘ylab barcha PlayStation 3, PlayStation 4 va PlayStation 5 pristavkalari mutlaqo bepul yetkazib beriladi.
            </p>
          </div>
          <div className="p-5 rounded-xl border border-[var(--pd-border)] bg-[var(--pd-surface)]">
            <h2 className="font-bold text-[#0070cc] mb-2">GTA 6 — Barcha PS5 larda</h2>
            <p className="text-sm text-[var(--pd-text-muted)]">
              Har bir PlayStation 5 to‘plamida (#1 dan #7 gacha) GTA 6 va eng sara blokbasterlar o‘rnatilgan.
            </p>
          </div>
          <div className="p-5 rounded-xl border border-[var(--pd-border)] bg-[var(--pd-surface)]">
            <h2 className="font-bold text-[#0070cc] mb-2">Aloqa Telefonlari</h2>
            <p className="text-sm text-[var(--pd-text-muted)] space-y-1">
              <a href={PLAYDAY_CONTACT.phones[0].href} className="block font-bold text-[#0070cc]">
                {PLAYDAY_CONTACT.phones[0].display}
              </a>
              <a href={PLAYDAY_CONTACT.phones[1].href} className="block font-bold text-[#0070cc]">
                {PLAYDAY_CONTACT.phones[1].display}
              </a>
            </p>
          </div>
        </div>
      </div>
      <ConsoleSelectionSection />
    </main>
  );
}
