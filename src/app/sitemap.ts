import type { MetadataRoute } from "next";
import { SITE_CONFIG } from "@/data/company";
import { SERVICES } from "@/data/services";
import { INTERNSHIP_ROLES } from "@/data/careers";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "",
    "/about/",
    "/services/",
    "/team/",
    "/gallery/",
    "/booking/",
    "/careers/",
    "/campus-hiring/",
    "/life-at-rsp/",
    "/technology/",
    "/contact/",
    "/faq/",
    "/privacy-policy/",
    "/terms/",
    "/terms-and-conditions/",
    "/cancellation-policy/",
    "/recruitment-policy/",
    "/security/",
  ];

  const serviceRoutes = SERVICES.map((s) => `/services/${s.slug}/`);
  const careerRoutes = INTERNSHIP_ROLES.map((r) => `/careers/${r.slug}/`);

  return [...staticRoutes, ...serviceRoutes, ...careerRoutes].map((route) => ({
    url: `${SITE_CONFIG.siteUrl}${route}`,
    lastModified: new Date("2026-12-23"),
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1.0 : 0.8,
  }));
}
