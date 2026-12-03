import type { MetadataRoute } from "next";
import { company } from "@/lib/data";

export default function robots(): MetadataRoute.Robots {
  const preview =
    process.env.VERCEL_ENV && process.env.VERCEL_ENV !== "production";
  return preview
    ? { rules: { userAgent: "*", disallow: "/" } }
    : {
        rules: { userAgent: "*", allow: "/" },
        sitemap: `${company.social.website}/sitemap.xml`,
      };
}
