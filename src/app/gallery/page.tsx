import type { Metadata } from "next";
import { SITE_CONFIG } from "@/data/company";
import { GalleryClient } from "@/components/GalleryClient";
import { Breadcrumbs } from "@/components/Breadcrumbs";

export const metadata: Metadata = {
  title: "Gallery",
  description:
    "View illustrative RSP Wellness service ambience and preparation aesthetics.",
  alternates: {
    canonical: `${SITE_CONFIG.siteUrl}/gallery/`,
  },
};

export default function GalleryPage() {
  return (
    <div className="pb-20">
      <section className="border-b border-[#D9DFDA] bg-[#103B32] py-16 text-[#FAF8F3] sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ label: "Gallery" }]} />
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#E7D7BA]">
            Gallery
          </p>
          <h1 className="mt-2 max-w-3xl font-serif text-4xl font-semibold sm:text-5xl">
            Wellness Ambience & Service Preparation
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#FAF8F3]/85 sm:text-base">
            Explore our service atmosphere and preparation standards. Use arrow keys or click any
            image for full-screen preview.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <GalleryClient />
      </section>
    </div>
  );
}
