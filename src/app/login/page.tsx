import React from "react";
import { ROUTES } from "@/constants/routes";
import { buildMetadata } from "@/services/seo";
import { AuthSplitClient } from "@/components/store/AuthSplitClient";

export const metadata = buildMetadata({
  path: ROUTES.LOGIN,
  title: "Kirish",
  description: "PlayDay shaxsiy profilingizga kiring.",
});

export default function LoginPage() {
  return <AuthSplitClient mode="login" />;
}
