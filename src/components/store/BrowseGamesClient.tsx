"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { CONSOLE_BUNDLES } from "@/data/store-data";
import { ROUTES } from "@/constants/routes";
import { ProductCard } from "@/components/store/ProductCard";
import { useStore } from "@/components/layout/StoreContext";
import { CrownVipIcon, SearchIcon } from "@/components/icons/PlayDayIcons";
import type { StoreProduct } from "@/types/store";

const CONSOLE_FILTERS = [
  { key: "all", label: "Barcha o‘yinlar" },
  { key: "vip", label: "VIP Top o‘yinlar" },
  { key: "ps5", label: "PlayStation 5" },
  { key: "ps4", label: "PlayStation 4" },
  { key: "ps3", label: "PlayStation 3" },
] as const;

const GENRE_FILTERS = [
  { key: "all", label: "Barcha janrlar" },
  { key: "sport", label: "Sport / Futbol" },
  { key: "action", label: "Action / Sarguzasht" },
  { key: "fighting", label: "Jangovar / Fayting" },
  { key: "racing", label: "Poyga" },
  { key: "shooter", label: "Shuter" },
  { key: "coop", label: "Co-Op / Oilaviy" },
] as const;

export function BrowseGamesClient({
  products,
  initialCategory = "all",
  heading = "O‘yinlar Katalogi",
  embedded = false,
}: {
  products: StoreProduct[];
  initialCategory?: string;
  heading?: string;
  embedded?: boolean;
}) {
  const { activeConsole, consoleRental, selectedGames, compatibilityAlert, dismissAlert } =
    useStore();

  const [consoleFilter, setConsoleFilter] = useState<string>(initialCategory);
  const [genreFilter, setGenreFilter] = useState<string>("all");
  const [bundleFilter, setBundleFilter] = useState<string>("all");
  const [query, setQuery] = useState("");
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const WrapperTag = embedded ? "section" : "main";

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return products.filter((p) => {
      if (consoleFilter === "vip" && !p.isVip) return false;
      if (consoleFilter === "ps5" && !p.platforms.includes("PS5")) return false;
      if (consoleFilter === "ps4" && !p.platforms.includes("PS4")) return false;
      if (consoleFilter === "ps3" && !p.platforms.includes("PS3")) return false;

      if (bundleFilter !== "all" && !p.bundleIds?.includes(bundleFilter)) return false;

      if (genreFilter !== "all") {
        const g = (p.genre ?? "").toLowerCase();
        if (genreFilter === "sport" && !g.includes("sport") && !g.includes("futbol") && !g.includes("boks"))
          return false;
        if (genreFilter === "action" && !g.includes("action") && !g.includes("sarguzasht") && !g.includes("rpg"))
          return false;
        if (genreFilter === "fighting" && !g.includes("jang") && !g.includes("mma") && !g.includes("fayt"))
          return false;
        if (genreFilter === "racing" && !g.includes("poyga")) return false;
        if (genreFilter === "shooter" && !g.includes("shuter")) return false;
        if (genreFilter === "coop" && !g.includes("co-op") && !g.includes("oilav")) return false;
      }

      if (q) {
        return (
          p.title.toLowerCase().includes(q) ||
          (p.genre && p.genre.toLowerCase().includes(q)) ||
          (p.publisher && p.publisher.toLowerCase().includes(q))
        );
      }
      return true;
    });
  }, [products, consoleFilter, genreFilter, bundleFilter, query]);

  const resetFilters = () => {
    setConsoleFilter("all");
    setGenreFilter("all");
    setBundleFilter("all");
    setQuery("");
  };

  return (
    <WrapperTag id={embedded ? "deals-games" : "main"} className="pd-page-shell min-h-[78vh]">
      <div className="pd-container py-6 md:py-8">
        {/* XonBozor-Inspired Catalog Hero Header */}
        <div className="pd-catalog-hero animate-fade-up">
          <div className="pd-catalog-hero__grid" aria-hidden="true" />
          <div className="pd-catalog-hero__glow" aria-hidden="true" />
          <div className="relative flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <nav aria-label="Breadcrumb" className="text-xs opacity-75 flex items-center gap-2 mb-3">
                <Link href={ROUTES.LATEST} className="hover:text-[#0070cc]">
                  Bosh sahifa
                </Link>
                <span>/</span>
                <span>Katalog</span>
              </nav>
              <span className="pd-eyebrow">O‘YINLAR KATALOGI</span>
              <h1 className="pd-section-title mt-2">{heading}</h1>
              <p className="pd-section-sub mt-1">
                Tanlagan o‘yiningizni yozib beramiz • Har bir o‘yin ostida qaysi PlayStation uchun mosligi ko‘rsatilgan
              </p>
            </div>

            <div className="pd-count-pill shrink-0">
              <span className="font-extrabold text-[#0070cc] tabular-nums">{filtered.length}</span>
              <span>ta o‘yin</span>
            </div>
          </div>
        </div>

        {/* 12-Col Layout: Sticky Filter Sidebar + Games Grid Only */}
        <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Sticky Sidebar */}
          <aside
            className={`lg:col-span-3 lg:sticky lg:top-28 ${
              mobileFiltersOpen ? "block" : "hidden lg:block"
            }`}
          >
            <div className="pd-surface-panel space-y-5">
              <div className="flex items-center justify-between pb-3 border-b border-black/10 dark:border-white/10">
                <h2 className="text-base font-bold">Filtrlar</h2>
                <button
                  type="button"
                  onClick={resetFilters}
                  className="text-xs font-semibold text-[#0070cc] hover:underline cursor-pointer"
                >
                  Tozalash
                </button>
              </div>

              {/* Console Compatibility Filter */}
              <div>
                <p className="pd-field-label mb-2">PlayStation modeli</p>
                <div className="flex flex-col gap-1.5">
                  {CONSOLE_FILTERS.map((f) => {
                    const active = consoleFilter === f.key;
                    return (
                      <button
                        key={f.key}
                        type="button"
                        onClick={() => setConsoleFilter(f.key)}
                        className={`pd-sidebar-option ${active ? "pd-sidebar-option--active" : ""}`}
                      >
                        {f.key === "vip" && <CrownVipIcon className="w-3.5 h-3.5" />}
                        <span>{f.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Genre Filter */}
              <div>
                <p className="pd-field-label mb-2">Janrlar</p>
                <div className="flex flex-wrap gap-1.5">
                  {GENRE_FILTERS.map((g) => (
                    <button
                      key={g.key}
                      type="button"
                      onClick={() => setGenreFilter(g.key)}
                      className={`ps-filter-chip text-xs ${
                        genreFilter === g.key ? "ps-filter-chip--active" : ""
                      }`}
                    >
                      {g.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Bundle Filter */}
              <div>
                <label htmlFor="bundle-select" className="pd-field-label mb-2">
                  To‘plam bo‘yicha (#1–#7)
                </label>
                <select
                  id="bundle-select"
                  value={bundleFilter}
                  onChange={(e) => setBundleFilter(e.target.value)}
                  className="pd-select-input"
                >
                  <option value="all">Barcha to‘plamlar</option>
                  {CONSOLE_BUNDLES.map((b) => (
                    <option key={b.id} value={b.id}>
                      {b.title} ({b.games.length} o‘yin)
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </aside>

          {/* Right Games Column */}
          <div className="lg:col-span-9 space-y-4">
            {/* Search & Mobile Filter Trigger Toolbar */}
            <div className="pd-surface-panel !p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-center gap-2 flex-1">
                <button
                  type="button"
                  onClick={() => setMobileFiltersOpen((p) => !p)}
                  className="lg:hidden px-3.5 h-10 rounded-xl bg-[#0070cc]/10 text-[#0070cc] text-xs font-bold shrink-0 cursor-pointer"
                >
                  {mobileFiltersOpen ? "Filtrlarni yopish" : "Filtrlar"}
                </button>
                <div className="pd-inline-search-wrap !max-w-none flex-1">
                  <SearchIcon className="w-4 h-4 text-[#64748b] shrink-0" />
                  <input
                    type="search"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="O‘yinlarni qidirish (GTA 6, UFC 5, FIFA 26...)"
                    className="pd-inline-search-input"
                  />
                </div>
              </div>

              {activeConsole && consoleRental ? (
                <Link
                  href={ROUTES.CART}
                  className="px-4 h-10 rounded-xl bg-[#0070cc] hover:bg-[#005499] text-white text-xs font-bold inline-flex items-center justify-center shrink-0 transition-colors"
                >
                  {consoleRental.consoleId} Savati ({selectedGames.length + 1})
                </Link>
              ) : (
                <Link
                  href={`${ROUTES.LATEST}#consoles`}
                  className="px-4 h-10 rounded-xl border border-[#0070cc] text-[#0070cc] text-xs font-bold inline-flex items-center justify-center shrink-0 hover:bg-[#0070cc]/10"
                >
                  Pristavka tanlash
                </Link>
              )}
            </div>

            {compatibilityAlert && (
              <div
                role="alert"
                className="flex items-center justify-between gap-3 bg-red-500/10 border border-red-500/35 text-red-700 dark:text-red-300 rounded-xl px-4 py-3 text-sm font-semibold animate-scale-in"
              >
                <span>{compatibilityAlert.message}</span>
                <button
                  type="button"
                  onClick={dismissAlert}
                  className="text-xs font-bold underline cursor-pointer"
                >
                  Yopish
                </button>
              </div>
            )}

            {/* Games Grid */}
            {filtered.length === 0 ? (
              <div className="pd-surface-panel py-14 text-center space-y-3">
                <p className="text-base font-bold">Hech qanday o‘yin topilmadi</p>
                <p className="text-sm opacity-70">Boshqa kalit so‘z yoki filtrlarni sinab ko‘ring.</p>
                <button
                  type="button"
                  onClick={resetFilters}
                  className="psw-primary-button px-5 h-10 text-sm font-bold cursor-pointer"
                >
                  Filtrlarni tozalash
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-4 gap-4">
                {filtered.map((product) => (
                  <ProductCard key={product.id} product={product} showPlatforms showAddButton />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </WrapperTag>
  );
}
