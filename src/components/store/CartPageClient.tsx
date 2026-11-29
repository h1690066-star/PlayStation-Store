"use client";

import React, { useState } from "react";
import Link from "next/link";
import { PLAYDAY_CONTACT } from "@/data/store-data";
import { ROUTES } from "@/constants/routes";
import {
  formatUzs,
  useStore,
  type RentalOrder,
} from "@/components/layout/StoreContext";
import {
  CartBagIcon,
  CheckIcon,
  GamepadIcon,
  PhoneIcon,
  ShieldCheckIcon,
  TrashIcon,
  TruckDeliveryIcon,
} from "@/components/icons/PlayDayIcons";

export function CartPageClient() {
  const {
    consoleRental,
    selectedGames,
    cartTotal,
    user,
    updateExtraGamepads,
    clearConsoleRental,
    removeGameFromSelection,
    submitRentalOrder,
  } = useStore();

  const [phone, setPhone] = useState(user?.phone ?? "");
  const [address, setAddress] = useState("Toshkent shahri");
  const [placedOrder, setPlacedOrder] = useState<RentalOrder | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!phone.trim()) return;
    const order = submitRentalOrder(phone.trim(), address.trim() || "Toshkent");
    setPlacedOrder(order);
  };

  if (placedOrder) {
    return (
      <main id="main" className="pd-page-shell min-h-[78vh]">
        <div className="pd-container py-16">
          <div className="max-w-lg mx-auto pd-surface-panel p-8 text-center space-y-5 animate-scale-in">
            <div className="w-20 h-20 mx-auto rounded-3xl bg-emerald-500/15 text-emerald-600 flex items-center justify-center">
              <CheckIcon className="w-10 h-10" />
            </div>
            <span className="pd-eyebrow">BUYURTMA QABUL QILINDI</span>
            <h1 className="text-2xl font-extrabold">Buyurtma #{placedOrder.id}</h1>
            <p className="text-sm opacity-75">
              Operatorimiz <strong>{placedOrder.customerPhone}</strong> raqamiga tez orada qo‘ng‘iroq qiladi. Yetkazib berish bepul!
            </p>
            <div className="text-left p-4 rounded-2xl bg-black/5 dark:bg-white/5 text-xs space-y-1.5">
              <p><strong>Pristavka:</strong> {placedOrder.consoleName}</p>
              <p><strong>To‘plam:</strong> {placedOrder.bundleTitle} ({placedOrder.durationLabel})</p>
              <p><strong>Qo‘shimcha o‘yinlar:</strong> {placedOrder.gameTitles.length} ta</p>
              <p><strong>Jami summa:</strong> {formatUzs(placedOrder.totalPrice)}</p>
            </div>
            <div className="flex flex-wrap justify-center gap-3 pt-2">
              <Link href={ROUTES.PROFILE} className="psw-primary-button px-6 h-11 text-sm font-bold">
                Buyurtmalarimni ko‘rish
              </Link>
              <Link
                href={ROUTES.LATEST}
                className="px-6 h-11 rounded-full border border-black/15 dark:border-white/20 text-sm font-bold inline-flex items-center"
              >
                Bosh sahifaga
              </Link>
            </div>
          </div>
        </div>
      </main>
    );
  }

  const isEmpty = !consoleRental && selectedGames.length === 0;

  if (isEmpty) {
    return (
      <main id="main" className="pd-page-shell min-h-[78vh] relative overflow-hidden">
        <div className="pd-ambient-grid" aria-hidden="true" />
        <div className="pd-container relative py-16 md:py-24">
          <div className="max-w-xl mx-auto text-center space-y-6 animate-fade-up">
            <div className="relative w-32 h-32 mx-auto">
              <div className="absolute inset-0 rounded-[2rem] bg-[#0070cc]/30 blur-2xl" />
              <div className="relative w-32 h-32 rounded-[2rem] bg-gradient-to-br from-[#0070cc]/15 to-[#003697]/15 border border-[#0070cc]/25 flex items-center justify-center animate-float text-[#0070cc]">
                <CartBagIcon className="w-12 h-12" />
              </div>
            </div>

            <span className="pd-eyebrow">XARID SAVATI</span>
            <h1 className="pd-section-title">Savatingiz hozircha bo‘sh</h1>
            <p className="pd-section-sub max-w-md mx-auto">
              PlayStation 3, PlayStation 4 yoki PlayStation 5 dan birini tanlang va o‘zingiz istagan o‘yinlarni yozdiring.
            </p>

            <div className="flex flex-wrap justify-center gap-3 pt-2">
              <Link
                href={`${ROUTES.LATEST}#consoles`}
                className="psw-primary-button px-7 h-12 text-sm font-bold"
              >
                Pristavka tanlash
              </Link>
              <Link
                href={ROUTES.CATALOG}
                className="px-7 h-12 rounded-full border border-[#0070cc]/40 text-[#0070cc] text-sm font-bold inline-flex items-center hover:bg-[#0070cc]/10 transition-colors"
              >
                O‘yinlar katalogi
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-6 text-left">
              <div className="pd-surface-panel !p-4 flex items-center gap-3">
                <span className="w-10 h-10 rounded-xl bg-[#0070cc]/10 text-[#0070cc] flex items-center justify-center shrink-0">
                  <TruckDeliveryIcon className="w-5 h-5" />
                </span>
                <div>
                  <p className="text-xs font-bold">Yetkazib berish bepul</p>
                  <p className="text-[11px] opacity-70">Toshkent shahri bo‘ylab 0 so‘m</p>
                </div>
              </div>
              <div className="pd-surface-panel !p-4 flex items-center gap-3">
                <span className="w-10 h-10 rounded-xl bg-emerald-500/10 text-emerald-600 flex items-center justify-center shrink-0">
                  <ShieldCheckIcon className="w-5 h-5" />
                </span>
                <div>
                  <p className="text-xs font-bold">Barcha PS5 larda GTA 6</p>
                  <p className="text-[11px] opacity-70">Tanlagan o‘yiningiz yozib beriladi</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main id="main" className="pd-page-shell min-h-[78vh]">
      <div className="pd-container py-8 md:py-12">
        <div className="mb-6">
          <span className="pd-eyebrow">XARID SAVATI</span>
          <h1 className="pd-section-title mt-2">Buyurtmangizni tasdiqlang</h1>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Items Column */}
          <div className="lg:col-span-8 space-y-5">
            {consoleRental && (
              <div className="pd-surface-panel flex flex-col sm:flex-row gap-5 items-start">
                <img
                  src={consoleRental.image}
                  alt={consoleRental.consoleName}
                  className="w-28 aspect-[3/4] rounded-xl object-cover shrink-0"
                />
                <div className="flex-1 space-y-2 w-full">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <span className="text-xs font-bold text-[#0070cc] uppercase">
                        Tanlangan Konsol
                      </span>
                      <h2 className="text-xl font-extrabold">{consoleRental.consoleName}</h2>
                      <p className="text-sm opacity-75">
                        {consoleRental.bundleTitle} • {consoleRental.durationLabel}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={clearConsoleRental}
                      className="text-xs text-red-600 hover:underline inline-flex items-center gap-1 cursor-pointer"
                    >
                      <TrashIcon className="w-3.5 h-3.5" />
                      <span>O‘chirish</span>
                    </button>
                  </div>

                  <div className="pt-3 border-t border-black/10 dark:border-white/10 flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-2">
                      <GamepadIcon className="w-4 h-4 text-[#0070cc]" />
                      <span className="text-xs font-semibold">
                        Qo‘shimcha geympad (+{formatUzs(consoleRental.extraGamepadPrice)}):
                      </span>
                      <button
                        type="button"
                        onClick={() => updateExtraGamepads(-1)}
                        className="pd-qty-btn"
                      >
                        -
                      </button>
                      <span className="w-5 text-center text-sm font-bold">
                        {consoleRental.extraGamepads}
                      </span>
                      <button
                        type="button"
                        onClick={() => updateExtraGamepads(1)}
                        className="pd-qty-btn"
                      >
                        +
                      </button>
                    </div>

                    <p className="text-lg font-extrabold text-[#0070cc] tabular-nums">
                      {formatUzs(consoleRental.totalPrice)}
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* Selected Extra Games to Install */}
            <div className="pd-surface-panel space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-base font-bold">
                  Yozib berishga tanlangan o‘yinlar ({selectedGames.length})
                </h2>
                <Link href={ROUTES.CATALOG} className="text-xs font-bold text-[#0070cc] hover:underline">
                  + Yana o‘yin qo‘shish
                </Link>
              </div>

              {selectedGames.length === 0 ? (
                <p className="text-xs opacity-70 py-2">
                  Hali qo‘shimcha o‘yin belgilanmagan. O‘yinlar katalogidan konsolingizga mos o‘yinlarni qo‘shishingiz mumkin.
                </p>
              ) : (
                <ul className="divide-y divide-black/10 dark:divide-white/10">
                  {selectedGames.map((game) => (
                    <li key={game.id} className="py-3 flex items-center gap-3">
                      <img
                        src={game.image}
                        alt={game.title}
                        className="w-12 h-12 rounded-lg object-cover shrink-0"
                      />
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-semibold truncate">{game.title}</p>
                        <p className="text-xs text-emerald-600 font-medium">
                          Pristavka bilan yozib beriladi
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeGameFromSelection(game.id)}
                        className="p-2 text-red-500 hover:bg-red-500/10 rounded-lg cursor-pointer"
                        aria-label="O‘chirish"
                      >
                        <TrashIcon className="w-4 h-4" />
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>

          {/* Right Sticky Checkout Card */}
          <aside className="lg:col-span-4 lg:sticky lg:top-28">
            <form onSubmit={handleSubmit} className="pd-surface-panel space-y-4">
              <h2 className="text-lg font-extrabold">Buyurtma Xulosasi</h2>

              <div className="space-y-2 text-sm border-b border-black/10 dark:border-white/10 pb-3">
                <div className="flex justify-between">
                  <span className="opacity-70">Konsol ijarasi:</span>
                  <span className="font-bold tabular-nums">{formatUzs(cartTotal)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="opacity-70">O‘yinlar yozish:</span>
                  <span className="font-bold text-emerald-600">Bepul</span>
                </div>
                <div className="flex justify-between">
                  <span className="opacity-70">Yetkazib berish:</span>
                  <span className="font-bold text-emerald-600">0 so‘m (Bepul)</span>
                </div>
              </div>

              <div className="flex items-center justify-between text-base font-extrabold">
                <span>Jami to‘lov:</span>
                <span className="text-xl text-[#0070cc] tabular-nums">{formatUzs(cartTotal)}</span>
              </div>

              <div className="space-y-3 pt-2">
                <div>
                  <label htmlFor="cart-phone" className="pd-field-label mb-1">
                    Telefon raqamingiz
                  </label>
                  <input
                    id="cart-phone"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+998 90 123-45-67"
                    className="pd-form-input"
                  />
                </div>
                <div>
                  <label htmlFor="cart-address" className="pd-field-label mb-1">
                    Yetkazib berish manzili
                  </label>
                  <input
                    id="cart-address"
                    type="text"
                    required
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder="Toshkent, Chilonzor..."
                    className="pd-form-input"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="psw-primary-button w-full h-12 text-sm font-bold cursor-pointer"
              >
                Buyurtmani tasdiqlash
              </button>

              <div className="flex items-center justify-center gap-2 text-xs opacity-75 pt-1">
                <PhoneIcon className="w-3.5 h-3.5 text-[#0070cc]" />
                <span>{PLAYDAY_CONTACT.phones[0].display}</span>
              </div>
            </form>
          </aside>
        </div>
      </div>
    </main>
  );
}
