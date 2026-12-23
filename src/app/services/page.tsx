import type { Metadata } from "next";
import { COMPANY, SITE_CONFIG } from "@/data/company";
import { ServicesClient } from "@/components/ServicesClient";
import { Breadcrumbs } from "@/components/Breadcrumbs";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Explore RSP Wellness services across home visits, wellness centre appointments, and corporate wellness enquiries in Delhi NCR.",
  alternates: {
    canonical: `${SITE_CONFIG.siteUrl}/services/`,
  },
};

export default function ServicesPage() {
  return (
    <div className="pb-20">
      <section className="border-b border-[#D9DFDA] bg-[#103B32] py-16 text-[#FAF8F3] sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ label: "Services" }]} />
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#E7D7BA]">
            Services & Pricing
          </p>
          <h1 className="mt-2 max-w-3xl font-serif text-4xl font-semibold sm:text-5xl">
            Curated Therapies for Home, Centre & Workplace
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#FAF8F3]/85 sm:text-base">
            Indicative service offerings in {COMPANY.headquarters}. Click View Details on any
            service for full information or send an appointment request.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <ServicesClient />
        <p className="mt-10 rounded-2xl border border-[#D9DFDA] bg-[#DCE7DF]/40 p-4 text-xs text-[#4C5A54]">
          Note: Displayed rates are indicative examples for individual sessions. Final pricing and
          corporate packages are confirmed directly with our coordination desk upon enquiry.
        </p>
      </section>
    </div>
  );
}
