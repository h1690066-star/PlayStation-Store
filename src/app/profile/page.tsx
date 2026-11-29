import React from "react";
import { ROUTES } from "@/constants/routes";
import { buildMetadata } from "@/services/seo";
import { ProfilePageClient } from "@/components/store/ProfilePageClient";

export const metadata = buildMetadata({
  path: ROUTES.PROFILE,
  title: "Profilim",
  description: "PlayDay shaxsiy kabineti: buyurtmalar va tanlangan o‘yinlar.",
});

export default function ProfilePage() {
  return <ProfilePageClient />;
}
