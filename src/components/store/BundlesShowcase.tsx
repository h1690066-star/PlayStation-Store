"use client";

import React, { useState } from "react";
import Link from "next/link";
import { CONSOLE_BUNDLES, CONSOLE_RENTAL_OPTIONS } from "@/data/store-data";
import { ROUTES } from "@/constants/routes";
import { useStore } from "@/components/layout/StoreContext";
import { ShieldCheckIcon } from "@/components/icons/PlayDayIcons";
import type { ConsoleBundle, ConsoleId } from "@/types/store";

export function BundlesShowcase() {
  const [selectedConsole, setSelectedConsole] = useState<ConsoleId>("PS5");
  const { selectConsoleRental } = useStore();

  const bundles = CONSOLE_BUNDLES.filter((b) => b.consoleId === selectedConsole);

  const handleChooseBundle = (bundle: ConsoleBundle) => {
    const consoleOpt = CONSOLE_RENTAL_OPTIONS.find((c) => c.id === bundle.consoleId);
    if (!consoleOpt) return;
    const defaultTier = consoleOpt.durations[0];
    selectConsoleRental(
      {
        consoleId: consoleOpt.id,
        consoleName: consoleOpt.name,
        image: consoleOpt.image,
        durationId: defaultTier.id,
        durationLabel: defaultTier.label,
        basePrice: defaultTier.price,
        bundleId: bundle.id,
        bundleTitle: bundle.title,
        extraGamepads: 0,
        extraGamepadPrice: consoleOpt.extraGamepadPrice,
        totalPrice: defaultTier.price,
      },
      true,
    );
  };

  return (
    <section
      id="bundles-section"
      className="pd-bundles-section"
      aria-labelledby="bundles-heading"
    >
      <div className="pd-container">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
          <div>
            <span className="pd-eyebrow">OFLAYN TO‘PLAMLAR • #1 — #7</span>
            <h2 id="bundles-heading" className="pd-section-title mt-2">
              Tayyor o‘yin to‘plamlari bo‘yicha tanlang
            </h2>
            <p className="pd-section-sub">
              Har bir raqamli to‘plamda (#1, #2, ... #7) o‘yinlar tayyor yozilgan. Yetkazib berish bepul!
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {(["PS5", "PS4", "PS3"] as const).map((cid) => (
              <button
                key={cid}
                type="button"
                onClick={() => setSelectedConsole(cid)}
                className={`ps-filter-chip ${
                  selectedConsole === cid ? "ps-filter-chip--active" : ""
                }`}
              >
                {cid === "PS5" ? "PS5 (#1–#7 • GTA 6)" : cid === "PS4" ? "PS4 (#1–#3)" : "PS3 (#1–#2)"}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 items-stretch">
          {bundles.map((bundle) => (
            <div key={bundle.id} className="pd-bundle-card">
              <div className="flex items-center justify-between gap-2 mb-2">
                <h3 className="text-lg font-extrabold">{bundle.title}</h3>
                {bundle.consoleId === "PS5" && (
                  <span className="pd-console-badge pd-console-badge--dark">
                    <ShieldCheckIcon className="w-3.5 h-3.5 text-emerald-400" />
                    <span>GTA 6 bor</span>
                  </span>
                )}
              </div>
              <p className="text-xs opacity-75 mb-3 leading-relaxed">{bundle.summary}</p>

              <div className="flex flex-wrap gap-1.5 mb-4">
                {bundle.games.map((gameName) => (
                  <span
                    key={gameName}
                    className={`text-[11px] px-2 py-0.5 rounded-md border ${
                      gameName.includes("GTA 6")
                        ? "font-bold bg-[#0070cc]/12 border-[#0070cc]/30 text-[#0070cc]"
                        : "bg-black/[0.03] dark:bg-white/[0.05] border-black/5 dark:border-white/10"
                    }`}
                  >
                    {gameName}
                  </span>
                ))}
              </div>

              <div className="mt-auto pt-3 border-t border-black/10 dark:border-white/10 space-y-2">
                <p className="text-xs font-bold text-[#0070cc]">{bundle.pricingSummary}</p>
                <p className="text-[11px] opacity-70">{bundle.extraNote}</p>
                <button
                  type="button"
                  onClick={() => handleChooseBundle(bundle)}
                  className="pd-console-cta !h-10 text-xs"
                >
                  Ushbu #{bundle.number} to‘plamni tanlash
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-7 text-center">
          <Link
            href={ROUTES.COLLECTIONS}
            className="text-sm font-bold text-[#0070cc] hover:underline"
          >
            Barcha 12 ta to‘plamni alohida sahifada ko‘rish
          </Link>
        </div>
      </div>
    </section>
  );
}
