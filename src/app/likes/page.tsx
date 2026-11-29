import React from "react";
import { ROUTES } from "@/constants/routes";
import { buildMetadata } from "@/services/seo";
import { LikesPageClient } from "@/components/store/LikesPageClient";

export const metadata = buildMetadata({
  path: ROUTES.LIKES,
  title: "Sevimli O‘yinlar",
  description: "PlayDay’da saralangan sevimli PlayStation 3, 4 va 5 o‘yinlaringiz.",
});

export default function LikesPage() {
  return <LikesPageClient />;
}
