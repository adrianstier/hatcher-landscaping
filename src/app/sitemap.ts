import type { MetadataRoute } from "next";
import { portfolio } from "@/lib/projects";
import { company } from "@/lib/data";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    "",
    "/services",
    "/projects",
    "/about",
    "/contact",
    "/water-wise-rebate",
    ...portfolio.map((p) => `/projects/${p.slug}`),
  ].map((path) => ({
    url: `${company.social.website}${path || "/"}`,
  }));
}
