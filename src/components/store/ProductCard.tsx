"use client";

import React from "react";
import Link from "next/link";
import type { PlatformTag, StoreProduct } from "@/types/store";
import { useStore } from "@/components/layout/StoreContext";
import {
  CheckIcon,
  CrownVipIcon,
  HeartIcon,
  PlusIcon,
} from "@/components/icons/PlayDayIcons";

const PLATFORM_LABEL_MAP: Record<PlatformTag, string> = {
  PS5: "PlayStation 5",
  PS4: "PlayStation 4",
  PS3: "PlayStation 3",
};

const PLATFORM_BADGE_CLASS: Record<PlatformTag, string> = {
  PS5: "pd-compat-pill--ps5",
  PS4: "pd-compat-pill--ps4",
  PS3: "pd-compat-pill--ps3",
};

export function ProductCard({
  product,
  showPlatforms = true,
  showAddButton = true,
}: {
  product: StoreProduct;
  showPlatforms?: boolean;
  showAddButton?: boolean;
}) {
  const {
    activeConsole,
    selectedGames,
    favoriteSlugs,
    compatibilityAlert,
    recentlyAddedId,
    addGameToSelection,
    toggleFavorite,
  } = useStore();

  const isSelected = selectedGames.some((g) => g.id === product.id);
  const isFavorite = favoriteSlugs.includes(product.slug);
  const isIncompatible =
    activeConsole !== null && !product.platforms.includes(activeConsole);
  const hasCardError = compatibilityAlert?.gameId === product.id;
  const justAdded = recentlyAddedId === product.id;

  return (
    <article
      className={`pd-game-card group ${
        isSelected ? "pd-game-card--selected" : ""
      } ${justAdded ? "pd-game-card--pop" : ""} ${
        isIncompatible ? "pd-game-card--incompatible" : ""
      }`}
    >
      <div className="pd-game-card__media">
        <Link href={product.href} className="block w-full h-full">
          <img
            src={product.image}
            alt={product.title}
            className="pd-game-card__img"
            loading="lazy"
          />
        </Link>

        {/* Top Left Special Badges (SVG only, zero emoji) */}
        <div className="pd-game-top-badges">
          {product.hasGta6Badge && (
            <span className="pd-game-badge pd-game-badge--gta6">PS5 GTA 6</span>
          )}
          {product.isVip && !product.hasGta6Badge && (
            <span className="pd-game-badge pd-game-badge--vip">
              <CrownVipIcon className="w-3 h-3" />
              <span>VIP</span>
            </span>
          )}
        </div>

        {/* Floating +1 animation on add */}
        {justAdded && (
          <span className="pd-float-added" aria-hidden="true">
            +1 Qo‘shildi
          </span>
        )}

        {/* Top Right Favorite Heart Button */}
        <button
          type="button"
          aria-label={isFavorite ? "Sevimlilardan olib tashlash" : "Sevimlilarga qo‘shish"}
          onClick={() => toggleFavorite(product.slug)}
          className={`pd-game-fav-btn ${isFavorite ? "pd-game-fav-btn--active" : ""}`}
        >
          <HeartIcon className="w-4 h-4" filled={isFavorite} />
        </button>

        {/* Bottom Left Corner Platform Short Tag */}
        {showPlatforms && product.platforms.length > 0 && (
          <div className="pd-game-corner-platforms">
            {product.platforms.map((platform) => (
              <span key={platform} className="pd-corner-tag">
                {platform}
              </span>
            ))}
          </div>
        )}
      </div>

      <div className="pd-game-card__body">
        <Link href={product.href} className="block">
          {product.productType && (
            <span className="pd-game-eyebrow">{product.productType}</span>
          )}
          <h3 className="pd-game-title">{product.title}</h3>
        </Link>

        {product.genre && (
          <span className="block text-[11px] opacity-65 truncate mt-0.5">
            {product.genre}
          </span>
        )}

        {/* Explicit PlayStation 3 / 4 / 5 Labels */}
        <div className="flex flex-wrap gap-1 mt-auto pt-2 mb-2.5">
          {product.platforms.map((pf) => (
            <span key={pf} className={`pd-compat-pill ${PLATFORM_BADGE_CLASS[pf]}`}>
              {PLATFORM_LABEL_MAP[pf]}
            </span>
          ))}
        </div>

        {/* Add Game Button with Ripple & Pop Animation */}
        {showAddButton && (
          <button
            type="button"
            onClick={() => addGameToSelection(product)}
            className={`pd-game-add-btn ${
              isSelected
                ? "pd-game-add-btn--added"
                : isIncompatible
                  ? "pd-game-add-btn--incompatible"
                  : ""
            }`}
          >
            {isSelected ? (
              <>
                <CheckIcon className="w-3.5 h-3.5 pd-check-pop" />
                <span>O‘yinga qo‘shildi</span>
              </>
            ) : isIncompatible ? (
              <span>{activeConsole} ga mos emas</span>
            ) : (
              <>
                <PlusIcon className="w-3.5 h-3.5" />
                <span>O‘yinga qo‘shish</span>
              </>
            )}
          </button>
        )}

        {hasCardError && (
          <p className="mt-2 text-[11px] leading-snug font-semibold text-red-600 dark:text-red-300 bg-red-500/10 border border-red-500/30 rounded-lg px-2 py-1.5 animate-scale-in">
            {compatibilityAlert.message}
          </p>
        )}
      </div>
    </article>
  );
}
