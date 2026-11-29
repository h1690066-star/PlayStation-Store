"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  CartBagIcon,
  GridCatalogIcon,
  HeartIcon,
  HomeIcon,
  MoonIcon,
  SunIcon,
  UserProfileIcon,
} from "@/components/icons/PlayDayIcons";
import { ROUTES } from "@/constants/routes";
import { useStore } from "./StoreContext";

export function MobileBottomDock() {
  const pathname = usePathname();
  const { cartCount, favoriteSlugs, theme, user, toggleTheme } = useStore();

  const isHome = pathname === ROUTES.HOME || pathname === ROUTES.LATEST;
  const isCatalog = pathname === ROUTES.CATALOG || pathname === ROUTES.BROWSE;
  const isCart = pathname === ROUTES.CART;
  const isLikes = pathname === ROUTES.LIKES;
  const isProfile =
    pathname === ROUTES.PROFILE || pathname === ROUTES.LOGIN || pathname === ROUTES.REGISTER;

  return (
    <div className="pd-mobile-dock-wrap" role="region" aria-label="Mobil navigatsiya">
      <nav className="pd-mobile-dock" aria-label="Pastki menyu">
        {/* Asosiy / Home */}
        <Link
          href={ROUTES.LATEST}
          className={isHome ? "pd-dock-pill pd-dock-pill--active" : "pd-dock-icon"}
          aria-label="Asosiy"
        >
          <HomeIcon className="w-4 h-4 shrink-0" />
          {isHome && <span>Asosiy</span>}
        </Link>

        {/* Katalog -> Faqat o'yinlar sahifasi (/catalog) */}
        <Link
          href={ROUTES.CATALOG}
          className={isCatalog ? "pd-dock-pill pd-dock-pill--active" : "pd-dock-icon"}
          aria-label="Katalog"
        >
          <GridCatalogIcon className="w-4 h-4 shrink-0" />
          {isCatalog ? <span>Katalog</span> : !isHome && !isCart && !isLikes && !isProfile ? <span>Katalog</span> : null}
        </Link>

        {/* Savat (/cart) */}
        <Link
          href={ROUTES.CART}
          className={isCart ? "pd-dock-pill pd-dock-pill--active" : "pd-dock-icon relative"}
          aria-label="Savat"
        >
          <CartBagIcon className="w-4 h-4 shrink-0" />
          {isCart && <span>Savat</span>}
          {!isCart && <span className="pd-dock-badge">{cartCount}</span>}
        </Link>

        {/* Sevimlilar (/likes) */}
        <Link
          href={ROUTES.LIKES}
          className={isLikes ? "pd-dock-pill pd-dock-pill--active" : "pd-dock-icon relative"}
          aria-label="Sevimlilar"
        >
          <HeartIcon className="w-4 h-4 shrink-0" filled={isLikes} />
          {isLikes && <span>Like</span>}
          {!isLikes && <span className="pd-dock-badge">{favoriteSlugs.length}</span>}
        </Link>

        {/* Profil / Ro'yxatdan o'tish */}
        <Link
          href={user ? ROUTES.PROFILE : ROUTES.LOGIN}
          className={isProfile ? "pd-dock-pill pd-dock-pill--active" : "pd-dock-icon"}
          aria-label="Profil"
        >
          <UserProfileIcon className="w-4 h-4 shrink-0" />
          {isProfile && <span>Profil</span>}
        </Link>

        {/* Theme Switch */}
        <button
          type="button"
          onClick={toggleTheme}
          className="pd-dock-icon text-amber-400"
          aria-label={theme === "dark" ? "Yorug‘ rejim" : "Qorong‘i rejim"}
        >
          {theme === "dark" ? <SunIcon className="w-4 h-4" /> : <MoonIcon className="w-4 h-4" />}
        </button>
      </nav>
    </div>
  );
}
