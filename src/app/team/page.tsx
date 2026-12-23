import type { Metadata } from "next";
import Link from "next/link";
import { COMPANY, SITE_CONFIG } from "@/data/company";
import { TeamClient } from "@/components/TeamClient";
import { Breadcrumbs } from "@/components/Breadcrumbs";

export const metadata: Metadata = {
  title: "Our Team",
  description:
    "Learn about the multidisciplinary 10–12 member organization behind RSP Wellness across therapy, operations, technology, and analytics.",
  alternates: {
    canonical: `${SITE_CONFIG.siteUrl}/team/`,
  },
};

export default function TeamPage() {
  return (
    <div className="pb-20">
      <section className="border-b border-[#D9DFDA] bg-[#103B32] py-16 text-[#FAF8F3] sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ label: "Our Team" }]} />
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#E7D7BA]">
            Our Team ({COMPANY.teamSizeLabel})
          </p>
          <h1 className="mt-2 max-w-3xl font-serif text-4xl font-semibold sm:text-5xl">
            People & Departments Behind {COMPANY.name}
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#FAF8F3]/85 sm:text-base">
            Our {COMPANY.teamSizeLabel} group brings together wellness professionals, operations
            coordinators, engineering, and analytics in {COMPANY.headquarters}.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <TeamClient />

        <div className="mt-14 rounded-3xl border border-[#D9DFDA] bg-[#DCE7DF]/45 p-8 text-center">
          <h2 className="font-serif text-2xl font-semibold text-[#103B32]">
            Interested in Working With Us?
          </h2>
          <p className="mx-auto mt-2 max-w-xl text-sm text-[#4C5A54]">
            Explore our Careers and Campus Recruitment pages for upcoming opportunities.
          </p>
          <Link
            href="/careers/"
            className="mt-5 inline-flex rounded-full bg-[#103B32] px-6 py-3 text-sm font-medium text-[#FAF8F3] hover:bg-[#0A2922]"
          >
            Explore Careers
          </Link>
        </div>
      </section>
    </div>
  );
}
