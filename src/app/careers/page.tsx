import type { Metadata } from "next";
import { COMPANY } from "@/data/site";
import { CareersClient } from "@/components/CareersClient";

export const metadata: Metadata = {
  title: "Careers",
  description:
    "Explore full-time roles, 3-month student internships, campus hiring, and certificate verification at RSP Wellness in Delhi NCR.",
};

export default function CareersPage() {
  return (
    <div className="pb-20">
      <section className="border-b border-[#E2DDD0] bg-[#163D32] py-16 text-[#FAF8F3] sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C6A46C]">
            Careers & Campus Hiring
          </p>
          <h1 className="mt-3 max-w-3xl font-serif text-4xl font-semibold sm:text-5xl">
            Grow Your Career With RSP
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#FAF8F3]/85 sm:text-base">
            Join our {COMPANY.headquarters} team across wellness therapy, operations, engineering,
            analytics, design, and marketing.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <CareersClient />
      </section>
    </div>
  );
}
