import type {
  CategoryTile,
  ConsoleBundle,
  ConsoleRentalOption,
  HeroBannerData,
  PlatformTag,
  PrimaryNavItem,
  SpotlightTile,
  StoreProduct,
} from "@/types/store";

export const PLAYDAY_CONTACT = {
  brand: "PlayDay",
  city: "Toshkent",
  deliveryLabel: "Yetkazib berish bepul",
  phones: [
    { display: "+998 77 355-11-51", href: "tel:+998773551151" },
    { display: "+998 99 795-85-85", href: "tel:+998997958585" },
  ],
  instagramUrl: "https://www.instagram.com/",
  telegramUrl: "https://t.me/",
} as const;

export const PRIMARY_NAV_ITEMS: PrimaryNavItem[] = [
  {
    id: "consoles",
    label: "Konsollar",
    items: [
      { label: "PlayStation 5 (GTA 6 bor)", href: "/en-us/pages/latest#consoles" },
      { label: "PlayStation 4 (Oflayn)", href: "/en-us/pages/latest#consoles" },
      { label: "PlayStation 3 (Klassika)", href: "/en-us/pages/latest#consoles" },
      { label: "Qo‘shimcha geympadlar", href: "/en-us/pages/deals" },
    ],
    footerLinks: [
      { label: "Bepul yetkazib berish", href: "/en-us/pages/deals" },
      { label: "Barcha o‘yinlar", href: "/en-us/pages/browse" },
    ],
  },
  {
    id: "games",
    label: "Games",
    items: [
      { label: "Barcha o‘yinlar katalogi", href: "/en-us/pages/browse" },
      { label: "VIP Mashhur o‘yinlar", href: "/en-us/pages/browse?category=vip" },
      { label: "PlayStation 5 o‘yinlari", href: "/en-us/pages/browse?category=ps5" },
      { label: "PlayStation 4 o‘yinlari", href: "/en-us/pages/browse?category=ps4" },
      { label: "PlayStation 3 o‘yinlari", href: "/en-us/pages/browse?category=ps3" },
    ],
    footerLinks: [
      { label: "GTA 6 — Endi PlayDay’da", href: "/en-us/game/grand-theft-auto-vi" },
      { label: "To‘plamlar (#1–#7)", href: "/en-us/pages/collections" },
    ],
  },
  {
    id: "bundles",
    label: "To‘plamlar #1–#7",
    items: [
      { label: "PS5 Oflayn (#1 — #7)", href: "/en-us/pages/collections?console=PS5" },
      { label: "PS4 Oflayn (#1 — #3)", href: "/en-us/pages/collections?console=PS4" },
      { label: "PS3 Oflayn (#1 — #2)", href: "/en-us/pages/collections?console=PS3" },
    ],
    footerLinks: [{ label: "O‘zingizga mos to‘plamni tanlang", href: "/en-us/pages/collections" }],
  },
  {
    id: "delivery",
    label: "Yetkazib berish",
    items: [
      { label: "Toshkent bo‘ylab bepul dostavka", href: "/en-us/pages/deals" },
      { label: "O‘zi olib ketish (130 000 so‘m)", href: "/en-us/pages/deals" },
    ],
    footerLinks: [{ label: "+998 77 355-11-51", href: "tel:+998773551151" }],
  },
  {
    id: "support",
    label: "Aloqa",
    items: [
      { label: "Qo‘ng‘iroq: +998 77 355-11-51", href: "tel:+998773551151" },
      { label: "Qo‘ng‘iroq: +998 99 795-85-85", href: "tel:+998997958585" },
    ],
    footerLinks: [{ label: "Savol-javob & Shartlar", href: "/en-us/pages/subscriptions" }],
  },
];

export const BLACK_FRIDAY_HERO: HeroBannerData = {
  id: "gta6-playday",
  heading: "GTA 6 — Endi PlayDay’da",
  subtitle:
    "Barcha PlayStation 5 konsollarida GTA 6 o‘rnatilgan • Toshkent bo‘ylab yetkazib berish mutlaqo bepul",
  ctaLabel: "PlayStation tanlash",
  ctaHref: "#consoles",
  backgroundImage: "/images/hero/gta6-playday-banner.jpg",
  fullBleedBanner: true,
  badgeText: "Barcha PS5 larda GTA 6 bor • Dostavka bepul",
};

export const PS_PLUS_HERO: HeroBannerData = {
  id: "ps-plus",
  heading: "PlayDay Oflayn To‘plamlari",
  subtitle:
    "PS3, PS4 va PS5 pristavkalari 1, 2 va 3 kunlik ijaraga — tanlagan o‘yiningizni yozib beramiz.",
  ctaLabel: "To‘plamlarni ko‘rish",
  ctaHref: "/en-us/pages/collections",
  backgroundImage: "/images/hero/psplus-bg.png",
  primaryArt: "/images/hero/psplus-art.png",
  primaryArtAlt: "PlayStation o‘yin to‘plamlari",
  gameLogo: "/images/hero/psplus-logo.png",
  gameLogoAlt: "PlayDay to‘plamlar",
};

export const CONSOLE_RENTAL_OPTIONS: ConsoleRentalOption[] = [
  {
    id: "PS3",
    name: "PlayStation 3",
    shortName: "PS3",
    image: "/consol/PlayStation 3.jfif",
    tagline: "Klassik hitlar, futbol va nostalgik o‘yinlar to‘plami (#1, #2)",
    deliveryText: "Yetkazib berish bepul",
    includesGta6: false,
    extraGamepadPrice: 10000,
    durations: [
      { id: "ps3-3d", label: "3 sutkaga", price: 80000, priceLabel: "80 000 so‘m" },
      { id: "ps3-2d", label: "2 sutkaga", price: 100000, priceLabel: "100 000 so‘m" },
      { id: "ps3-1d", label: "1 sutkaga", price: 120000, priceLabel: "120 000 so‘m" },
    ],
    highlights: [
      "Oflayn to‘plamlar: #1 va #2",
      "Qo‘shimcha geympad: +10 000 so‘m",
      "GTA 5, PES 13/18/21, MK9, Blur",
    ],
  },
  {
    id: "PS4",
    name: "PlayStation 4",
    shortName: "PS4",
    image: "/consol/PlayStation 4.jfif",
    tagline: "Syujetli eksklyuzivlar, FIFA 24/25, UFC 4 va poygalar (#1–#3)",
    deliveryText: "Yetkazib berish kiradi (Bepul)",
    includesGta6: false,
    extraGamepadPrice: 20000,
    pickupPrice: 130000,
    durations: [
      { id: "ps4-3d", label: "3 kunga", price: 120000, priceLabel: "120 000 so‘m" },
      { id: "ps4-2d", label: "2 kunga", price: 130000, priceLabel: "130 000 so‘m" },
      { id: "ps4-1d", label: "1 kunga", price: 160000, priceLabel: "160 000 so‘m" },
      { id: "ps4-pickup", label: "O‘zi olib ketish", price: 130000, priceLabel: "130 000 so‘m" },
    ],
    highlights: [
      "Oflayn to‘plamlar: #1, #2 va #3",
      "RDR2, Miles Morales, TLOU 2, Ghost of Tsushima",
      "Yetkazib berish bepul • O‘zi olib ketish 130 000",
    ],
  },
  {
    id: "PS5",
    name: "PlayStation 5",
    shortName: "PS5",
    image: "/consol/PlayStation 5.jfif",
    tagline: "Barcha PS5 konsollarida GTA 6 bor! Eng top blokbasterlar (#1–#7)",
    deliveryText: "Yetkazib berish bepul • GTA 6 mavjud",
    includesGta6: true,
    extraGamepadPrice: 30000,
    durations: [
      { id: "ps5-3d", label: "3 kunga", price: 180000, priceLabel: "180 000 so‘m" },
      { id: "ps5-2d", label: "2 kunga", price: 200000, priceLabel: "200 000 so‘m" },
      { id: "ps5-1d", label: "1 kunga", price: 220000, priceLabel: "220 000 so‘m" },
    ],
    highlights: [
      "Barcha PS5 larda GTA 6 bor",
      "Qo‘shimcha geympad: +30 000 so‘m",
      "Oflayn to‘plamlar: #1 dan #7 gacha",
    ],
  },
];

