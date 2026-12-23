import type { MetadataRoute } from "next";
import { SITE_CONFIG } from "@/data/company";

export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: SITE_CONFIG.allowIndexing
      ? { userAgent: "*", allow: "/" }
      : { userAgent: "*", disallow: "/" },
    sitemap: `${SITE_CONFIG.siteUrl}/sitemap.xml`,
  };
}
