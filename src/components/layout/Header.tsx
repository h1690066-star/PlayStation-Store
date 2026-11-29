"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  CONSOLE_RENTAL_OPTIONS,
  PLAYDAY_CONTACT,
  getAllUniqueProducts,
} from "@/data/store-data";
import {
  CartBagIcon,
  CheckIcon,
  GamepadIcon,
  GridCatalogIcon,
  HeartIcon,
  MapPinIcon,
  MoonIcon,
  PhoneIcon,
  PlayDayMark,
  SearchIcon,
  ShieldCheckIcon,
  SunIcon,
  TruckDeliveryIcon,
  UserProfileIcon,
} from "@/components/icons/PlayDayIcons";
import { ROUTES } from "@/constants/routes";
import { useStore } from "./StoreContext";

const STRIP_LINKS = [
  { label: "Bosh sahifa", href: ROUTES.LATEST },
  { label: "Konsollar (PS3 / 4 / 5)", href: `${ROUTES.LATEST}#consoles` },
  { label: "Barcha O‘yinlar", href: ROUTES.CATALOG },
  { label: "VIP O‘yinlar", href: `${ROUTES.CATALOG}?category=vip` },
  { label: "PlayStation 5", href: `${ROUTES.CATALOG}?category=ps5` },
  { label: "PlayStation 4", href: `${ROUTES.CATALOG}?category=ps4` },
  { label: "PlayStation 3", href: `${ROUTES.CATALOG}?category=ps3` },
  { label: "To‘plamlar #1–#7", href: ROUTES.COLLECTIONS },
] as const;