export const CONSOLE_BUNDLES: ConsoleBundle[] = [
  {
    id: "ps3-1",
    number: 1,
    consoleId: "PS3",
    title: "PS3 (oflayn) #1",
    subtitle: "O‘tgan avlodning eng sara afsonaviy to‘plami",
    summary:
      "O‘tgan avlodning eng sara o‘yinlarini qayta eslab, kechani nostalgik kayfiyatda o‘tkazishni istaganlar uchun ajoyib to‘plam. Jangovar o‘yinlar, poygalar va sport shoh asarlari jamlangan.",
    games: [
      "Blur",
      "UFC 3",
      "Tekken 6",
      "PES 18",
      "PES 13",
      "NFS Rivals",
      "MK9 to‘liq nashri",
      "Minecraft",
      "Mafia 2",
      "GTA 5",
      "FIFA 19",
      "Call of Duty Advanced Warfare",
      "Assassin’s Creed",
      "Army of Two",
    ],
    gameSlugs: [
      "blur",
      "ufc-3",
      "tekken-6",
      "pes-18",
      "pes-13",
      "nfs-rivals",
      "mk9",
      "minecraft",
      "mafia-2",
      "gta-5",
      "fifa-19",
      "cod-aw",
      "assassins-creed",
      "army-of-two",
    ],
    pricingSummary: "3 sutka — 80 000 • 2 sutka — 100 000 • 1 sutka — 120 000",
    extraNote: "Yetkazib berish bilan • Qo‘shimcha geympad: +10 000",
  },
  {
    id: "ps3-2",
    number: 2,
    consoleId: "PS3",
    title: "PS3 (oflayn) #2",
    subtitle: "Futbol muxlislari, poyga va jangovar o‘yinlar",
    summary:
      "Futbol muxlislari, poyga va jangovar o‘yinlar ishqibozlari uchun juda qulay. Afsonaviy PES, mashhur NFS va PlayStation’ning klassik hit o‘yinlari — kechki dam olish uchun ajoyib tanlov.",
    games: [
      "PES 21",
      "PES 13",
      "NFS Most Wanted",
      "MK9 to‘liq nashri",
      "Minecraft",
      "GTA 5",
      "Fight Night",
      "FIFA Street",
      "FIFA 19",
      "Blur",
    ],
    gameSlugs: [
      "pes-21",
      "pes-13",
      "nfs-most-wanted",
      "mk9",
      "minecraft",
      "gta-5",
      "fight-night",
      "fifa-street",
      "fifa-19",
      "blur",
    ],
    pricingSummary: "3 sutka — 80 000 • 2 sutka — 100 000 • 1 sutka — 120 000",
    extraNote: "Yetkazib berish bilan • Qo‘shimcha geympad: +10 000",
  },
  {
    id: "ps4-1",
    number: 1,
    consoleId: "PS4",
    title: "PS4 (oflayn) #1",
    subtitle: "RDR2 dan Spider-Man gacha — barcha uchun klassik xitlar",
    summary:
      "Klassikani eslash va maksimal darajada his-tuyg‘ularga ega bo‘lishni istaganlar uchun eng yaxshi tanlov. Bolalar, kattalar va do‘stlar davrasiga mos keladi.",
    games: [
      "Crash Bandicoot",
      "Crash Nitro",
      "Mafia 3",
      "FIFA 25",
      "GTA 5",
      "MK11",
      "RDR2",
      "eFootball 2021",
      "NFS Payback",
      "Just Cause 3",
      "Assassin’s Creed Odyssey",
      "O‘rgimchak odam: Miles Morales",
      "UFC 4",
      "Unravel Two",
      "COD Modern Warfare 2",
    ],
    gameSlugs: [
      "crash-bandicoot",
      "crash-nitro",
      "mafia-3",
      "fifa-25",
      "gta-5",
      "mk11",
      "rdr2",
      "pes-21",
      "nfs-payback",
      "just-cause-3",
      "ac-odyssey",
      "miles-morales",
      "ufc-4",
      "unravel-two",
      "cod-mw2",
    ],
    pricingSummary: "3 kun — 120 000 • 2 kun — 130 000 • 1 kun — 160 000",
    extraNote: "Yetkazib berish kiradi • O‘zi olib ketish — 130 000",
  },
  {
    id: "ps4-2",
    number: 2,
    consoleId: "PS4",
    title: "PS4 (oflayn) #2",
    subtitle: "Ulkan dunyolar va PlayStation eksklyuzivlari",
    summary:
      "Haqiqiy sarguzasht: ulkan dunyolar, shuter o‘yinlar, poygalar, sport o‘yinlari va PlayStation’ning eng sara eksklyuzivlari. Syujet, ekshn va hamkorlikdagi o‘yinlar uchun juda mos.",
    games: [
      "Assassin’s Creed Valhalla",
      "Crash Nitro",
      "FIFA 24",
      "GTA 5",
      "Atomic Heart",
      "O‘rgimchak odam: Miles Morales",
      "Minecraft",
      "The Last of Us 2",
      "MK11",
      "PES 21",
      "NFS Heat",
      "Star Wars Fallen Order",
      "UFC 4",
      "Death Stranding",
      "Ghost of Tsushima",
      "Days Gone",
    ],
    gameSlugs: [
      "ac-valhalla",
      "crash-nitro",
      "fifa-24",
      "gta-5",
      "atomic-heart",
      "miles-morales",
      "minecraft",
      "the-last-of-us-2",
      "mk11",
      "pes-21",
      "nfs-heat",
      "star-wars-fallen-order",
      "ufc-4",
      "death-stranding",
      "ghost-of-tsushima",
      "days-gone",
    ],
    pricingSummary: "3 kun — 120 000 • 2 kun — 130 000 • 1 kun — 160 000",
    extraNote: "Yetkazib berish kiradi • O‘zi olib ketish — 130 000",
  },
  {
    id: "ps4-3",
    number: 3,
    consoleId: "PS4",
    title: "PS4 (oflayn) #3",
    subtitle: "Mafia’dan Hitman’gacha, Metro’dan Witcher’gacha",
    summary:
      "Katta syujetlar, poygalar, jang o‘yinlari va sarguzashtlar — xilma-xillikni sevuvchilar uchun yaratilgan eng sara xitlar jamlanmasi.",
    games: [
      "Borderlands 3",
      "Hitman",
      "FIFA 25",
      "GTA 5",
      "Mafia 2",
      "Mafia 1",
      "Mafia 3",
      "Metro Exodus",
      "MK11",
      "MK XL",
      "NFS Heat",
      "Star Wars Squadrons",
      "UFC 4",
      "NFS Payback",
      "Rise of the Tomb Raider",
      "Shadow of the Tomb Raider",
      "The Witcher 3",
    ],
    gameSlugs: [
      "borderlands-3",
      "hitman",
      "fifa-25",
      "gta-5",
      "mafia-2",
      "mafia-1",
      "mafia-3",
      "metro-exodus",
      "mk11",
      "mk-xl",
      "nfs-heat",
      "star-wars-squadrons",
      "ufc-4",
      "nfs-payback",
      "rise-tomb-raider",
      "shadow-tomb-raider",
      "witcher-3",
    ],
    pricingSummary: "3 kun — 120 000 • 2 kun — 130 000 • 1 kun — 160 000",
    extraNote: "Yetkazib berish kiradi • O‘zi olib ketish — 130 000",
  },
  {
    id: "ps5-1",
    number: 1,
    consoleId: "PS5",
    title: "PS5 (oflayn) #1",
    subtitle: "GTA 6 + Hogwarts Legacy, Spider-Man 2, God of War",
    summary:
      "PS5 da eng zo‘r o‘yinlar bilan maksimal zavq: GTA 6, sarguzashtlar, sehr-jodu, jang o‘yinlari, blokbasterlar va geyming afsonalari — barchasi bitta konsolda.",
    games: [
      "GTA 6",
      "Hogwarts Legacy",
      "MK1",
      "God of War",
      "Spider-Man 2",
      "FIFA 25",
      "GTA 5",
      "Tomb Raider (3 qism)",
      "UFC 5",
      "Mafia (ikki qism)",
      "Astro‘s Playroom",
    ],
    gameSlugs: [
      "grand-theft-auto-vi",
      "hogwarts-legacy",
      "mk1",
      "god-of-war",
      "spider-man-2",
      "fifa-25",
      "gta-5",
      "tomb-raider-definitive",
      "rise-tomb-raider",
      "shadow-tomb-raider",
      "ufc-5",
      "mafia-1",
      "mafia-2",
      "astros-playroom",
    ],
    pricingSummary: "3 kun — 180 000 • 2 kun — 200 000 • 1 kun — 220 000",
    extraNote: "Barcha PS5 larda GTA 6 bor • Yetkazib berish bepul • Geympad +30 000",
  },
  {
    id: "ps5-2",
    number: 2,
    consoleId: "PS5",
    title: "PS5 (oflayn) #2",
    subtitle: "GTA 6 + Jamoaviy Co-Op, COD MW va poygalar",
    summary:
      "Jamoaviy o‘yin, poygalar, otishmalar va sarguzashtlar — yolg‘iz yoki do‘stlar bilan ajoyib kechani o‘tkazish uchun barcha imkoniyatlar + GTA 6.",
    games: [
      "GTA 6",
      "It Takes Two",
      "Call of Duty MW",
      "FIFA 25",
      "Crash Nitro",
      "GTA 5",
      "Battlefield V",
      "NFS Heat",
      "Crash Bandicoot",
      "MK11",
      "UFC 5",
      "A Way Out",
      "Starlit Kart Racing",
    ],
    gameSlugs: [
      "grand-theft-auto-vi",
      "it-takes-two",
      "cod-mw3",
      "fifa-25",
      "crash-nitro",
      "gta-5",
      "battlefield-v",
      "nfs-heat",
      "crash-bandicoot",
      "mk11",
      "ufc-5",
      "a-way-out",
      "starlit-kart-racing",
    ],
    pricingSummary: "3 kun — 180 000 • 2 kun — 200 000 • 1 kun — 220 000",
    extraNote: "Barcha PS5 larda GTA 6 bor • Yetkazib berish bepul • Geympad +30 000",
  },
  {
    id: "ps5-3",
    number: 3,
    consoleId: "PS5",
    title: "PS5 (oflayn) #3",
    subtitle: "GTA 6 + Cyberpunk 2077, RDR2, UFC 5 va Hitman",
    summary:
      "Syujet, harakat va tezlikni sevuvchilar uchun: GTA 6 va Cyberpunk’dan RDR2 gacha keng olamlar, qizg‘in janglar va ajralmas hitlar.",
    games: [
      "GTA 6",
      "GTA 5",
      "Cyberpunk 2077",
      "FIFA 24",
      "UFC 4",
      "MK11",
      "Hitman",
      "NFS Heat",
      "Project Cars",
      "RDR2",
      "UFC 5",
      "Duck Race",
      "FIFA 25",
    ],
    gameSlugs: [
      "grand-theft-auto-vi",
      "gta-5",
      "cyber-2077",
      "fifa-24",
      "ufc-4",
      "mk11",
      "hitman",
      "nfs-heat",
      "project-cars",
      "rdr2",
      "ufc-5",
      "duck-race",
      "fifa-25",
    ],
    pricingSummary: "3 kun — 180 000 • 2 kun — 200 000 • 1 kun — 220 000",
    extraNote: "Barcha PS5 larda GTA 6 bor • Yetkazib berish bepul • Geympad +30 000",
  },
  {
    id: "ps5-4",
    number: 4,
    consoleId: "PS5",
    title: "PS5 (oflayn) #4",
    subtitle: "GTA 6 + FIFA 26, E-Football 26, MK1, Witcher 3",
    summary:
      "Sport o‘yinlari, otishmalar, poygalar va sarguzashtlar — bolalarga ham, kattalarga ham, kompaniyalarga ham mos mukammal universal to‘plam + GTA 6.",
    games: [
      "GTA 6",
      "FIFA 26",
      "FIFA 25",
      "E-Football 26",
      "MK1",
      "Metro Exodus",
      "Mafia 3",
      "Borderlands 3",
      "Mafia Definitive Edition",
      "Witcher 3",
      "UFC 4",
      "NFS Payback",
      "Tomb Raider Shadow",
      "WRC 5",
      "A Way Out",
      "Tomb Raider Definitive",
    ],
    gameSlugs: [
      "grand-theft-auto-vi",
      "fifa-26",
      "fifa-25",
      "efootball",
      "mk1",
      "metro-exodus",
      "mafia-3",
      "borderlands-3",
      "mafia-1",
      "witcher-3",
      "ufc-4",
      "nfs-payback",
      "shadow-tomb-raider",
      "wrc-5",
      "a-way-out",
      "tomb-raider-definitive",
    ],
    pricingSummary: "3 kun — 180 000 • 2 kun — 200 000 • 1 kun — 220 000",
    extraNote: "Barcha PS5 larda GTA 6 bor • Yetkazib berish bepul • Geympad +30 000",
  },
  {
    id: "ps5-5",
    number: 5,
    consoleId: "PS5",
    title: "PS5 (oflayn) #5",
    subtitle: "GTA 6 + Mafia (1-2-3), MK1, Silent Hill, UFC 5",
    summary:
      "Crash klassikasidan tortib Mafia blokbasterlari va GTA 6 gacha — kechqurun yoki dam olish kunlarida hordiq chiqarish uchun ideal variant.",
    games: [
      "GTA 6",
      "Crash Bandicoot",
      "Crash Nitro",
      "FIFA 25",
      "E-Football 25",
      "GTA 5",
      "Mafia (1-2-3)",
      "MK1",
      "UFC 5",
      "Metro Exodus",
      "Silent Hill: Short Message",
      "Sniper Elite 4",
    ],
    gameSlugs: [
      "grand-theft-auto-vi",
      "crash-bandicoot",
      "crash-nitro",
      "fifa-25",
      "efootball",
      "gta-5",
      "mafia-1",
      "mafia-2",
      "mafia-3",
      "mk1",
      "ufc-5",
      "metro-exodus",
      "silent-hill-short-message",
      "sniper-elite-4",
    ],
    pricingSummary: "3 kun — 180 000 • 2 kun — 200 000 • 1 kun — 220 000",
    extraNote: "Barcha PS5 larda GTA 6 bor • Yetkazib berish bepul • Geympad +30 000",
  },
  {
    id: "ps5-6",
    number: 6,
    consoleId: "PS5",
    title: "PS5 (oflayn) #6",
    subtitle: "GTA 6 + FIFA 26, Tekken 7, Far Cry 6, Watch Dogs Legion",
    summary:
      "Ekshen, sarguzashtlar, jang o‘yinlari, poygalar va hamkorlikdagi o‘yinlar — yakkama-yakka o‘yin uchun ham, guruh bo‘lib o‘ynash uchun ham mos + GTA 6.",
    games: [
      "GTA 6",
      "MK11",
      "Far Cry 6",
      "GTA 5",
      "FIFA 26",
      "UFC 5",
      "Tekken 7",
      "Watch Dogs Legion",
      "E-Football 26",
      "UFC 4",
      "Vedmak 3",
      "Dying Light",
      "A Way Out",
      "Unravel Two",
      "Starlit Adventures",
      "Duck Race",
    ],
    gameSlugs: [
      "grand-theft-auto-vi",
      "mk11",
      "far-cry-6",
      "gta-5",
      "fifa-26",
      "ufc-5",
      "tekken-7",
      "watch-dogs-legion",
      "efootball",
      "ufc-4",
      "witcher-3",
      "dying-light",
      "a-way-out",
      "unravel-two",
      "starlit-adventures",
      "duck-race",
    ],
    pricingSummary: "3 kun — 180 000 • 2 kun — 200 000 • 1 kun — 220 000",
    extraNote: "Barcha PS5 larda GTA 6 bor • Yetkazib berish bepul • Geympad +30 000",
  },
  {
    id: "ps5-7",
    number: 7,
    consoleId: "PS5",
    title: "PS5 (oflayn) #7",
    subtitle: "GTA 6 + Battlefield V, Far Cry 6, Doom, Dying Light",
    summary:
      "Hardkor, sarguzashtlar va sport — hayajonni yaxshi ko‘radiganlar uchun Battlefield’dan Far Cry va GTA 6 gacha mazmunli kecha jamlanmasi.",
    games: [
      "GTA 6",
      "GTA 5",
      "Battlefield V",
      "Far Cry 6",
      "UFC 5",
      "MK11",
      "Doom",
      "Watch Dogs Legion",
      "Vedmak 3",
      "Dying Light",
      "A Way Out",
      "Duck Race",
      "FIFA 25",
      "Unravel Two",
      "Starlit Adventures",
    ],
    gameSlugs: [
      "grand-theft-auto-vi",
      "gta-5",
      "battlefield-v",
      "far-cry-6",
      "ufc-5",
      "mk11",
      "doom",
      "watch-dogs-legion",
      "witcher-3",
      "dying-light",
      "a-way-out",
      "duck-race",
      "fifa-25",
      "unravel-two",
      "starlit-adventures",
    ],
    pricingSummary: "3 kun — 180 000 • 2 kun — 200 000 • 1 kun — 220 000",
    extraNote: "Barcha PS5 larda GTA 6 bor • Yetkazib berish bepul • Geympad +30 000",
  },
];

