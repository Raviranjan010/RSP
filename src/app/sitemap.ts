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
    "/careers/software-development-intern/",
    "/careers/data-analyst-intern/",
    "/campus-hiring/",
    "/life-at-rsp/",
    "/technology/",
    "/contact/",
    "/faq/",
    "/privacy-policy/",
    "/terms-and-conditions/",
    "/cancellation-policy/",
    "/recruitment-policy/",
    "/security/",
  ];

  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date("2026-12-23"),
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1.0 : 0.8,
  }));
}
