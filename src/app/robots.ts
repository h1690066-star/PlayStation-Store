import type { MetadataRoute } from "next";
import { robots as buildRobots } from "@/services/seo";

export default function robots(): MetadataRoute.Robots {
  return buildRobots();
}