interface RawGameSeed {
  slug: string;
  title: string;
  image: string;
  genre: string;
  publisher: string;
  releaseYear: number;
  description: string;
  isVip?: boolean;
  price?: string;
}

const RAW_GAMES: RawGameSeed[] = [
  {
    slug: "grand-theft-auto-vi",
    title: "Grand Theft Auto VI (GTA 6)",
    image: "/games/gta-6.png",
    genre: "Action • Open World",
    publisher: "Rockstar Games",
    releaseYear: 2026,
    isVip: true,
    description:
      "Barcha PlayStation 5 konsollarida mavjud! Vice City va Leonida shtatidagi eng katta, zamonaviy va shov-shuvli ochiq dunyo blokbasteri.",
  },
  {
    slug: "gta-5",
    title: "Grand Theft Auto V (GTA 5)",
    image: "/games/gta-5.png",
    genre: "Action • Adventure",
    publisher: "Rockstar Games",
    releaseYear: 2013,
    isVip: true,
    description:
      "Los Santos bo‘ylab Maykl, Franklin va Trevor bilan unutilmas missiyalar, erkin sayohat va qizg‘in sarguzashtlar.",
  },
  {
    slug: "fifa-26",
    title: "EA SPORTS FC 26 (FIFA 26)",
    image: "/games/fifa-26.png",
    genre: "Sport • Futbol",
    publisher: "EA Sports",
    releaseYear: 2025,
    isVip: true,
    description:
      "Eng yangi mavsum tarkiblari, Chempionlar Ligasi va do‘stlar bilan 2–4 kishilik qiziqarli futbol bahslari.",
  },
  {
    slug: "fifa-25",
    title: "EA SPORTS FC 25 (FIFA 25)",
    image: "/games/fifa-25.png",
    genre: "Sport • Futbol",
    publisher: "EA Sports",
    releaseYear: 2024,
    isVip: true,
    description:
      "Rush 5v5 rejimi, yangilangan taktika va realistik stadion muhiti bilan sevimli futbol simulyatori.",
  },
  {
    slug: "ufc-5",
    title: "EA SPORTS UFC 5",
    image: "/games/ufc-5.png",
    genre: "Jangovar • MMA",
    publisher: "EA Sports",
    releaseYear: 2023,
    isVip: true,
    description:
      "Frostbite dvigatelida realistik zarbalar va oktagon janglari — do‘stlar bilan kechaning eng qizg‘in bahslari uchun.",
  },
  {
    slug: "spider-man-2",
    title: "Marvel's Spider-Man 2",
    image: "/games/spider-man-2.png",
    genre: "Action • Superqahramon",
    publisher: "Sony Interactive Entertainment",
    releaseYear: 2023,
    isVip: true,
    description:
      "Piter Parker va Maylz Morales Nyu-Yorkni Venom va Kravendan himoya qiladi. Faqat PS5 kuchida 4K grafika.",
  },
  {
    slug: "mk1",
    title: "Mortal Kombat 1",
    image: "/games/mk1.png",
    genre: "Jangovar • Fayting",
    publisher: "Warner Bros. Interactive",
    releaseYear: 2023,
    isVip: true,
    description:
      "Qayta tug‘ilgan Mortal Kombat olami, Kameo jangchilar tizimi va hayratlanarli Fatalitilar.",
  },
  {
    slug: "mk11",
    title: "Mortal Kombat 11",
    image: "/games/mk11.png",
    genre: "Jangovar • Fayting",
    publisher: "Warner Bros. Interactive",
    releaseYear: 2019,
    isVip: true,
    description:
      "Eng ommabop 1v1 fayting — Scorpion, Sub-Zero va afsonaviy qahramonlar ishtirokidagi shiddatli janglar.",
  },
  {
    slug: "rdr2",
    title: "Red Dead Redemption 2 (RDR2)",
    image: "/games/rdr2.png",
    genre: "Action • Ochiq dunyo",
    publisher: "Rockstar Games",
    releaseYear: 2018,
    isVip: true,
    description:
      "Yovvoyi G‘arb afsonasi Artur Morgan bilan aql bovar qilmas darajada boy va jonli dunyo sarguzashti.",
  },
  {
    slug: "god-of-war",
    title: "God of War",
    image: "/games/god-of-war.png",
    genre: "Action • Sarguzasht",
    publisher: "Sony Interactive Entertainment",
    releaseYear: 2018,
    isVip: true,
    description:
      "Kratos va uning o‘g‘li Atreyning Shimoliy mifologiya xudolari va maxluqlari orasidagi epik safari.",
  },
  {
    slug: "cyber-2077",
    title: "Cyberpunk 2077",
    image: "/games/cyber-2077.png",
    genre: "Action RPG",
    publisher: "CD PROJEKT RED",
    releaseYear: 2020,
    isVip: true,
    description:
      "Night City kelajak shahrida kibernetik kuchlarga ega yollanma jangchi V sifatida hayot-mamot kurashi.",
  },
  {
    slug: "hogwarts-legacy",
    title: "Hogwarts Legacy",
    image: "/games/hogwarts-legacy.png",
    genre: "Action RPG • Fantaziya",
    publisher: "Warner Bros. Interactive",
    releaseYear: 2023,
    isVip: true,
    description:
      "Garri Potter olamining 1800-yillardagi sehrgarlar maktabida afsunlarni o‘rganing va qadimiy sirni oching.",
  },
  {
    slug: "the-last-of-us-2",
    title: "The Last of Us Part II",
    image: "/games/the-last-of-us-2.png",
    genre: "Syujet • Survival",
    publisher: "Sony Interactive Entertainment",
    releaseYear: 2020,
    isVip: true,
    description:
      "Ellining hayajonli va ta’sirli sayohati — PlayStation tarixidagi eng kuchli syujetli eksklyuzivlardan biri.",
  },
  {
    slug: "ghost-of-tsushima",
    title: "Ghost of Tsushima",
    image: "/games/ghost-of-tsushima.png",
    genre: "Action • Samuray",
    publisher: "Sony Interactive Entertainment",
    releaseYear: 2020,
    isVip: true,
    description:
      "Samuray Jin Sakai rolida Tsushima orolini mo‘g‘ullar bosqinidan ozod qiling.",
  },
  {
    slug: "miles-morales",
    title: "O‘rgimchak odam: Miles Morales",
    image: "/games/miles-morales.png",
    genre: "Action • Superqahramon",
    publisher: "Sony Interactive Entertainment",
    releaseYear: 2020,
    isVip: true,
    description:
      "Yosh Maylz Moralesning elektr bio-kuchlari bilan Nyu-York qishki osmoni uzra sarguzashtlari.",
  },
  {
    slug: "it-takes-two",
    title: "It Takes Two",
    image: "/games/it-takes-two.png",
    genre: "Co-Op • Oilaviy",
    publisher: "Electronic Arts",
    releaseYear: 2021,
    isVip: true,
    description:
      "Ikki kishi bir ekranda o‘ynashi uchun yaratilgan yilning eng yaxshi jamoaviy sarguzasht o‘yini.",
  },
  {
    slug: "efootball",
    title: "eFootball 2025 / 2026",
    image: "/games/efootball.png",
    genre: "Sport • Futbol",
    publisher: "KONAMI",
    releaseYear: 2025,
    description:
      "Konami’ning zamonaviy futbol simulyatori — dinamik paslar va jahon klublari bilan tezkor o‘yin.",
  },
  {
    slug: "fifa-24",
    title: "EA SPORTS FC 24 (FIFA 24)",
    image: "/games/fifa-24.jpg",
    genre: "Sport • Futbol",
    publisher: "EA Sports",
    releaseYear: 2023,
    description:
      "HyperMotion texnologiyasi bilan jihozlangan jahon futboli chempionatlari.",
  },
  {
    slug: "pes-21",
    title: "eFootball PES 2021",
    image: "/games/pes-21.jpg",
    genre: "Sport • Futbol",
    publisher: "Konami",
    releaseYear: 2020,
    description:
      "Futbol muxlislari orasida hamon eng sevimli klassik PES nashri.",
  },
  {
    slug: "pes-18",
    title: "Pro Evolution Soccer 2018 (PES 18)",
    image: "/games/pes-18.png",
    genre: "Sport • Futbol",
    publisher: "Konami",
    releaseYear: 2017,
    description:
      "Fox Engine’da aniq to‘p boshqaruvi va afsonaviy Chempionlar Ligasi bahslari.",
  },
  {
    slug: "pes-13",
    title: "Pro Evolution Soccer 2013 (PES 13)",
    image: "/games/pes-13.jpg",
    genre: "Sport • Klassika",
    publisher: "Konami",
    releaseYear: 2012,
    description:
      "PlayStation 3 afsonasi — do‘stlar davrasining eng nostaljik futbol turnirlari.",
  },
  {
    slug: "fifa-19",
    title: "FIFA 19",
    image: "/games/fifa-19.jpg",
    genre: "Sport • Futbol",
    publisher: "EA Sports",
    releaseYear: 2018,
    description:
      "UEFA Chempionlar Ligasi va yulduzli tarkiblar bilan PS3’ning eng sara futbol o‘yini.",
  },
  {
    slug: "fifa-street",
    title: "FIFA Street",
    image: "/games/fifa-street.jpg",
    genre: "Sport • Ko‘cha futboli",
    publisher: "EA Sports",
    releaseYear: 2012,
    description:
      "Ajoyib fintlar, 5v5 va mini-maydonlardagi zavqli ko‘cha futboli.",
  },
  {
    slug: "ufc-4",
    title: "EA SPORTS UFC 4",
    image: "/games/ufc-4.png",
    genre: "Jangovar • MMA",
    publisher: "EA Sports",
    releaseYear: 2020,
    description:
      "UFC yulduzlari bilan tezkor nokautlar va ikki kishilik janglar.",
  },
  {
    slug: "ufc-3",
    title: "EA Sports UFC 3",
    image: "/games/ufc-3.jpg",
    genre: "Jangovar • MMA",
    publisher: "EA Sports",
    releaseYear: 2018,
    description:
      "Dinamik zarba kombinatsiyalari bilan PS3/PS4 jangovar xiti.",
  },
  {
    slug: "mk-xl",
    title: "Mortal Kombat XL",
    image: "/games/mk-xl.png",
    genre: "Jangovar • Fayting",
    publisher: "Warner Bros. Interactive",
    releaseYear: 2016,
    description:
      "Barcha qo‘shimcha jangchilar jamlangan to‘liq Mortal Kombat X nashri.",
  },
  {
    slug: "mk9",
    title: "MK9 to‘liq nashri (Komplete Edition)",
    image: "/games/mk9.png",
    genre: "Jangovar • Klassika",
    publisher: "Warner Bros. Interactive",
    releaseYear: 2011,
    description:
      "PS3’ning eng afsonaviy X-Ray zarbali Mortal Kombat faytingi.",
  },
  {
    slug: "tekken-7",
    title: "TEKKEN 7",
    image: "/games/tekken-7.png",
    genre: "Jangovar • Fayting",
    publisher: "Bandai Namco",
    releaseYear: 2017,
    description:
      "Mishima oilasi tarixi va shiddatli 3D jang san’ati bahslari.",
  },
  {
    slug: "tekken-6",
    title: "Tekken 6",
    image: "/games/tekken-6.png",
    genre: "Jangovar • Fayting",
    publisher: "Bandai Namco",
    releaseYear: 2009,
    description:
      "Jin Kazama, King va Paul Phoenix bilan klassik Tekken janglari.",
  },
  {
    slug: "fight-night",
    title: "Fight Night Champion",
    image: "/games/fight-night.jpg",
    genre: "Sport • Boks",
    publisher: "EA Sports",
    releaseYear: 2011,
    description:
      "Ringdagi haqiqiy boks atmosferasi va afsonaviy chempionlar jangi.",
  },
  {
    slug: "nfs-heat",
    title: "Need for Speed Heat",
    image: "/games/nfs-heat.png",
    genre: "Poyga",
    publisher: "EA",
    releaseYear: 2019,
    description:
      "Kunduzi rasmiy poygalar, kechasi politsiyadan qochish va superkarlar tyuningi.",
  },
  {
    slug: "nfs-payback",
    title: "Need for Speed Payback",
    image: "/games/nfs-payback.png",
    genre: "Poyga • Action",
    publisher: "EA",
    releaseYear: 2017,
    description:
      "Cho‘l va shahar yo‘llarida kinematik poyga missiyalari va maxsus topshiriqlar.",
  },
  {
    slug: "nfs-rivals",
    title: "NFS Rivals",
    image: "/games/nfs-rivals.png",
    genre: "Poyga",
    publisher: "EA",
    releaseYear: 2013,
    description:
      "Ko‘cha poygachisi yoki politsiya sifatida Redview okrugida yuqori tezlik.",
  },
  {
    slug: "nfs-most-wanted",
    title: "NFS Most Wanted",
    image: "/games/nfs-most-wanted.jpg",
    genre: "Poyga • Klassika",
    publisher: "EA",
    releaseYear: 2012,
    description:
      "Fairhaven ko‘chalarida eng qidirilayotgan poygachi maqomi uchun kurash.",
  },
  {
    slug: "blur",
    title: "Blur",
    image: "/games/blur.jpg",
    genre: "Poyga • Arkada",
    publisher: "Activision",
    releaseYear: 2010,
    description:
      "4 kishilik split-screen poyga! Mashinalar orasida nitro va jangovar quvvatlar.",
  },
  {
    slug: "project-cars",
    title: "Project CARS",
    image: "/games/project-cars.jpg",
    genre: "Poyga simulyatori",
    publisher: "Bandai Namco",
    releaseYear: 2015,
    description:
      "Haqiqiy trek poygalari, o‘zgaruvchan ob-havo va professional avtopark.",
  },
  {
    slug: "wrc-5",
    title: "WRC 5",
    image: "/games/wrc-5.png",
    genre: "Poyga • Ralli",
    publisher: "NACON",
    releaseYear: 2015,
    description:
      "Tog‘ va o‘rmon yo‘llarida rasmiy Jahon Ralli Chempionati trassalari.",
  },
  {
    slug: "duck-race",
    title: "Duck Race",
    image: "/games/duck-race.png",
    genre: "Poyga • Oila & Do‘stlar",
    publisher: "Fantastico Studio",
    releaseYear: 2023,
    description:
      "Qiziqarli va quvnoq poygalar — yoshlar va do‘stlar kompaniyasi uchun ajoyib tanlov.",
  },
  {
    slug: "far-cry-6",
    title: "Far Cry 6",
    image: "/games/far-cry-6.png",
    genre: "Shuter • Ochiq dunyo",
    publisher: "Ubisoft",
    releaseYear: 2021,
    description:
      "Yara tropik orolida inqilobiy kurash, qo‘lda yasalgan qurollar va ulkan xarita.",
  },
  {
    slug: "battlefield-v",
    title: "Battlefield V",
    image: "/games/battlefield-v.png",
    genre: "Shuter • Harbiy",
    publisher: "EA",
    releaseYear: 2018,
    description:
      "Ikkinchi Jahon Urushining ko‘lami katta janglari va kinematografik harbiy kampaniya.",
  },
  {
    slug: "cod-mw3",
    title: "Call of Duty MW (Modern Warfare III)",
    image: "/games/cod-mw3.png",
    genre: "Shuter • Action",
    publisher: "Activision",
    releaseYear: 2023,
    description:
      "Kapitan Prays va Task Force 141 jamoasining dinamik maxsus amaliyotlari.",
  },
  {
    slug: "cod-mw2",
    title: "COD Modern Warfare 2",
    image: "/games/cod-mw2.png",
    genre: "Shuter • Action",
    publisher: "Activision",
    releaseYear: 2022,
    description:
      "Taktik otishmalar, yuqori grafik darajali kampaniya va split-screen janglar.",
  },
  {
    slug: "cod-aw",
    title: "Call of Duty Advanced Warfare",
    image: "/games/cod-aw.png",
    genre: "Shuter • Kelajak",
    publisher: "Activision",
    releaseYear: 2014,
    description:
      "Ekzoskeletlar va ilg‘or texnologiyalar bilan kelajak jang maydoni.",
  },
  {
    slug: "doom",
    title: "DOOM Eternal",
    image: "/games/doom.png",
    genre: "Shuter • Hardkor",
    publisher: "Bethesda Softworks",
    releaseYear: 2020,
    description:
      "To‘xtovsiz adrenalin va shiddatli iblis ovchisi harakati.",
  },
  {
    slug: "a-way-out",
    title: "A Way Out",
    image: "/games/a-way-out.png",
    genre: "Co-Op • Sarguzasht",
    publisher: "EA",
    releaseYear: 2018,
    description:
      "Faqat 2 kishi uchun! Leo va Vinsentning qamoqdan qochish syujeti.",
  },
  {
    slug: "unravel-two",
    title: "Unravel Two",
    image: "/games/unravel-two.png",
    genre: "Co-Op • Jumboq",
    publisher: "EA",
    releaseYear: 2018,
    description:
      "Ikkita kichkina qahramon birgalikda to‘siqlardan o‘tadigan go‘zal platformer.",
  },
  {
    slug: "astros-playroom",
    title: "Astro‘s Playroom",
    image: "/games/astros-playroom.png",
    genre: "Platformer • PS5",
    publisher: "Sony Interactive Entertainment",
    releaseYear: 2020,
    description:
      "PlayStation 5 DualSense pulti imkoniyatlarini to‘liq his qildiruvchi yorqin o‘yin.",
  },
  {
    slug: "mafia-1",
    title: "Mafia 1 (Definitive Edition)",
    image: "/games/mafia-1.png",
    genre: "Action • Jinoyat dramasi",
    publisher: "2K",
    releaseYear: 2020,
    description:
      "1930-yillar Lost Heaven shahrida taksist Tommi Anjeloning mafiya olamiga kirishi.",
  },
  {
    slug: "mafia-2",
    title: "Mafia 2",
    image: "/games/mafia-2.png",
    genre: "Action • Jinoyat dramasi",
    publisher: "2K",
    releaseYear: 2020,
    description:
      "Vito Skaletta va Jon Barbaroning 1940–50-yillardagi unutilmas do‘stlik va mafiya hikoyasi.",
  },
  {
    slug: "mafia-3",
    title: "Mafia 3",
    image: "/games/mafia-3.png",
    genre: "Action • Ochiq dunyo",
    publisher: "2K",
    releaseYear: 2020,
    description:
      "Linkoln Kley rolida 1968-yil Nyu-Bordoda adolat va qasos yo‘lida kurash.",
  },
  {
    slug: "metro-exodus",
    title: "Metro Exodus",
    image: "/games/metro-exodus.png",
    genre: "Shuter • Survival",
    publisher: "Deep Silver",
    releaseYear: 2019,
    description:
      "Artyom bilan Avrora poyezdida post-apokaliptik kengliklar bo‘ylab xavfli safar.",
  },
  {
    slug: "witcher-3",
    title: "The Witcher 3 (Vedmak 3)",
    image: "/games/witcher-3.png",
    genre: "Action RPG",
    publisher: "CD PROJEKT RED",
    releaseYear: 2015,
    description:
      "Riviyalik Geralt bilan afsonaviy yirtqichlarni ovlang va Siri taqdirini hal qiling.",
  },
  {
    slug: "hitman",
    title: "Hitman World of Assassination",
    image: "/games/hitman.png",
    genre: "Stels • Action",
    publisher: "IO Interactive",
    releaseYear: 2023,
    description:
      "Agent 47 sifatida dunyoning 20 dan ortiq shahrida mukammal maxfiy amaliyotlarni bajaring.",
  },
  {
    slug: "watch-dogs-legion",
    title: "Watch Dogs Legion",
    image: "/games/watch-dogs-legion.png",
    genre: "Action • Xakerlik",
    publisher: "Ubisoft",
    releaseYear: 2020,
    description:
      "Kelajak Londonida xohlagan fuqarongizni jamoaga olib, qarshilik harakatini boshqaring.",
  },
  {
    slug: "dying-light",
    title: "Dying Light",
    image: "/games/dying-light.png",
    genre: "Qo‘rqinchli • Parkur",
    publisher: "Techland",
    releaseYear: 2015,
    description:
      "Kunduzi parkur va izlanish, kechasi esa xavfli zombilardan omon qolish kurashi.",
  },
  {
    slug: "silent-hill-short-message",
    title: "Silent Hill: Short Message",
    image: "/games/silent-hill-short-message.png",
    genre: "Horror • Psixologik",
    publisher: "KONAMI",
    releaseYear: 2024,
    description:
      "Tashlandiq bino ichidagi sirli xabarlar va yurakni larzaga soluvchi PS5 horror sarguzashti.",
  },
  {
    slug: "sniper-elite-4",
    title: "Sniper Elite 4",
    image: "/games/sniper-elite-4.png",
    genre: "Taktik shuter",
    publisher: "Rebellion",
    releaseYear: 2017,
    description:
      "1943-yil Italiyasida uzoq masofali snayper missiyalari va mashhur Rentgen-kadrlar.",
  },
  {
    slug: "borderlands-3",
    title: "Borderlands 3",
    image: "/games/borderlands-3.png",
    genre: "Co-Op Shuter RPG",
    publisher: "2K",
    releaseYear: 2019,
    description:
      "Millionlab qurollar va quvnoq jamoaviy otishmalar olamiga sayohat.",
  },
  {
    slug: "minecraft",
    title: "Minecraft",
    image: "/games/minecraft.png",
    genre: "Ijod • Oilaviy",
    publisher: "Mojang",
    releaseYear: 2011,
    description:
      "Bolalar va kattalar uchun cheksiz qurilish va sarguzasht dunyosi.",
  },
  {
    slug: "crash-bandicoot",
    title: "Crash Bandicoot N. Sane Trilogy",
    image: "/games/crash-bandicoot.png",
    genre: "Platformer • Klassika",
    publisher: "Activision",
    releaseYear: 2017,
    description:
      "Afsonaviy Crash Bandicoot uchta qismining yangilangan grafikali to‘plami.",
  },
  {
    slug: "crash-nitro",
    title: "Crash Nitro (Team Racing)",
    image: "/games/crash-nitro.png",
    genre: "Poyga • Karting",
    publisher: "Activision",
    releaseYear: 2019,
    description:
      "Do‘stlar bilan 2–4 kishi bo‘lib o‘ynaladigan eng quvnoq karting poygalari.",
  },
  {
    slug: "starlit-adventures",
    title: "Starlit Adventures",
    image: "/games/starlit-adventures.png",
    genre: "Oilaviy • Sarguzasht",
    publisher: "Rockhead Games",
    releaseYear: 2018,
    description:
      "Yulduzlarni qaytarish uchun Bo va Kikki bilan rang-barang sarguzashtlar.",
  },
  {
    slug: "starlit-kart-racing",
    title: "Starlit Kart Racing",
    image: "/games/starlit-kart-racing.png",
    genre: "Poyga • Oilaviy",
    publisher: "Rockhead Games",
    releaseYear: 2022,
    description:
      "Super kuchlar va qiziqarli trassalar bilan oilaviy karting poygalari.",
  },
  {
    slug: "ac-valhalla",
    title: "Assassin’s Creed Valhalla",
    image: "/games/ac-valhalla.png",
    genre: "Action RPG • Vikinglar",
    publisher: "Ubisoft",
    releaseYear: 2020,
    description:
      "Viking jangchisi Eivor sifatida Angliya hududlarida qal’alar va afsonalarni zabt eting.",
  },
  {
    slug: "ac-odyssey",
    title: "Assassin’s Creed Odyssey",
    image: "/games/ac-odyssey.png",
    genre: "Action RPG • Qadimgi Yunoniston",
    publisher: "Ubisoft",
    releaseYear: 2018,
    description:
      "Sparta qahramoni sifatida Qadimgi Yunoniston dengiz va orollarini kashf eting.",
  },
  {
    slug: "assassins-creed",
    title: "Assassin’s Creed",
    image: "/games/assassins-creed.jpg",
    genre: "Stels • Klassika",
    publisher: "Ubisoft",
    releaseYear: 2007,
    description:
      "Assasinlar tarixining boshlanishi — Altair bilan Quddus va Damashq bo‘ylab maxfiy topshiriqlar.",
  },
  {
    slug: "atomic-heart",
    title: "Atomic Heart",
    image: "/games/atomic-heart.png",
    genre: "Shuter RPG • Fantastika",
    publisher: "Focus Entertainment",
    releaseYear: 2023,
    description:
      "Retro-futuristik dunyodagi isyonkor robotlar bilan kuchli janglar.",
  },
  {
    slug: "days-gone",
    title: "Days Gone",
    image: "/games/days-gone.png",
    genre: "Survival • Motosikl",
    publisher: "Sony Interactive Entertainment",
    releaseYear: 2019,
    description:
      "Motosiklda ulkan Frikerlar to‘dasidan omon qolish va ochiq dunyo syujeti.",
  },
  {
    slug: "death-stranding",
    title: "Death Stranding",
    image: "/games/death-stranding.png",
    genre: "Syujet • Fantastika",
    publisher: "Sony Interactive Entertainment",
    releaseYear: 2019,
    description:
      "Hideo Kojima’ning g‘aroyib kelajak dunyosida uzilgan shaharlarni bog‘lash missiyasi.",
  },
  {
    slug: "star-wars-fallen-order",
    title: "Star Wars Fallen Order",
    image: "/games/star-wars-fallen-order.png",
    genre: "Action • Yulduzlar Jangi",
    publisher: "EA",
    releaseYear: 2019,
    description:
      "Yosh jeday Kal Kestis bilan lazer qilichi va Kuch san’atini egallang.",
  },
  {
    slug: "star-wars-squadrons",
    title: "Star Wars Squadrons",
    image: "/games/star-wars-squadrons.png",
    genre: "Kosmik jang • Action",
    publisher: "EA",
    releaseYear: 2020,
    description:
      "Kosmik qiruvchi samolyot kabinasidan turib galaktik havo janglari.",
  },
  {
    slug: "just-cause-3",
    title: "Just Cause 3",
    image: "/games/just-cause-3.png",
    genre: "Action • Portlashlar",
    publisher: "Square Enix",
    releaseYear: 2015,
    description:
      "Parashyut, ilgak va qanot-kostyum bilan orol bo‘ylab cheksiz ekshn.",
  },
  {
    slug: "tomb-raider-definitive",
    title: "Tomb Raider Definitive Edition",
    image: "/games/tomb-raider-definitive.png",
    genre: "Sarguzasht • Action",
    publisher: "Crystal Dynamics",
    releaseYear: 2014,
    description:
      "Lara Kroftning afsonaviy xazinalar orolidagi ilk omon qolish sarguzashti.",
  },
  {
    slug: "rise-tomb-raider",
    title: "Rise of the Tomb Raider",
    image: "/games/rise-tomb-raider.png",
    genre: "Sarguzasht • Action",
    publisher: "Crystal Dynamics",
    releaseYear: 2016,
    description:
      "Sibir qorlari va qadimiy sag‘analarda Lara Kroftning yangi topilmasi.",
  },
  {
    slug: "shadow-tomb-raider",
    title: "Shadow of the Tomb Raider",
    image: "/games/shadow-tomb-raider.png",
    genre: "Sarguzasht • Action",
    publisher: "Crystal Dynamics",
    releaseYear: 2018,
    description:
      "Maya o‘rmonlari va qadimiy tuzoqlarga to‘la trilogiyaning yakuniy qismi.",
  },
  {
    slug: "army-of-two",
    title: "Army of Two",
    image: "/games/army-of-two.jpg",
    genre: "Co-Op Shuter • Klassika",
    publisher: "EA",
    releaseYear: 2008,
    description:
      "PS3 ning ikki kishilik jamoaviy otishma klassikasi.",
  },
];

