"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ROUTES } from "@/constants/routes";
import { useStore } from "@/components/layout/StoreContext";
import {
  EyeIcon,
  GamepadIcon,
  PlayDayMark,
  ShieldCheckIcon,
  TruckDeliveryIcon,
  UserProfileIcon,
} from "@/components/icons/PlayDayIcons";

export function AuthSplitClient({ mode }: { mode: "login" | "register" }) {
  const router = useRouter();
  const { signIn, registerAccount } = useStore();

  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [avatarUrl, setAvatarUrl] = useState<string | undefined>(undefined);
  const [error, setError] = useState("");

  const handleAvatarChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") setAvatarUrl(reader.result);
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (mode === "login") {
      if (!identifier.trim() || password.length < 4) {
        setError("Telefon/email va kamida 4 belgili parolni kiriting.");
        return;
      }
      setError("");
      signIn(identifier, password);
      router.push(ROUTES.PROFILE);
      return;
    }

    if (!fullName.trim() || !phone.trim() || password.length < 4) {
      setError("Ism, telefon raqam va kamida 4 belgili parolni to‘ldiring.");
      return;
    }
    setError("");
    registerAccount({
      name: fullName.trim(),
      phone: phone.trim(),
      email: email.trim() || "mijoz@playday.uz",
      avatarUrl,
    });
    router.push(ROUTES.PROFILE);
  };

  return (
    <main id="main" className="pd-page-shell min-h-[82vh] relative overflow-hidden">
      <div className="pd-ambient-grid" aria-hidden="true" />
      <div className="pd-container relative py-8 md:py-14">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 items-stretch animate-fade-up">
          {/* Left Blue Gradient Promo Panel */}
          <div className="hidden lg:flex flex-col justify-between rounded-[2rem] p-10 text-white relative overflow-hidden bg-gradient-to-br from-[#0070cc] via-[#005499] to-[#002e7a] shadow-2xl">
            <div className="pd-catalog-hero__grid !opacity-25" aria-hidden="true" />
            <div className="relative space-y-6">
              <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white/15 backdrop-blur-md border border-white/20 text-xs font-bold">
                <PlayDayMark className="w-5 h-5" />
                <span>PlayDay — PlayStation ijarasi va o‘yinlar</span>
              </div>

              <h1 className="text-4xl xl:text-5xl font-extrabold leading-tight tracking-tight">
                {mode === "register"
                  ? "PlayDay klubiga qo‘shiling!"
                  : "Qaytganingiz bilan, geymer!"}
              </h1>

              <p className="text-sm text-white/85 max-w-md leading-relaxed">
                Shaxsiy profilingiz orqali PlayStation 3, 4 va 5 to‘plamlarini tez buyurtma qiling, sevimli o‘yinlaringizni saqlang va buyurtmalar tarixini kuzating.
              </p>
            </div>

            <div className="relative grid grid-cols-1 gap-3 pt-8">
              <div className="rounded-2xl border border-white/20 bg-white/10 backdrop-blur-md p-4 flex items-center gap-3.5">
                <span className="w-10 h-10 rounded-xl bg-white/15 flex items-center justify-center shrink-0">
                  <TruckDeliveryIcon className="w-5 h-5" />
                </span>
                <div>
                  <p className="text-sm font-bold">Toshkent bo‘ylab tekin yetkazib berish</p>
                  <p className="text-xs text-white/75">Barcha konsol modellari uchun yetkazish 0 so‘m</p>
                </div>
              </div>
              <div className="rounded-2xl border border-white/20 bg-white/10 backdrop-blur-md p-4 flex items-center gap-3.5">
                <span className="w-10 h-10 rounded-xl bg-white/15 flex items-center justify-center shrink-0">
                  <GamepadIcon className="w-5 h-5" />
                </span>
                <div>
                  <p className="text-sm font-bold">Barcha PS5 larda GTA 6 mavjud</p>
                  <p className="text-xs text-white/75">76+ o‘yindan tanlang — o‘zimiz yozib beramiz</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Form Panel */}
          <div className="flex items-center justify-center">
            <div className="w-full max-w-md pd-surface-panel !p-6 sm:!p-8 !rounded-[2rem] shadow-2xl space-y-6">
              {/* Segmented Tabs: Kirish | Ro'yxatdan o'tish */}
              <div className="grid grid-cols-2 p-1 rounded-2xl bg-black/5 dark:bg-white/5 border border-black/5 dark:border-white/10">
                <Link
                  href={ROUTES.LOGIN}
                  className={`h-10 rounded-xl text-sm font-bold inline-flex items-center justify-center transition-all ${
                    mode === "login"
                      ? "bg-white dark:bg-white/10 text-[#0070cc] shadow-sm"
                      : "opacity-70 hover:opacity-100"
                  }`}
                >
                  Kirish
                </Link>
                <Link
                  href={ROUTES.REGISTER}
                  className={`h-10 rounded-xl text-sm font-bold inline-flex items-center justify-center transition-all ${
                    mode === "register"
                      ? "bg-white dark:bg-white/10 text-[#0070cc] shadow-sm"
                      : "opacity-70 hover:opacity-100"
                  }`}
                >
                  Ro‘yxatdan o‘tish
                </Link>
              </div>

              <div>
                <h2 className="text-2xl font-extrabold">
                  {mode === "register" ? "Yangi profil yaratish" : "Profilga kirish"}
                </h2>
                <p className="text-xs opacity-70 mt-1">
                  {mode === "register"
                    ? "Tezkor buyurtma berish uchun ma’lumotlaringizni kiriting"
                    : "Buyurtmalar va sevimlilarga kirish uchun ma’lumotlaringizni yozing"}
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                {mode === "register" && (
                  <>
                    {/* Circular Avatar Uploader matching XonBozor */}
                    <div className="flex justify-center">
                      <label className="relative cursor-pointer group">
                        <input
                          type="file"
                          accept="image/*"
                          onChange={handleAvatarChange}
                          className="hidden"
                        />
                        <div className="w-24 h-24 rounded-full border-2 border-dashed border-[#0070cc]/40 bg-[#0070cc]/8 flex flex-col items-center justify-center overflow-hidden transition-colors group-hover:border-[#0070cc]">
                          {avatarUrl ? (
                            <img src={avatarUrl} alt="Avatar" className="w-full h-full object-cover" />
                          ) : (
                            <>
                              <UserProfileIcon className="w-7 h-7 text-[#0070cc]" />
                              <span className="text-[10px] font-bold text-[#0070cc] mt-1">
                                Rasm yuklash
                              </span>
                            </>
                          )}
                        </div>
                      </label>
                    </div>

                    <div>
                      <label htmlFor="reg-name" className="pd-field-label mb-1">
                        To‘liq ismingiz
                      </label>
                      <input
                        id="reg-name"
                        type="text"
                        required
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="Masalan: Sardorbek"
                        className="pd-form-input"
                      />
                    </div>

                    <div>
                      <label htmlFor="reg-phone" className="pd-field-label mb-1">
                        Telefon raqamingiz
                      </label>
                      <input
                        id="reg-phone"
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+998 90 123-45-67"
                        className="pd-form-input"
                      />
                    </div>

                    <div>
                      <label htmlFor="reg-email" className="pd-field-label mb-1">
                        Email pochta (ixtiyoriy)
                      </label>
                      <input
                        id="reg-email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="name@example.com"
                        className="pd-form-input"
                      />
                    </div>
                  </>
                )}

                {mode === "login" && (
                  <div>
                    <label htmlFor="login-id" className="pd-field-label mb-1">
                      Telefon raqam yoki Email
                    </label>
                    <input
                      id="login-id"
                      type="text"
                      required
                      value={identifier}
                      onChange={(e) => setIdentifier(e.target.value)}
                      placeholder="+998 77 355-11-51"
                      className="pd-form-input"
                    />
                  </div>
                )}

                <div>
                  <label htmlFor="auth-pass" className="pd-field-label mb-1">
                    Parol
                  </label>
                  <div className="relative">
                    <input
                      id="auth-pass"
                      type={showPassword ? "text" : "password"}
                      required
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Kamida 4 ta belgi"
                      className="pd-form-input pr-11"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((s) => !s)}
                      aria-label="Parolni ko‘rish"
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-[#64748b] hover:text-[#0070cc] cursor-pointer"
                    >
                      <EyeIcon className="w-4 h-4" off={showPassword} />
                    </button>
                  </div>
                </div>

                {error && (
                  <p className="text-xs font-semibold text-red-600 bg-red-500/10 border border-red-500/25 rounded-xl px-3 py-2">
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  className="psw-primary-button w-full h-12 text-sm font-bold cursor-pointer"
                >
                  {mode === "register" ? "Ro‘yxatdan o‘tish" : "Kirish"}
                </button>
              </form>

              <p className="text-center text-xs opacity-75">
                {mode === "login" ? (
                  <>
                    Akkauntingiz yo‘qmi?{" "}
                    <Link href={ROUTES.REGISTER} className="font-bold text-[#0070cc] hover:underline">
                      Ro‘yxatdan o‘tish
                    </Link>
                  </>
                ) : (
                  <>
                    Akkauntingiz bormi?{" "}
                    <Link href={ROUTES.LOGIN} className="font-bold text-[#0070cc] hover:underline">
                      Kirish
                    </Link>
                  </>
                )}
              </p>

              <div className="flex items-center justify-center gap-2 text-[11px] opacity-65 pt-2 border-t border-black/10 dark:border-white/10">
                <ShieldCheckIcon className="w-3.5 h-3.5 text-[#0070cc]" />
                <span>PlayDay xavfsiz avtorizatsiya tizimi</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