export function Header() {
  const pathname = usePathname();
  const [megaOpen, setMegaOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchFocused, setSearchFocused] = useState(false);
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);
  const searchWrapRef = useRef<HTMLDivElement>(null);

  const {
    cartCount,
    favoriteSlugs,
    theme,
    user,
    actionToast,
    dismissToast,
    toggleTheme,
  } = useStore();

  const allProducts = useMemo(() => getAllUniqueProducts(), []);

  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];
    return allProducts
      .filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          (p.genre && p.genre.toLowerCase().includes(q)) ||
          p.platforms.some((pf) => pf.toLowerCase().includes(q)),
      )
      .slice(0, 8);
  }, [searchQuery, allProducts]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMegaOpen(false);
        setSearchFocused(false);
        setMobileSearchOpen(false);
      }
    };
    const onClickOutside = (e: MouseEvent) => {
      if (searchWrapRef.current && !searchWrapRef.current.contains(e.target as Node)) {
        setSearchFocused(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("mousedown", onClickOutside);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("mousedown", onClickOutside);
    };
  }, []);

  return (
    <>
      <a href="#main" className="ps-skip-link">
        Asosiy kontentga o‘tish
      </a>

      {/* Unified Sticky Header (Inspired by XonBozor 3-tier hierarchy + PlayStation Blue) */}
      <header className="pd-header">
        {/* Tier 1: Top Utility Bar (Desktop >= 1024px) */}
        <div className="pd-utility-bar">
          <div className="pd-container pd-utility-bar__inner">
            <div className="flex items-center gap-4">
              <span className="inline-flex items-center gap-1.5 font-medium">
                <MapPinIcon className="w-3.5 h-3.5 text-[#0070cc]" />
                <span>Shahar: <strong>Toshkent</strong></span>
              </span>
              <Link href={ROUTES.COLLECTIONS} className="hover:text-[#0070cc] transition-colors">
                To‘plamlar #1–#7
              </Link>
            </div>

            <div className="hidden xl:flex items-center gap-6">
              <span className="inline-flex items-center gap-1.5">
                <TruckDeliveryIcon className="w-3.5 h-3.5 text-[#0070cc]" />
                <span>Yetkazib berish bepul</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheckIcon className="w-3.5 h-3.5 text-[#0070cc]" />
                <span>Barcha PS5 larda GTA 6</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <GamepadIcon className="w-3.5 h-3.5 text-[#0070cc]" />
                <span>Qo‘shimcha geympad</span>
              </span>
            </div>

            <div className="flex items-center gap-5">
              <Link href={ROUTES.SUBSCRIPTIONS} className="hover:text-[#0070cc] transition-colors">
                Ijara shartlari
              </Link>
              <a
                href={PLAYDAY_CONTACT.phones[0].href}
                className="font-semibold hover:text-[#0070cc] transition-colors"
              >
                {PLAYDAY_CONTACT.phones[0].display}
              </a>
            </div>
          </div>
        </div>

        {/* Tier 2: Main Action Bar */}
        <div className="pd-main-bar">
          <div className="pd-container pd-main-bar__inner">
            {/* Left: PlayDay Brand + Katalog Button */}
            <div className="flex items-center gap-3 lg:gap-4 shrink-0">
              <Link href={ROUTES.LATEST} className="pd-brand-link" aria-label="PlayDay bosh sahifa">
                <PlayDayMark className="w-9 h-9 shrink-0" />
                <div className="leading-none">
                  <span className="pd-brand-title">
                    Play<span className="text-[#0070cc]">Day</span>
                  </span>
                  <span className="pd-brand-sub">PLAYSTATION IJARA</span>
                </div>
              </Link>

              <button
                type="button"
                onClick={() => setMegaOpen((prev) => !prev)}
                aria-expanded={megaOpen}
                className="pd-catalog-btn hidden lg:inline-flex"
              >
                <GridCatalogIcon className="w-4 h-4" />
                <span>Katalog</span>
              </button>
            </div>

            {/* Center: Search Bar (Desktop & Tablet) */}
            <div ref={searchWrapRef} className="pd-search-wrap hidden md:block">
              <div className="pd-search-box">
                <SearchIcon className="w-4 h-4 text-[#64748b] shrink-0" />
                <input
                  type="search"
                  value={searchQuery}
                  onFocus={() => setSearchFocused(true)}
                  onChange={(e) => {
                    setSearchQuery(e.target.value);
                    setSearchFocused(true);
                  }}
                  placeholder="O‘yin qidiring: GTA 6, FIFA 26, UFC 5, RDR2..."
                  className="pd-search-input"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery("")}
                    className="text-xs text-[#64748b] hover:text-[#0070cc] px-1.5 cursor-pointer"
                  >
                    Tozalash
                  </button>
                )}
              </div>

              {searchFocused && searchQuery.trim().length > 0 && (
                <div className="pd-search-dropdown">
                  {searchResults.length === 0 ? (
                    <div className="p-4 text-center text-sm text-[#64748b]">
                      &ldquo;{searchQuery}&rdquo; bo‘yicha o‘yin topilmadi
                    </div>
                  ) : (
                    <ul className="divide-y divide-black/5 dark:divide-white/5">
                      {searchResults.map((game) => (
                        <li key={game.id}>
                          <Link
                            href={game.href}
                            onClick={() => {
                              setSearchFocused(false);
                              setSearchQuery("");
                            }}
                            className="flex items-center gap-3 p-2.5 hover:bg-black/5 dark:hover:bg-white/5 transition-colors"
                          >
                            <img
                              src={game.image}
                              alt={game.title}
                              className="w-10 h-10 rounded-lg object-cover shrink-0"
                            />
                            <div className="min-w-0 flex-1">
                              <p className="text-sm font-semibold truncate">{game.title}</p>
                              <p className="text-xs text-[#0070cc] font-medium">
                                {game.platforms.join(" • ")}
                              </p>
                            </div>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              )}
            </div>

            {/* Right: Theme, Profile, Likes, Cart */}
            <div className="flex items-center gap-1.5 sm:gap-2 ml-auto shrink-0">
              {/* Mobile Search Trigger */}
              <button
                type="button"
                onClick={() => setMobileSearchOpen((p) => !p)}
                aria-label="Qidirish"
                className="pd-icon-btn md:hidden"
              >
                <SearchIcon className="w-5 h-5" />
              </button>

              {/* Theme Toggle */}
              <button
                type="button"
                onClick={toggleTheme}
                aria-label={theme === "dark" ? "Yorug‘ rejimga o‘tish" : "Qorong‘i rejimga o‘tish"}
                className="pd-icon-btn hidden sm:inline-flex"
              >
                {theme === "dark" ? (
                  <SunIcon className="w-5 h-5 text-amber-400" />
                ) : (
                  <MoonIcon className="w-5 h-5" />
                )}
              </button>

              {/* Kirish / Profil */}
              <Link
                href={user ? ROUTES.PROFILE : ROUTES.LOGIN}
                className="pd-auth-link hidden sm:inline-flex"
              >
                <span className="pd-auth-avatar">
                  <UserProfileIcon className="w-4 h-4" />
                </span>
                <span className="text-sm font-semibold">
                  {user ? user.name.split(" ")[0].slice(0, 11) : "Kirish"}
                </span>
              </Link>

              {/* Sevimlilar (/likes) */}
              <Link
                href={ROUTES.LIKES}
                aria-label="Sevimli o‘yinlar"
                className="pd-icon-btn relative hidden sm:inline-flex"
              >
                <HeartIcon className="w-5 h-5" filled={favoriteSlugs.length > 0} />
                {favoriteSlugs.length > 0 && (
                  <span className="pd-nav-badge">{favoriteSlugs.length}</span>
                )}
              </Link>

              {/* Savat (/cart) */}
              <Link href={ROUTES.CART} className="pd-cart-cta hidden sm:inline-flex">
                <CartBagIcon className="w-5 h-5" />
                <span>Savat</span>
                <span className="pd-cart-pill">{cartCount}</span>
              </Link>

              {/* Compact phone CTA on mobile */}
              <a
                href={PLAYDAY_CONTACT.phones[0].href}
                aria-label="Qo‘ng‘iroq qilish"
                className="pd-icon-btn sm:hidden text-[#0070cc]"
              >
                <PhoneIcon className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Mobile expandable search row */}
          {mobileSearchOpen && (
            <div className="pd-container pb-3 md:hidden">
              <div className="pd-search-box">
                <SearchIcon className="w-4 h-4 text-[#64748b] shrink-0" />
                <input
                  type="search"
                  autoFocus
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="O‘yin nomini yozing..."
                  className="pd-search-input"
                />
              </div>
              {searchQuery.trim().length > 0 && searchResults.length > 0 && (
                <div className="mt-2 rounded-xl border border-black/10 dark:border-white/10 overflow-hidden bg-white dark:bg-[#161925]">
                  {searchResults.slice(0, 5).map((game) => (
                    <Link
                      key={game.id}
                      href={game.href}
                      onClick={() => {
                        setMobileSearchOpen(false);
                        setSearchQuery("");
                      }}
                      className="flex items-center gap-3 p-2.5 border-b last:border-b-0 border-black/5 dark:border-white/5"
                    >
                      <img src={game.image} alt={game.title} className="w-9 h-9 rounded object-cover" />
                      <div className="min-w-0">
                        <p className="text-xs font-semibold truncate">{game.title}</p>
                        <p className="text-[11px] text-[#0070cc]">{game.platforms.join(" • ")}</p>
                      </div>
                    </Link>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>

        {/* Tier 3: Category Strip */}
        <div className="pd-strip-bar">
          <div className="pd-container pd-strip-bar__inner">
            <nav className="pd-strip-nav" aria-label="Bo‘limlar">
              {STRIP_LINKS.map((item) => {
                const isActive =
                  item.href === pathname ||
                  (item.href === ROUTES.LATEST && pathname === ROUTES.HOME);
                return (
                  <Link
                    key={item.label}
                    href={item.href}
                    className={`pd-strip-pill ${isActive ? "pd-strip-pill--active" : ""}`}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>

            <a
              href={PLAYDAY_CONTACT.phones[1].href}
              className="pd-strip-phone hidden lg:inline-flex"
            >
              <span className="pd-live-dot" aria-hidden="true" />
              <span>{PLAYDAY_CONTACT.phones[1].display}</span>
            </a>
          </div>
        </div>

        {/* Katalog Mega-Menu Panel */}
        {megaOpen && (
          <div className="pd-mega-tray">
            <div className="pd-container py-6 grid grid-cols-1 lg:grid-cols-12 gap-6">
              <div className="lg:col-span-4 space-y-2">
                <p className="text-xs font-bold uppercase tracking-wider text-[#64748b] mb-3">
                  PlayStation Modellari
                </p>
                {CONSOLE_RENTAL_OPTIONS.map((c) => (
                  <Link
                    key={c.id}
                    href={`${ROUTES.LATEST}#consoles`}
                    onClick={() => setMegaOpen(false)}
                    className="flex items-center gap-3 p-2.5 rounded-xl hover:bg-black/5 dark:hover:bg-white/5 transition-colors"
                  >
                    <img
                      src={c.image}
                      alt={c.name}
                      className="w-11 h-14 rounded-lg object-cover shrink-0"
                    />
                    <div>
                      <p className="text-sm font-bold">{c.name}</p>
                      <p className="text-xs text-[#64748b]">{c.durations[0].label} — {c.durations[0].priceLabel}</p>
                    </div>
                  </Link>
                ))}
              </div>

              <div className="lg:col-span-4 space-y-2">
                <p className="text-xs font-bold uppercase tracking-wider text-[#64748b] mb-3">
                  O‘yinlar Katalogi
                </p>
                <div className="grid grid-cols-2 gap-2">
                  <Link
                    href={ROUTES.CATALOG}
                    onClick={() => setMegaOpen(false)}
                    className="pd-mega-chip"
                  >
                    Barcha O‘yinlar (76)
                  </Link>
                  <Link
                    href={`${ROUTES.CATALOG}?category=vip`}
                    onClick={() => setMegaOpen(false)}
                    className="pd-mega-chip"
                  >
                    VIP Top O‘yinlar
                  </Link>
                  <Link
                    href={`${ROUTES.CATALOG}?category=ps5`}
                    onClick={() => setMegaOpen(false)}
                    className="pd-mega-chip"
                  >
                    PS5 (GTA 6 bor)
                  </Link>
                  <Link
                    href={`${ROUTES.CATALOG}?category=ps4`}
                    onClick={() => setMegaOpen(false)}
                    className="pd-mega-chip"
                  >
                    PlayStation 4
                  </Link>
                  <Link
                    href={`${ROUTES.CATALOG}?category=ps3`}
                    onClick={() => setMegaOpen(false)}
                    className="pd-mega-chip"
                  >
                    PlayStation 3
                  </Link>
                  <Link
                    href={ROUTES.COLLECTIONS}
                    onClick={() => setMegaOpen(false)}
                    className="pd-mega-chip"
                  >
                    To‘plamlar #1–#7
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-4">
                <div className="h-full rounded-2xl p-5 bg-gradient-to-br from-[#0070cc] to-[#003697] text-white flex flex-col justify-between">
                  <div>
                    <span className="inline-block text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-white/15 mb-3">
                      Toshkent bo‘ylab
                    </span>
                    <h3 className="text-xl font-bold leading-tight">
                      Tanlagan o‘yiningizni yozib beramiz
                    </h3>
                    <p className="text-xs text-white/80 mt-2">
                      Yetkazib berish bepul • Barcha PS5 konsollarida GTA 6 o‘rnatilgan
                    </p>
                  </div>
                  <Link
                    href={ROUTES.CATALOG}
                    onClick={() => setMegaOpen(false)}
                    className="mt-4 inline-flex items-center justify-center h-10 px-4 rounded-xl bg-white text-[#003697] text-sm font-bold"
                  >
                    O‘yinlar katalogiga o‘tish
                  </Link>
                </div>
              </div>
            </div>
          </div>
        )}
      </header>

      {/* Animated Action Toast */}
      {actionToast && (
        <div className="pd-toast" role="status" aria-live="polite">
          <div className="pd-toast__icon">
            <CheckIcon className="w-4 h-4 text-white" />
          </div>
          <div className="min-w-0">
            <p className="text-xs font-bold leading-snug">{actionToast.title}</p>
            {actionToast.subtitle && (
              <p className="text-[11px] opacity-80 truncate">{actionToast.subtitle}</p>
            )}
          </div>
          <button
            type="button"
            onClick={dismissToast}
            className="text-xs opacity-70 hover:opacity-100 ml-2 cursor-pointer"
          >
            Yopish
          </button>
        </div>
      )}
    </>
  );
}