// Derive exact platforms and bundleIds dynamically from CONSOLE_BUNDLES so every game matches 100%
const platformsBySlug = new Map<string, Set<PlatformTag>>();
const bundlesBySlug = new Map<string, string[]>();

for (const bundle of CONSOLE_BUNDLES) {
  for (const slug of bundle.gameSlugs) {
    if (!platformsBySlug.has(slug)) platformsBySlug.set(slug, new Set());
    platformsBySlug.get(slug)!.add(bundle.consoleId);

    if (!bundlesBySlug.has(slug)) bundlesBySlug.set(slug, []);
    bundlesBySlug.get(slug)!.push(bundle.id);
  }
}

const CONSOLE_ORDER: PlatformTag[] = ["PS5", "PS4", "PS3"];

export const PLAYDAY_GAMES: StoreProduct[] = RAW_GAMES.map((g) => {
  const pfSet = platformsBySlug.get(g.slug) ?? new Set<PlatformTag>(["PS5"]);
  const platforms = CONSOLE_ORDER.filter((pf) => pfSet.has(pf));
  const bundleIds = bundlesBySlug.get(g.slug) ?? [];
  const onlyPs5 = platforms.length === 1 && platforms[0] === "PS5";

  return {
    id: `game-${g.slug}`,
    slug: g.slug,
    title: g.title,
    image: g.image,
    href: `/en-us/game/${g.slug}`,
    price: platforms.map((p) => (p === "PS5" ? "PlayStation 5" : p === "PS4" ? "PlayStation 4" : "PlayStation 3")).join(" • "),
    priceNumeric: platforms.includes("PS5") ? 180000 : platforms.includes("PS4") ? 120000 : 80000,
    productType: g.slug === "grand-theft-auto-vi" ? "Barcha PS5 larda bor" : onlyPs5 ? "Faqat PS5" : undefined,
    platforms,
    bundleIds,
    isVip: g.isVip ?? false,
    hasGta6Badge: g.slug === "grand-theft-auto-vi",
    releaseYear: g.releaseYear,
    publisher: g.publisher,
    genre: g.genre,
    description: g.description,
  };
});

