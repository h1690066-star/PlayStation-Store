"use client";

import React, { useMemo } from "react";
import Link from "next/link";
import { PLAYDAY_GAMES } from "@/data/store-data";
import { ROUTES } from "@/constants/routes";
import { useStore } from "@/components/layout/StoreContext";
import { ProductCard } from "@/components/store/ProductCard";
import { HeartIcon } from "@/components/icons/PlayDayIcons";

export function LikesPageClient() {
  const { favoriteSlugs } = useStore();

  const favoriteGames = useMemo(
    () => PLAYDAY_GAMES.filter((g) => favoriteSlugs.includes(g.slug)),
    [favoriteSlugs],
  );

  return (
    <main id="main" className="pd-page-shell min-h-[78vh]">
      <div className="pd-container py-10 md:py-14">
        {favoriteGames.length === 0 ? (
          <div className="max-w-xl mx-auto py-14 text-center animate-fade-up space-y-5">
            <div className="w-24 h-24 mx-auto rounded-full bg-rose-500/10 text-rose-500 border border-rose-500/20 flex items-center justify-center animate-float">
              <HeartIcon className="w-10 h-10" filled />
            </div>
            <span className="pd-eyebrow">SEVIMLILAR RO‘YXATI</span>
            <h1 className="pd-section-title">Saralangan o‘yinlar hozircha bo‘sh</h1>
            <p className="pd-section-sub max-w-md mx-auto">
              Yoqtirgan o‘yinlaringizni keyinroq tez topish va konsolga yozdirish uchun karta burchagidagi yurakchani bosing.
            </p>
            <div className="pt-2">
              <Link
                href={ROUTES.CATALOG}
                className="psw-primary-button px-7 h-11 text-sm font-bold"
              >
                O‘yinlarni ko‘rish
              </Link>
            </div>
          </div>
        ) : (
          <div className="animate-fade-up space-y-6">
            <div className="pd-catalog-hero">
              <div className="pd-catalog-hero__grid" aria-hidden="true" />
              <div className="relative flex flex-wrap items-end justify-between gap-4">
                <div>
                  <span className="pd-eyebrow">SEVIMLILAR</span>
                  <h1 className="pd-section-title mt-2">Saralangan O‘yinlaringiz</h1>
                  <p className="pd-section-sub mt-1">
                    Yoqtirgan o‘yinlaringizni konsol to‘plamingizga darhol qo‘shishingiz mumkin.
                  </p>
                </div>
                <div className="pd-count-pill">
                  <span className="font-extrabold text-[#0070cc] tabular-nums">
                    {favoriteGames.length}
                  </span>
                  <span>ta o‘yin</span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
              {favoriteGames.map((game) => (
                <ProductCard key={game.id} product={game} showPlatforms showAddButton />
              ))}
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
