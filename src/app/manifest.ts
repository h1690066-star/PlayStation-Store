import type { MetadataRoute } from "next";
import { SITE_DESCRIPTION, SITE_NAME } from "@/constants/seo";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: SITE_NAME,
    short_name: "PS Store",
    description: SITE_DESCRIPTION,
    start_url: "/en-us/pages/latest",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#003697",
  };
}
