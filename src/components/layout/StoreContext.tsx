"use client";

import React, { createContext, useCallback, useContext, useEffect, useState } from "react";
import type { ConsoleId, StoreProduct } from "@/types/store";

export interface CartItem {
  product: StoreProduct;
  quantity: number;
}

export interface ConsoleRentalSelection {
  consoleId: ConsoleId;
  consoleName: string;
  image: string;
  durationId: string;
  durationLabel: string;
  basePrice: number;
  bundleId: string;
  bundleTitle: string;
  extraGamepads: number;
  extraGamepadPrice: number;
  totalPrice: number;
}

export interface UserProfile {
  name: string;
  phone: string;
  email: string;
  avatarUrl?: string;
}

export interface RentalOrder {
  id: string;
  createdAt: string;
  consoleName: string;
  bundleTitle: string;
  durationLabel: string;
  extraGamepads: number;
  gameTitles: string[];
  customerPhone: string;
  address: string;
  totalPrice: number;
}

export interface CompatibilityAlert {
  gameId: string;
  message: string;
}

export interface ActionToast {
  id: number;
  title: string;
  subtitle?: string;
  tone: "success" | "info";
}

interface StoreContextValue {
  cart: CartItem[];
  consoleRental: ConsoleRentalSelection | null;
  selectedGames: StoreProduct[];
  favoriteSlugs: string[];
  activeConsole: ConsoleId | null;
  theme: "light" | "dark";
  cartCount: number;
  cartTotal: number;
  user: UserProfile | null;
  orders: RentalOrder[];
  compatibilityAlert: CompatibilityAlert | null;
  actionToast: ActionToast | null;
  recentlyAddedId: string | null;
  isCartOpen: boolean;
  isSearchOpen: boolean;
  isSignInOpen: boolean;
  isFavoritesOpen: boolean;
  userEmail: string | null;
  setCartOpen: (open: boolean) => void;
  setSearchOpen: (open: boolean) => void;
  setSignInOpen: (open: boolean) => void;
  setFavoritesOpen: (open: boolean) => void;
  toggleTheme: () => void;
  selectConsoleRental: (selection: ConsoleRentalSelection, scrollToGames?: boolean) => void;
  updateExtraGamepads: (delta: number) => void;
  clearConsoleRental: () => void;
  addGameToSelection: (product: StoreProduct) => { ok: boolean; reason?: string };
  removeGameFromSelection: (productId: string) => void;
  addToCart: (product: StoreProduct) => void;
  removeFromCart: (productId: string) => void;
  clearCart: () => void;
  toggleFavorite: (slug: string) => void;
  dismissAlert: () => void;
  dismissToast: () => void;
  signIn: (identifier: string, password?: string) => void;
  registerAccount: (profile: UserProfile) => void;
  signOut: () => void;
  submitRentalOrder: (phone: string, address: string) => RentalOrder;
}

const StoreContext = createContext<StoreContextValue | null>(null);

const STORAGE_KEY = "playday_store_v2";

