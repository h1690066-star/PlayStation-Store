"use client";

import React, { useMemo, useState } from "react";
import { CONSOLE_BUNDLES, CONSOLE_RENTAL_OPTIONS } from "@/data/store-data";
import { formatUzs, useStore } from "@/components/layout/StoreContext";
import {
  CheckIcon,
  GamepadIcon,
  ShieldCheckIcon,
  TruckDeliveryIcon,
} from "@/components/icons/PlayDayIcons";
import type { ConsoleRentalOption } from "@/types/store";

function ConsoleCard({ option }: { option: ConsoleRentalOption }) {
  const { selectConsoleRental, consoleRental } = useStore();

  const bundles = useMemo(
    () => CONSOLE_BUNDLES.filter((b) => b.consoleId === option.id),
    [option.id],
  );

  const [selectedDurationId, setSelectedDurationId] = useState(option.durations[0].id);
  const [selectedBundleId, setSelectedBundleId] = useState(bundles[0]?.id ?? "");
  const [extraGamepads, setExtraGamepads] = useState(0);

  const duration =
    option.durations.find((d) => d.id === selectedDurationId) ?? option.durations[0];
  const bundle = bundles.find((b) => b.id === selectedBundleId) ?? bundles[0];

  const totalPrice = duration.price + extraGamepads * option.extraGamepadPrice;
  const isSelected = consoleRental?.consoleId === option.id;

  const handleSelectAndAddToCart = () => {
    selectConsoleRental(
      {
        consoleId: option.id,
        consoleName: option.name,
        image: option.image,
        durationId: duration.id,
        durationLabel: duration.label,
        basePrice: duration.price,
        bundleId: bundle?.id ?? "",
        bundleTitle: bundle?.title ?? option.name,
        extraGamepads,
        extraGamepadPrice: option.extraGamepadPrice,
        totalPrice,
      },
      true,
    );
  };

  return (
    <article
      className={`pd-console-card ${isSelected ? "pd-console-card--active" : ""}`}
      data-console={option.id}
    >
      {/* Equal-Aspect Media Frame */}
      <div className="pd-console-card__media">
        <img
          src={option.image}
          alt={option.name}
          className="pd-console-card__img"
          loading="eager"
        />
        <div className="pd-console-card__badges">
          <span className="pd-console-badge pd-console-badge--blue">
            <TruckDeliveryIcon className="w-3.5 h-3.5" />
            <span>Bepul dostavka</span>
          </span>
          {option.includesGta6 && (
            <span className="pd-console-badge pd-console-badge--dark">
              <ShieldCheckIcon className="w-3.5 h-3.5 text-emerald-400" />
              <span>GTA 6 bor</span>
            </span>
          )}
        </div>
      </div>

      {/* Equal-Height Flex Body */}
      <div className="pd-console-card__body">
        <div className="flex items-start justify-between gap-2 min-h-[54px]">
          <div>
            <h3 className="pd-console-card__title">{option.name}</h3>
            <p className="pd-console-card__tagline line-clamp-2">{option.tagline}</p>
          </div>
          {isSelected && (
            <span className="pd-console-selected-pill">
              <CheckIcon className="w-3 h-3" />
              <span>Tanlandi</span>
            </span>
          )}
        </div>

        {/* Fixed-Height 2x2 Duration Grid so PS3 / PS4 / PS5 align 1:1 */}
        <div className="mt-4">
          <span className="pd-field-label">Ijara muddati va narxi</span>
          <div className="grid grid-cols-2 gap-2 mt-1.5 min-h-[96px]">
            {option.durations.slice(0, 3).map((tier) => {
              const active = tier.id === duration.id;
              return (
                <button
                  key={tier.id}
                  type="button"
                  onClick={() => setSelectedDurationId(tier.id)}
                  className={`pd-tier-btn ${active ? "pd-tier-btn--active" : ""}`}
                >
                  <span className="text-[11px] font-medium opacity-85">{tier.label}</span>
                  <span className="text-[12px] font-bold">{tier.priceLabel}</span>
                </button>
              );
            })}
            {option.durations[3] ? (
              <button
                type="button"
                onClick={() => setSelectedDurationId(option.durations[3].id)}
                className={`pd-tier-btn ${
                  option.durations[3].id === duration.id ? "pd-tier-btn--active" : ""
                }`}
              >
                <span className="text-[11px] font-medium opacity-85">
                  {option.durations[3].label}
                </span>
                <span className="text-[12px] font-bold">{option.durations[3].priceLabel}</span>
              </button>
            ) : (
              <div className="pd-tier-info-box">
                <span className="text-[10px] font-semibold uppercase tracking-wide opacity-75">
                  Dostavka
                </span>
                <span className="text-[11px] font-bold text-[#0070cc]">Toshkent bepul</span>
              </div>
            )}
          </div>
        </div>

        {/* Fixed-Height Bundle Selector */}
        <div className="mt-3 min-h-[82px]">
          <div className="flex items-center justify-between">
            <span className="pd-field-label">O‘yin to‘plami (# bob)</span>
            <span className="text-[11px] font-semibold text-[#0070cc]">
              {bundle ? `${bundle.games.length} ta o‘yin` : ""}
            </span>
          </div>
          <div className="flex flex-wrap gap-1.5 mt-1.5">
            {bundles.map((b) => {
              const active = b.id === bundle?.id;
              return (
                <button
                  key={b.id}
                  type="button"
                  onClick={() => setSelectedBundleId(b.id)}
                  className={`pd-bundle-pill ${active ? "pd-bundle-pill--active" : ""}`}
                >
                  #{b.number}
                </button>
              );
            })}
          </div>
          <p className="pd-console-bundle-preview line-clamp-2">
            {bundle ? `${bundle.games.slice(0, 5).join(", ")} va boshqalar` : ""}
          </p>
        </div>

        {/* Extra Gamepad Counter */}
        <div className="mt-auto pt-3 border-t border-black/10 dark:border-white/10">
          <div className="flex items-center justify-between gap-2 pb-3">
            <div className="flex items-center gap-2">
              <span className="w-8 h-8 rounded-lg bg-[#0070cc]/10 text-[#0070cc] flex items-center justify-center shrink-0">
                <GamepadIcon className="w-4 h-4" />
              </span>
              <div>
                <span className="block text-xs font-semibold">Qo‘shimcha geympad</span>
                <span className="block text-[11px] opacity-70">
                  +{formatUzs(option.extraGamepadPrice)} / dona
                </span>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                aria-label="Kamaytirish"
                onClick={() => setExtraGamepads((n) => Math.max(0, n - 1))}
                className="pd-qty-btn"
              >
                -
              </button>
              <span className="w-5 text-center text-sm font-bold">{extraGamepads}</span>
              <button
                type="button"
                aria-label="Ko‘paytirish"
                onClick={() => setExtraGamepads((n) => Math.min(4, n + 1))}
                className="pd-qty-btn"
              >
                +
              </button>
            </div>
          </div>

          {/* Price + Add to Cart Button pinned equally across all 3 cards */}
          <div className="flex items-center justify-between pt-2.5 border-t border-black/10 dark:border-white/10">
            <div>
              <span className="block text-[11px] opacity-70">Jami narx:</span>
              <span className="text-lg font-extrabold text-[#0070cc] tabular-nums">
                {formatUzs(totalPrice)}
              </span>
            </div>
            <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-700 bg-emerald-500/10 px-2.5 py-1 rounded-full">
              <TruckDeliveryIcon className="w-3.5 h-3.5" />
              <span>0 so‘m</span>
            </span>
          </div>

          <button
            type="button"
            onClick={handleSelectAndAddToCart}
            className={`pd-console-cta mt-3 ${isSelected ? "pd-console-cta--selected" : ""}`}
          >
            {isSelected ? (
              <>
                <CheckIcon className="w-4 h-4" />
                <span>Add to Cart (Yangilash)</span>
              </>
            ) : (
              <span>Add to Cart • Tanlash</span>
            )}
          </button>
        </div>
      </div>
    </article>
  );
}

export function ConsoleSelectionSection() {
  return (
    <section
      id="consoles"
      className="pd-consoles-section animate-fade-up"
      aria-labelledby="consoles-heading"
    >
      <div className="pd-container">
        <div className="mb-6">
          <span className="pd-eyebrow">PLAYSTATION IJARASI • TOSHKENT</span>
          <h2 id="consoles-heading" className="pd-section-title mt-2">
            PlayStation modelingizni tanlang
          </h2>
          <p className="pd-section-sub">
            PlayStation 3, PlayStation 4 yoki PlayStation 5 dan birini tanlang — so‘ng pastdan mos o‘yinlarni qo‘shing.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 items-stretch">
          {CONSOLE_RENTAL_OPTIONS.map((opt) => (
            <ConsoleCard key={opt.id} option={opt} />
          ))}
        </div>
      </div>
    </section>
  );
}
