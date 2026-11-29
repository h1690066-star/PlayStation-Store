"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { PLAYDAY_GAMES } from "@/data/store-data";
import { ROUTES } from "@/constants/routes";
import { useStore } from "@/components/layout/StoreContext";
import {
  CrownVipIcon,
  SearchIcon,
} from "@/components/icons/PlayDayIcons";
import { ProductCard } from "./ProductCard";

type FilterTab = "vip" | "all" | "PS5" | "PS4" | "PS3";

export function GamesCatalogSection() {
  const {
    activeConsole,
    consoleRental,
    selectedGames,
    compatibilityAlert,
    dismissAlert,
  } = useStore();

  const [tab, setTab] = useState<FilterTab>("vip");
  const [search, setSearch] = useState("");
  const [showAllRows, setShowAllRows] = useState(false);

  const filteredGames = useMemo(() => {
    const q = search.trim().toLowerCase();
    return PLAYDAY_GAMES.filter((game) => {
      if (tab === "vip" && !game.isVip) return false;
      if (tab === "PS5" && !game.platforms.includes("PS5")) return false;
      if (tab === "PS4" && !game.platforms.includes("PS4")) return false;
      if (tab === "PS3" && !game.platforms.includes("PS3")) return false;
      if (q) {
        return (
          game.title.toLowerCase().includes(q) ||
          (game.genre && game.genre.toLowerCase().includes(q)) ||
          (game.publisher && game.publisher.toLowerCase().includes(q))
        );
      }
      return true;
    });
  }, [tab, search]);

  const visibleGames = showAllRows || search.trim() ? filteredGames : filteredGames.slice(0, 12);

  return (
    <section id="games-section" className="pd-games-section" aria-labelledby="games-heading">
      <div className="pd-container">
        {/* Heading Row: Uppercase + Keyframed SVG Crown VIP + Subcopy */}
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <div className="flex flex-wrap items-center gap-3">
              <h2 id="games-heading" className="pd-games-heading-upper">
                ENG MASHHUR O‘YINLARIMIZ
              </h2>
              <div className="pd-vip-badge" aria-label="VIP Top O‘yinlar">
                <span className="pd-vip-crown">
                  <CrownVipIcon className="w-4 h-4" />
                </span>
                <span>VIP</span>
              </div>
            </div>
            <p className="pd-games-subcopy">
              Tanlagan o‘yiningizni yozib beramiz • Har bir o‘yin ostida qaysi PlayStation uchun mosligi ko‘rsatilgan
            </p>
          </div>

          <Link href={ROUTES.CATALOG} className="pd-popular-games-link">
            Popular Games • Barcha {PLAYDAY_GAMES.length} ta o‘yin
          </Link>
        </div>

        {/* Active Console Status Bar */}
        <div className="pd-console-status-bar">
          {activeConsole && consoleRental ? (
            <div className="flex flex-wrap items-center justify-between gap-3 w-full">
              <div className="flex flex-wrap items-center gap-2 text-sm">
                <span className="inline-flex items-center px-3 py-0.5 rounded-full bg-[#0070cc] text-white font-bold text-xs">
                  {consoleRental.consoleName}
                </span>
                <span className="font-medium">
                  {consoleRental.bundleTitle} • {consoleRental.durationLabel}
                </span>
                <span className="text-xs opacity-70">
                  ({selectedGames.length} ta qo‘shimcha o‘yin tanlandi)
                </span>
              </div>
              <div className="flex items-center gap-3">
                <a href="#consoles" className="text-xs font-semibold text-[#0070cc] hover:underline">
                  Konsolni almashtirish
                </a>
                <Link
                  href={ROUTES.CART}
                  className="px-4 py-1.5 rounded-full bg-[#0070cc] hover:bg-[#005499] text-white text-xs font-bold transition-colors"
                >
                  Savatga o‘tish ({selectedGames.length + 1})
                </Link>
              </div>
            </div>
          ) : (
            <div className="flex flex-wrap items-center justify-between gap-3 w-full">
              <p className="text-sm opacity-85">
                O‘yin qo‘shishdan oldin yuqoridan <strong>PlayStation 3</strong>,{" "}
                <strong>PlayStation 4</strong> yoki <strong>PlayStation 5</strong> ni tanlang.
              </p>
              <a
                href="#consoles"
                className="px-4 py-1.5 rounded-full bg-[#0070cc] hover:bg-[#005499] text-white text-xs font-bold transition-colors"
              >
                Pristavka tanlash
              </a>
            </div>
          )}
        </div>

        {compatibilityAlert && (
          <div
            role="alert"
            className="mt-4 flex items-center justify-between gap-3 bg-red-500/10 border border-red-500/35 text-red-700 dark:text-red-300 rounded-xl px-4 py-3 text-sm font-semibold animate-scale-in"
          >
            <span>{compatibilityAlert.message}</span>
            <button
              type="button"
              onClick={dismissAlert}
              className="text-xs font-bold underline cursor-pointer shrink-0"
            >
              Yopish
            </button>
          </div>
        )}

        {/* Filter Chips (Fixed contrast hover bug!) + Search */}
        <div className="mt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex flex-wrap gap-2">
            {(
              [
                { id: "vip", label: "VIP Top O‘yinlar", icon: true },
                { id: "all", label: `Barcha o‘yinlar (${PLAYDAY_GAMES.length})` },
                { id: "PS5", label: "PlayStation 5 (GTA 6)" },
                { id: "PS4", label: "PlayStation 4" },
                { id: "PS3", label: "PlayStation 3" },
              ] as Array<{ id: FilterTab; label: string; icon?: boolean }>
            ).map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setTab(item.id);
                  setShowAllRows(item.id !== "vip");
                }}
                className={`ps-filter-chip ${tab === item.id ? "ps-filter-chip--active" : ""}`}
              >
                {item.icon && <CrownVipIcon className="w-3.5 h-3.5" />}
                <span>{item.label}</span>
              </button>
            ))}
          </div>

          <div className="pd-inline-search-wrap">
            <SearchIcon className="w-4 h-4 text-[#64748b] shrink-0" />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="O‘yin nomini qidiring..."
              className="pd-inline-search-input"
            />
          </div>
        </div>

        {/* Games Grid */}
        {visibleGames.length === 0 ? (
          <p className="py-12 text-center text-sm opacity-70">
            &ldquo;{search}&rdquo; bo‘yicha o‘yin topilmadi.
          </p>
        ) : (
          <div className="pd-games-grid mt-6">
            {visibleGames.map((game) => (
              <ProductCard key={game.id} product={game} showPlatforms showAddButton />
            ))}
          </div>
        )}

        {!search.trim() && filteredGames.length > 12 && (
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={() => setShowAllRows((prev) => !prev)}
              className="px-6 h-10 rounded-full border border-[#0070cc] text-[#0070cc] text-sm font-bold hover:bg-[#0070cc]/10 cursor-pointer transition-colors"
            >
              {showAllRows
                ? "Kamroq ko‘rsatish"
                : `Yana ${filteredGames.length - 12} ta o‘yinni ochish`}
            </button>
            <Link
              href={ROUTES.CATALOG}
              className="psw-primary-button px-6 h-10 text-sm font-bold"
            >
              Katalog sahifasiga o‘tish
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
