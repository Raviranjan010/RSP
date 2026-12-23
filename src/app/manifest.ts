import type { MetadataRoute } from "next";
import { COMPANY } from "@/data/company";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: COMPANY.name,
    short_name: COMPANY.shortName,
    description: `${COMPANY.name} — ${COMPANY.tagline}`,
    start_url: "/",
    display: "standalone",
    background_color: "#FAF8F3",
    theme_color: "#103B32",
    icons: [
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
      },
      {
        src: "/apple-icon.png",
        sizes: "180x180",
        type: "image/png",
      },
    ],
  };
}