export const VIP_POPULAR_GAMES: StoreProduct[] = PLAYDAY_GAMES.filter((g) => g.isVip);

// Backwards-compatible exports for existing SEO & auxiliary pages
export const TOP_10_GAMES: StoreProduct[] = VIP_POPULAR_GAMES.slice(0, 10);
export const NEW_GAMES: StoreProduct[] = PLAYDAY_GAMES;
export const PRE_ORDER_GAMES: StoreProduct[] = PLAYDAY_GAMES.filter((g) => g.platforms.includes("PS5"));

export const SPOTLIGHT_TILES: SpotlightTile[] = CONSOLE_RENTAL_OPTIONS.map((c) => ({
  id: `spot-${c.id}`,
  title: c.name,
  image: c.image,
  href: `/en-us/pages/collections?console=${c.id}`,
  slug: c.id.toLowerCase(),
}));

export const CATEGORY_TILES: CategoryTile[] = [
  {
    id: "cat-ps5",
    title: "PlayStation 5 o‘yinlari",
    image: "/images/categories/all-ps5.jpg",
    href: "/en-us/pages/browse?category=ps5",
    filterKey: "ps5",
  },
  {
    id: "cat-ps4",
    title: "PlayStation 4 o‘yinlari",
    image: "/images/categories/all-ps4.jpg",
    href: "/en-us/pages/browse?category=ps4",
    filterKey: "ps4",
  },
  {
    id: "cat-vip",
    title: "VIP Mashhur o‘yinlar",
    image: "/images/categories/ps5-pro-enhanced.png",
    href: "/en-us/pages/browse?category=vip",
    filterKey: "vip",
  },
  {
    id: "cat-all",
    title: "Barcha o‘yinlar",
    image: "/images/categories/all-deals.png",
    href: "/en-us/pages/browse",
    filterKey: "all",
  },
];

