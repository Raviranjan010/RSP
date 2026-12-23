import type { Metadata } from "next";
import { COMPANY, SITE_CONFIG } from "@/data/company";
import { CareersClient } from "@/components/CareersClient";
import { Breadcrumbs } from "@/components/Breadcrumbs";

export const metadata: Metadata = {
  title: "Careers",
  description:
    "Careers, internship role specifications, hiring procedure, and recruitment fraud awareness at RSP Wellness.",
  alternates: {
    canonical: `${SITE_CONFIG.siteUrl}/careers/`,
  },
};

export default function CareersPage() {
  return (
    <div className="pb-20">
      <section className="border-b border-[#D9DFDA] bg-[#103B32] py-16 text-[#FAF8F3] sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ label: "Careers" }]} />
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#E7D7BA]">
            Careers & University Recruitment
          </p>
          <h1 className="mt-2 max-w-3xl font-serif text-4xl font-semibold sm:text-5xl">
            Grow With {COMPANY.name}
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#FAF8F3]/85 sm:text-base">
            Explore how engineering, analytics, operations, and wellness care come together at{" "}
            {COMPANY.name}.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <CareersClient />
      </section>
    </div>
  );
}
