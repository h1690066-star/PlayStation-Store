import React from "react";
import { ROUTES } from "@/constants/routes";
import { buildMetadata } from "@/services/seo";
import { CartPageClient } from "@/components/store/CartPageClient";

export const metadata = buildMetadata({
  path: ROUTES.CART,
  title: "Savatcha va Buyurtma",
  description: "PlayDay savatchangiz: tanlangan PlayStation konsoli va o‘yinlar.",
});

export default function CartPage() {
  return <CartPageClient />;
}
