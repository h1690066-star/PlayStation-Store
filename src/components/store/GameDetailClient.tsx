"use client";

import React from "react";
import Link from "next/link";
import type { PlatformTag, StoreProduct } from "@/types/store";
import { CONSOLE_BUNDLES } from "@/data/store-data";
import { useStore } from "@/components/layout/StoreContext";
import { ROUTES } from "@/constants/routes";
import { CheckIcon, HeartIcon, PlusIcon } from "@/components/icons/PlayDayIcons";

const PLATFORM_NAMES: Record<PlatformTag, string> = {
  PS5: "PlayStation 5",
  PS4: "PlayStation 4",
  PS3: "PlayStation 3",
};

export function GameDetailClient({
  product,
  related,
}: {
  product: StoreProduct;
  related: StoreProduct[];
}) {
  const {
    activeConsole,
    consoleRental,
    selectedGames,
    favoriteSlugs,
    compatibilityAlert,
    addGameToSelection,
    toggleFavorite,
    dismissAlert,
  } = useStore();

  const isSelected = selectedGames.some((g) => g.id === product.id);
  const isLiked = favoriteSlugs.includes(product.slug);
  const isIncompatible =
    activeConsole !== null && !product.platforms.includes(activeConsole);
  const bundleList = CONSOLE_BUNDLES.filter((b) => product.bundleIds?.includes(b.id));

  return (
    <main id="main" className="ps-main min-h-[75vh]">
      <section className="relative bg-[#121314] text-white overflow-hidden">
        <div
          className="absolute inset-0 opacity-25 bg-cover bg-center blur-2xl scale-110"
          style={{ backgroundImage: `url(${product.image})` }}
        />
        <div className="relative max-w-[1280px] mx-auto px-5 md:px-20 py-12 md:py-16 flex flex-col md:flex-row gap-8 md:gap-12 items-start">
          <div className="w-full max-w-[320px] aspect-square rounded-[8px] overflow-hidden shadow-2xl shrink-0">
            <img
              src={product.image}
              alt={product.title}
              className="w-full h-full object-cover"
            />
          </div>

          <div className="flex-1 space-y-4">
            <nav aria-label="Breadcrumb" className="text-xs text-[#b6bac2] flex gap-2">
              <Link href="/en-us/pages/latest" className="hover:text-white">
                PlayDay
              </Link>
              <span>/</span>
              <Link href="/en-us/pages/browse" className="hover:text-white">
                Games
              </Link>
              <span>/</span>
              <span>{product.genre ?? "O‘yinlar"}</span>
            </nav>

            <h1 className="text-3xl md:text-4xl font-light tracking-tight text-white">
              {product.title}
            </h1>

            <p className="text-sm text-[#d2d4d9]">
              {product.publisher ?? "PlayStation"} {product.releaseYear ? `• ${product.releaseYear}` : ""}
            </p>

            {/* PlayStation Model Compatibility Badges */}
            <div className="flex flex-wrap gap-2">
              {product.platforms.map((pf) => (
                <span key={pf} className="ps-platform-tag text-xs px-2.5 py-1">
                  {PLATFORM_NAMES[pf]}
                </span>
              ))}
              {product.hasGta6Badge && (
                <span className="bg-amber-400 text-black text-xs font-bold px-2.5 py-1 rounded">
                  Barcha PS5 konsollarida mavjud
                </span>
              )}
            </div>

            {bundleList.length > 0 && (
              <div className="pt-1">
                <p className="text-xs text-[#9ca3af] mb-1.5">
                  Ushbu o‘yin mavjud oflayn to‘plamlar:
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {bundleList.map((b) => (
                    <Link
                      key={b.id}
                      href={`/en-us/pages/collections?console=${b.consoleId}`}
                      className="text-xs px-2.5 py-1 rounded bg-white/10 hover:bg-white/20 text-white"
                    >
                      {b.title}
                    </Link>
                  ))}
                </div>
              </div>
            )}

            <p className="text-sm md:text-base text-[#e5e7eb] max-w-2xl leading-relaxed pt-2">
              {product.description}
            </p>

            {compatibilityAlert?.gameId === product.id && (
              <div
                role="alert"
                className="bg-red-500/20 border border-red-400 text-red-100 rounded-lg px-4 py-3 text-sm font-medium flex items-center justify-between gap-3"
              >
                <span>{compatibilityAlert.message}</span>
                <button type="button" onClick={dismissAlert} className="text-xs underline cursor-pointer">
                  Yopish
                </button>
              </div>
            )}

            <div className="pt-4 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => addGameToSelection(product)}
                className={`inline-flex items-center gap-2 px-7 h-11 rounded-full text-sm font-bold text-white transition-all cursor-pointer ${
                  isIncompatible
                    ? "bg-red-600 hover:bg-red-700"
                    : isSelected
                      ? "bg-[#15803d] hover:bg-[#166534]"
                      : "bg-[#0070cc] hover:bg-[#005bb5]"
                }`}
              >
                {isSelected ? (
                  <>
                    <CheckIcon className="w-4 h-4" />
                    <span>Tanlandi (Yozib berishga qo‘shildi)</span>
                  </>
                ) : isIncompatible ? (
                  <span>{consoleRental?.consoleName} ga mos emas</span>
                ) : (
                  <>
                    <PlusIcon className="w-4 h-4" />
                    <span>O‘yinga qo‘shish</span>
                  </>
                )}
              </button>
              <button
                type="button"
                onClick={() => toggleFavorite(product.slug)}
                className={`inline-flex items-center gap-2 px-5 h-11 rounded-full border text-sm font-semibold transition-all cursor-pointer ${
                  isLiked
                    ? "bg-[#dc2626] border-[#dc2626] text-white"
                    : "border-white/30 text-white hover:bg-white/10"
                }`}
              >
                <HeartIcon className="w-4 h-4" filled={isLiked} />
                <span>{isLiked ? "Saqlangan" : "Yoqtirish"}</span>
              </button>
              <Link
                href={ROUTES.CATALOG}
                className="inline-flex items-center justify-center px-6 h-11 rounded-full border border-white/30 text-sm font-medium text-white hover:bg-white/10 transition-colors"
              >
                Katalog (Barcha o‘yinlar)
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-[1280px] mx-auto px-5 md:px-20 py-14">
        <h2 className="text-[24px] font-bold text-[var(--pd-text)] mb-6">
          Boshqa mashhur o‘yinlar
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-4">
          {related.map((item) => (
            <Link key={item.id} href={item.href} className="group block">
              <div className="aspect-square rounded-[12px] overflow-hidden bg-[var(--pd-surface-muted)] border border-[var(--pd-border)] group-hover:brightness-95 transition">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover"
                />
              </div>
              <p className="mt-2 text-sm font-semibold text-[var(--pd-text)] line-clamp-2">{item.title}</p>
              <p className="text-xs font-medium text-[#0070cc]">{item.platforms.join(" • ")}</p>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
