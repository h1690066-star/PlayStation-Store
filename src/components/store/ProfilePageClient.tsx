"use client";

import React from "react";
import Link from "next/link";
import { ROUTES } from "@/constants/routes";
import { formatUzs, useStore } from "@/components/layout/StoreContext";
import {
  CartBagIcon,
  GamepadIcon,
  HeartIcon,
  UserProfileIcon,
} from "@/components/icons/PlayDayIcons";

export function ProfilePageClient() {
  const { user, orders, consoleRental, selectedGames, favoriteSlugs, signOut } = useStore();

  if (!user) {
    return (
      <main id="main" className="pd-page-shell min-h-[78vh] relative overflow-hidden">
        <div className="pd-ambient-grid" aria-hidden="true" />
        <div className="pd-container relative py-16 md:py-24">
          <div className="max-w-md mx-auto pd-surface-panel !p-8 !rounded-[2rem] text-center space-y-5 animate-fade-up shadow-xl">
            <div className="w-20 h-20 mx-auto rounded-3xl bg-[#0070cc]/12 text-[#0070cc] flex items-center justify-center">
              <UserProfileIcon className="w-10 h-10" />
            </div>
            <span className="pd-eyebrow">SHAXSIY PROFIL</span>
            <h1 className="text-2xl font-extrabold">PlayDay kabinetiga kiring</h1>
            <p className="text-sm opacity-75">
              Buyurtmalaringizni kuzatish, konsol ijarasini boshqarish va sevimli o‘yinlarni saqlash uchun tizimga kiring yoki ro‘yxatdan o‘ting.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <Link
                href={ROUTES.LOGIN}
                className="psw-primary-button flex-1 h-12 text-sm font-bold"
              >
                Kirish
              </Link>
              <Link
                href={ROUTES.REGISTER}
                className="flex-1 h-12 rounded-full border border-[#0070cc] text-[#0070cc] text-sm font-bold inline-flex items-center justify-center hover:bg-[#0070cc]/10 transition-colors"
              >
                Ro‘yxatdan o‘tish
              </Link>
            </div>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main id="main" className="pd-page-shell min-h-[78vh]">
      <div className="pd-container py-8 md:py-12 space-y-6 animate-fade-up">
        {/* Profile Header Card */}
        <div className="pd-surface-panel !rounded-3xl flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#0070cc] to-[#003697] text-white flex items-center justify-center overflow-hidden text-xl font-extrabold shrink-0">
              {user.avatarUrl ? (
                <img src={user.avatarUrl} alt={user.name} className="w-full h-full object-cover" />
              ) : (
                user.name.slice(0, 1).toUpperCase()
              )}
            </div>
            <div>
              <span className="pd-eyebrow">FAOL PROFIL</span>
              <h1 className="text-2xl font-extrabold mt-1">{user.name}</h1>
              <p className="text-xs opacity-75">
                {user.phone} • {user.email}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={signOut}
            className="px-5 h-10 rounded-xl border border-red-500/40 text-red-600 text-xs font-bold hover:bg-red-500/10 cursor-pointer self-start sm:self-center"
          >
            Profildan chiqish
          </button>
        </div>

        {/* Summary Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <Link href={ROUTES.CART} className="pd-surface-panel hover:border-[#0070cc] transition-colors flex items-center gap-3.5">
            <span className="w-11 h-11 rounded-2xl bg-[#0070cc]/12 text-[#0070cc] flex items-center justify-center">
              <GamepadIcon className="w-5 h-5" />
            </span>
            <div>
              <p className="text-xs opacity-70">Joriy tanlov</p>
              <p className="text-base font-extrabold">
                {consoleRental ? `${consoleRental.consoleId} (${selectedGames.length} o‘yin)` : "Tanlanmagan"}
              </p>
            </div>
          </Link>

          <Link href={ROUTES.LIKES} className="pd-surface-panel hover:border-[#0070cc] transition-colors flex items-center gap-3.5">
            <span className="w-11 h-11 rounded-2xl bg-rose-500/12 text-rose-500 flex items-center justify-center">
              <HeartIcon className="w-5 h-5" filled />
            </span>
            <div>
              <p className="text-xs opacity-70">Sevimli o‘yinlar</p>
              <p className="text-base font-extrabold">{favoriteSlugs.length} ta</p>
            </div>
          </Link>

          <div className="pd-surface-panel flex items-center gap-3.5">
            <span className="w-11 h-11 rounded-2xl bg-emerald-500/12 text-emerald-600 flex items-center justify-center">
              <CartBagIcon className="w-5 h-5" />
            </span>
            <div>
              <p className="text-xs opacity-70">Buyurtmalarim</p>
              <p className="text-base font-extrabold">{orders.length} ta</p>
            </div>
          </div>
        </div>

        {/* Order History */}
        <div className="pd-surface-panel space-y-4">
          <h2 className="text-lg font-extrabold">Buyurtmalar Tarixi</h2>
          {orders.length === 0 ? (
            <div className="py-8 text-center space-y-3">
              <p className="text-sm opacity-70">Hali buyurtma berilmagan.</p>
              <Link href={`${ROUTES.LATEST}#consoles`} className="psw-primary-button px-5 h-10 text-xs font-bold">
                Birinchi PlayStation’ni tanlash
              </Link>
            </div>
          ) : (
            <div className="space-y-3">
              {orders.map((ord) => (
                <div
                  key={ord.id}
                  className="p-4 rounded-2xl border border-black/10 dark:border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                >
                  <div>
                    <p className="text-sm font-bold">
                      Buyurtma #{ord.id} — {ord.consoleName} ({ord.bundleTitle})
                    </p>
                    <p className="text-xs opacity-70">
                      {ord.durationLabel} • {ord.gameTitles.length} ta o‘yin • {ord.address}
                    </p>
                  </div>
                  <span className="text-base font-extrabold text-[#0070cc] tabular-nums">
                    {formatUzs(ord.totalPrice)}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
