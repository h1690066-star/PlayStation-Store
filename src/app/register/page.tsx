import React from "react";
import { ROUTES } from "@/constants/routes";
import { buildMetadata } from "@/services/seo";
import { AuthSplitClient } from "@/components/store/AuthSplitClient";

export const metadata = buildMetadata({
  path: ROUTES.REGISTER,
  title: "Ro‘yxatdan o‘tish",
  description: "PlayDay klubida yangi profil yarating — tez buyurtma va sevimli o‘yinlar.",
});

export default function RegisterPage() {
  return <AuthSplitClient mode="register" />;
}