export const FOOTER_COLUMNS = [
  [
    { label: "Asosiy sahifa", href: "/en-us/pages/latest" },
    { label: "PlayStation 5 (GTA 6 bor)", href: "/en-us/pages/latest#consoles" },
    { label: "PlayStation 4 (Oflayn)", href: "/en-us/pages/latest#consoles" },
    { label: "PlayStation 3 (Klassika)", href: "/en-us/pages/latest#consoles" },
    { label: "Barcha o‘yinlar (Games)", href: "/en-us/pages/browse" },
  ],
  [
    { label: "Oflayn to‘plamlar (#1–#7)", href: "/en-us/pages/collections" },
    { label: "Bepul yetkazib berish", href: "/en-us/pages/deals" },
    { label: "Shartlar va narxlar", href: "/en-us/pages/subscriptions" },
    { label: "Sayt xaritasi (Sitemap)", href: "/sitemap.xml" },
  ],
  [
    { label: "Tel: +998 77 355-11-51", href: "tel:+998773551151" },
    { label: "Tel: +998 99 795-85-85", href: "tel:+998997958585" },
    { label: "Telegram kanal", href: "https://t.me/" },
    { label: "Instagram (@playday)", href: "https://www.instagram.com/" },
  ],
];

export function getAllUniqueProducts(): StoreProduct[] {
  return PLAYDAY_GAMES;
}

export function getProductBySlug(slug: string): StoreProduct | undefined {
  return PLAYDAY_GAMES.find((p) => p.slug === slug);
}

export function getBundleById(id: string): ConsoleBundle | undefined {
  return CONSOLE_BUNDLES.find((b) => b.id === id);
}

export const HERO_PREVIEW_MAP: Record<string, HeroBannerData> = {
  "gta6-playday": BLACK_FRIDAY_HERO,
  "ps-plus": PS_PLUS_HERO,
};
