export type PlatformTag = "PS5" | "PS4" | "PS3";

export type ConsoleId = "PS3" | "PS4" | "PS5";

export type UpsellType = "PS_PLUS" | "EA_ACCESS";

export interface ServiceUpsell {
  type: UpsellType;
  text: string;
}

export interface StoreProduct {
  id: string;
  slug: string;
  title: string;
  image: string;
  href: string;
  price: string;
  priceNumeric: number;
  originalPrice?: string;
  discountBadge?: string;
  productType?: string;
  platforms: PlatformTag[];
  bundleIds?: string[];
  isVip?: boolean;
  hasGta6Badge?: boolean;
  releaseYear?: number;
  upsell?: ServiceUpsell;
  publisher?: string;
  releaseDate?: string;
  genre?: string;
  description?: string;
}

export interface ConsoleDurationTier {
  id: string;
  label: string;
  price: number;
  priceLabel: string;
  note?: string;
}

export interface ConsoleRentalOption {
  id: ConsoleId;
  name: string;
  shortName: string;
  image: string;
  tagline: string;
  deliveryText: string;
  includesGta6: boolean;
  extraGamepadPrice: number;
  pickupPrice?: number;
  durations: ConsoleDurationTier[];
  highlights: string[];
}

export interface ConsoleBundle {
  id: string;
  number: number;
  consoleId: ConsoleId;
  title: string;
  subtitle: string;
  summary: string;
  games: string[];
  gameSlugs: string[];
  pricingSummary: string;
  extraNote: string;
}

export interface SpotlightTile {
  id: string;
  title: string;
  image: string;
  href: string;
  slug: string;
}

export interface CategoryTile {
  id: string;
  title: string;
  image: string;
  href: string;
  filterKey: string;
}

export interface HeroBannerData {
  id: string;
  heading: string;
  subtitle: string;
  ctaLabel: string;
  ctaHref: string;
  backgroundImage: string;
  primaryArt?: string;
  primaryArtAlt?: string;
  gameLogo?: string;
  gameLogoAlt?: string;
  fullBleedBanner?: boolean;
  badgeText?: string;
}

export interface PrimaryNavItem {
  id: string;
  label: string;
  items: Array<{ label: string; href: string }>;
  footerLinks: Array<{ label: string; href: string }>;
}
