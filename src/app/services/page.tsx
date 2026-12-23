import type { Metadata } from "next";
import { COMPANY } from "@/data/site";
import { ServicesClient } from "@/components/ServicesClient";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Explore RSP Wellness massage and wellness services in Delhi NCR: Head Massage, Foot Massage, Swedish, Deep Tissue, Aromatherapy, and Corporate Wellness.",
};

export default function ServicesPage() {
  return (
    <div className="pb-20">
      <section className="border-b border-[#E2DDD0] bg-[#163D32] py-16 text-[#FAF8F3] sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C6A46C]">
            Services & Pricing
          </p>
          <h1 className="mt-3 max-w-3xl font-serif text-4xl font-semibold sm:text-5xl">
            Curated Therapies for Home, Centre & Workplace
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#FAF8F3]/85 sm:text-base">
            Transparent pricing across all treatments in {COMPANY.headquarters}. Every session
            includes sanitized linens, sealed cold-pressed oils, and trained specialist care.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <ServicesClient />
        <p className="mt-10 rounded-2xl border border-[#E2DDD0] bg-[#F2EFE7]/70 p-4 text-xs text-[#556058]">
          Note: Listed rates are indicative launch prices for Delhi NCR. Corporate Wellness
          programmes are scoped based on headcount, duration, and frequency.
        </p>
      </section>
    </div>
  );
}
