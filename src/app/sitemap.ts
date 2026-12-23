import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://rspwellness.in";
  const routes = [
    "",
    "/about/",
    "/services/",
    "/team/",
    "/gallery/",
    "/booking/",
    "/careers/",
    "/contact/",
    "/faq/",
    "/privacy-policy/",
    "/terms-and-conditions/",
    "/cancellation-policy/",
  ];

  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date("2026-12-23"),
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1.0 : 0.8,
  }));
}
