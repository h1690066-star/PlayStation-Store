export const ROUTES = {
  HOME: "/",
  LATEST: "/en-us/pages/latest",
  CATALOG: "/catalog",
  BROWSE: "/en-us/pages/browse",
  COLLECTIONS: "/en-us/pages/collections",
  DEALS: "/en-us/pages/deals",
  SUBSCRIPTIONS: "/en-us/pages/subscriptions",
  LIKES: "/likes",
  CART: "/cart",
  LOGIN: "/login",
  REGISTER: "/register",
  PROFILE: "/profile",
} as const;

export const STORE_SUBNAV_TABS = [
  { id: "latest", label: "Asosiy", href: ROUTES.LATEST },
  { id: "consoles", label: "Konsollar", href: `${ROUTES.LATEST}#consoles` },
  { id: "catalog", label: "O‘yinlar", href: ROUTES.CATALOG },
  { id: "collections", label: "To‘plamlar #1–#7", href: ROUTES.COLLECTIONS },
  { id: "likes", label: "Sevimlilar", href: ROUTES.LIKES },
] as const;
