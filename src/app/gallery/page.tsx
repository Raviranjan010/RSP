import type { Metadata } from "next";
import { COMPANY } from "@/data/site";
import { GalleryClient } from "@/components/GalleryClient";

export const metadata: Metadata = {
  title: "Gallery",
  description:
    "View photographs of RSP Wellness premises, reception lounge, therapy rooms, botanical oils, equipment, and team briefings in Delhi NCR.",
};

export default function GalleryPage() {
  return (
    <div className="pb-20">
      <section className="border-b border-[#E2DDD0] bg-[#163D32] py-16 text-[#FAF8F3] sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C6A46C]">
            Company Gallery
          </p>
          <h1 className="mt-3 max-w-3xl font-serif text-4xl font-semibold sm:text-5xl">
            Inside Our Spaces & Service Preparation
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#FAF8F3]/85 sm:text-base">
            Explore our {COMPANY.headquarters} wellness reception, private therapy suites,
            hygiene-prepared equipment, and team sessions.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <GalleryClient />
      </section>
    </div>
  );
}