export function formatUzs(amount: number): string {
  return `${amount.toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ")} so‘m`;
}

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [consoleRental, setConsoleRental] = useState<ConsoleRentalSelection | null>(null);
  const [selectedGames, setSelectedGames] = useState<StoreProduct[]>([]);
  const [favoriteSlugs, setFavoriteSlugs] = useState<string[]>(["grand-theft-auto-vi"]);
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const [user, setUser] = useState<UserProfile | null>(null);
  const [orders, setOrders] = useState<RentalOrder[]>([]);
  const [compatibilityAlert, setCompatibilityAlert] = useState<CompatibilityAlert | null>(null);
  const [actionToast, setActionToast] = useState<ActionToast | null>(null);
  const [recentlyAddedId, setRecentlyAddedId] = useState<string | null>(null);
  const [hydrated, setHydrated] = useState(false);

  const [isCartOpen, setCartOpen] = useState(false);
  const [isSearchOpen, setSearchOpen] = useState(false);
  const [isSignInOpen, setSignInOpen] = useState(false);
  const [isFavoritesOpen, setFavoritesOpen] = useState(false);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed.theme === "dark" || parsed.theme === "light") setTheme(parsed.theme);
        if (Array.isArray(parsed.favoriteSlugs)) setFavoriteSlugs(parsed.favoriteSlugs);
        if (parsed.consoleRental) setConsoleRental(parsed.consoleRental);
        if (Array.isArray(parsed.selectedGames)) setSelectedGames(parsed.selectedGames);
        if (Array.isArray(parsed.cart)) setCart(parsed.cart);
        if (parsed.user) setUser(parsed.user);
        if (Array.isArray(parsed.orders)) setOrders(parsed.orders);
      }
    } catch {
      // Ignore malformed storage
    } finally {
      setHydrated(true);
    }
  }, []);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          theme,
          favoriteSlugs,
          consoleRental,
          selectedGames,
          cart,
          user,
          orders,
        }),
      );
    } catch {
      // Ignore quota errors
    }
  }, [hydrated, theme, favoriteSlugs, consoleRental, selectedGames, cart, user, orders]);

  useEffect(() => {
    if (!compatibilityAlert) return;
    const t = window.setTimeout(() => setCompatibilityAlert(null), 5000);
    return () => window.clearTimeout(t);
  }, [compatibilityAlert]);

  useEffect(() => {
    if (!actionToast) return;
    const t = window.setTimeout(() => setActionToast(null), 3200);
    return () => window.clearTimeout(t);
  }, [actionToast]);

  const activeConsole: ConsoleId | null = consoleRental?.consoleId ?? null;

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  }, []);

  const triggerToast = useCallback((title: string, subtitle?: string, tone: "success" | "info" = "success") => {
    setActionToast({ id: Date.now(), title, subtitle, tone });
  }, []);

  const selectConsoleRental = useCallback(
    (selection: ConsoleRentalSelection, scrollToGames = true) => {
      setConsoleRental(selection);
      setCompatibilityAlert(null);
      setSelectedGames((prev) => prev.filter((g) => g.platforms.includes(selection.consoleId)));
      triggerToast(
        `${selection.consoleName} savatga qo‘shildi`,
        `${selection.bundleTitle} • ${selection.durationLabel} (${formatUzs(selection.totalPrice)})`,
      );
      if (scrollToGames && typeof document !== "undefined") {
        const target = document.getElementById("games-section");
        if (target) {
          window.setTimeout(() => {
            target.scrollIntoView({ behavior: "smooth", block: "start" });
          }, 120);
        }
      }
    },
    [triggerToast],
  );

  const updateExtraGamepads = useCallback((delta: number) => {
    setConsoleRental((prev) => {
      if (!prev) return null;
      const nextCount = Math.max(0, Math.min(4, prev.extraGamepads + delta));
      return {
        ...prev,
        extraGamepads: nextCount,
        totalPrice: prev.basePrice + nextCount * prev.extraGamepadPrice,
      };
    });
  }, []);

  const clearConsoleRental = useCallback(() => {
    setConsoleRental(null);
  }, []);

  const addGameToSelection = useCallback(
    (product: StoreProduct): { ok: boolean; reason?: string } => {
      if (!consoleRental) {
        const message =
          "Avval PlayStation 3, PlayStation 4 yoki PlayStation 5 pristavkasini tanlang.";
        setCompatibilityAlert({ gameId: product.id, message });
        return { ok: false, reason: message };
      }

      if (!product.platforms.includes(consoleRental.consoleId)) {
        const message =
          "Afsuski, sizning PlayStation modelingiz ushbu o‘yin uchun moslashtirilmagan.";
        setCompatibilityAlert({ gameId: product.id, message });
        return { ok: false, reason: message };
      }

      setCompatibilityAlert(null);
      const alreadyExists = selectedGames.some((g) => g.id === product.id);
      if (alreadyExists) {
        setSelectedGames((prev) => prev.filter((g) => g.id !== product.id));
        triggerToast(`${product.title} ro‘yxatdan olindi`, undefined, "info");
      } else {
        setSelectedGames((prev) => [...prev, product]);
        setRecentlyAddedId(product.id);
        window.setTimeout(() => setRecentlyAddedId(null), 900);
        triggerToast(
          `${product.title} qo‘shildi`,
          `${consoleRental.consoleName} ga yozib beriladi`,
        );
      }
      return { ok: true };
    },
    [consoleRental, selectedGames, triggerToast],
  );

  const removeGameFromSelection = useCallback((productId: string) => {
    setSelectedGames((prev) => prev.filter((item) => item.id !== productId));
  }, []);

  const addToCart = useCallback(
    (product: StoreProduct) => {
      addGameToSelection(product);
    },
    [addGameToSelection],
  );

  const removeFromCart = useCallback((productId: string) => {
    setCart((prev) => prev.filter((item) => item.product.id !== productId));
  }, []);

  const clearCart = useCallback(() => {
    setCart([]);
    setConsoleRental(null);
    setSelectedGames([]);
  }, []);

  const toggleFavorite = useCallback((slug: string) => {
    setFavoriteSlugs((prev) =>
      prev.includes(slug) ? prev.filter((s) => s !== slug) : [...prev, slug],
    );
  }, []);

  const dismissAlert = useCallback(() => setCompatibilityAlert(null), []);
  const dismissToast = useCallback(() => setActionToast(null), []);

  const signIn = useCallback(
    (identifier: string) => {
      const clean = identifier.trim();
      const isPhone = /^[+\d\s()-]+$/.test(clean);
      setUser({
        name: isPhone ? "PlayDay Mijoz" : clean.split("@")[0],
        phone: isPhone ? clean : "+998 77 355-11-51",
        email: clean.includes("@") ? clean : "mijoz@playday.uz",
      });
      setSignInOpen(false);
      triggerToast("Xush kelibsiz!", "PlayDay profilingizga kirdingiz");
    },
    [triggerToast],
  );

  const registerAccount = useCallback(
    (profile: UserProfile) => {
      setUser(profile);
      triggerToast("Ro‘yxatdan o‘tish yakunlandi!", `Salom, ${profile.name}`);
    },
    [triggerToast],
  );

  const signOut = useCallback(() => {
    setUser(null);
    triggerToast("Profildan chiqildi", undefined, "info");
  }, [triggerToast]);

  const submitRentalOrder = useCallback(
    (phone: string, address: string): RentalOrder => {
      const order: RentalOrder = {
        id: `PD-${Math.floor(100000 + Math.random() * 900000)}`,
        createdAt: new Date().toLocaleString("uz-UZ"),
        consoleName: consoleRental?.consoleName ?? "Tanlangan o‘yinlar to‘plami",
        bundleTitle: consoleRental?.bundleTitle ?? "Maxsus buyurtma",
        durationLabel: consoleRental?.durationLabel ?? "1 sutka",
        extraGamepads: consoleRental?.extraGamepads ?? 0,
        gameTitles: selectedGames.map((g) => g.title),
        customerPhone: phone,
        address,
        totalPrice: consoleRental?.totalPrice ?? 0,
      };
      setOrders((prev) => [order, ...prev]);
      clearCart();
      triggerToast(`Buyurtma #${order.id} qabul qilindi!`, "Operatorimiz tez orada bog‘lanadi");
      return order;
    },
    [consoleRental, selectedGames, clearCart, triggerToast],
  );

  const cartCount =
    (consoleRental ? 1 : 0) + selectedGames.length + cart.reduce((s, i) => s + i.quantity, 0);
  const cartTotal =
    (consoleRental ? consoleRental.totalPrice : 0) +
    cart.reduce((sum, item) => sum + item.product.priceNumeric * item.quantity, 0);

  return (
    <StoreContext.Provider
      value={{
        cart,
        consoleRental,
        selectedGames,
        favoriteSlugs,
        activeConsole,
        theme,
        cartCount,
        cartTotal,
        user,
        orders,
        compatibilityAlert,
        actionToast,
        recentlyAddedId,
        isCartOpen,
        isSearchOpen,
        isSignInOpen,
        isFavoritesOpen,
        userEmail: user?.email ?? null,
        setCartOpen,
        setSearchOpen,
        setSignInOpen,
        setFavoritesOpen,
        toggleTheme,
        selectConsoleRental,
        updateExtraGamepads,
        clearConsoleRental,
        addGameToSelection,
        removeGameFromSelection,
        addToCart,
        removeFromCart,
        clearCart,
        toggleFavorite,
        dismissAlert,
        dismissToast,
        signIn,
        registerAccount,
        signOut,
        submitRentalOrder,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error("useStore must be used inside StoreProvider");
  return ctx;
}
