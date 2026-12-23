import type { Metadata } from "next";
import Link from "next/link";
import { SITE_CONFIG } from "@/data/company";
import { FaqClient } from "@/components/FaqClient";
import { Breadcrumbs } from "@/components/Breadcrumbs";

export const metadata: Metadata = {
  title: "FAQs",
  description:
    "Frequently asked questions about RSP Wellness services, appointment requests, privacy, pricing, and recruitment.",
  alternates: {
    canonical: `${SITE_CONFIG.siteUrl}/faq/`,
  },
};

export default function FaqPage() {
  return (
    <div className="pb-20">
      <section className="border-b border-[#D9DFDA] bg-[#103B32] py-16 text-[#FAF8F3] sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ label: "FAQs" }]} />
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#E7D7BA]">
            Frequently Asked Questions
          </p>
          <h1 className="mt-2 max-w-3xl font-serif text-4xl font-semibold sm:text-5xl">
            Clear Answers Before You Reach Out
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#FAF8F3]/85 sm:text-base">
            Answers covering services, appointment requests, privacy, and recruitment policies.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-4 py-14 sm:px-6 lg:px-8">
        <FaqClient />

        <div className="mt-12 rounded-3xl border border-[#D9DFDA] bg-[#DCE7DF]/40 p-7 text-center">
          <h2 className="font-serif text-2xl font-semibold text-[#103B32]">
            Still Have a Question?
          </h2>
          <p className="mt-2 text-sm text-[#4C5A54]">
            Our coordination desk is glad to assist you directly.
          </p>
          <div className="mt-5 flex flex-wrap justify-center gap-3">
            <Link
              href="/contact/"
              className="rounded-full bg-[#103B32] px-6 py-2.5 text-sm font-medium text-[#FAF8F3] hover:bg-[#0A2922]"
            >
              Contact Us
            </Link>
            <Link
              href="/booking/"
              className="rounded-full border border-[#103B32] px-6 py-2.5 text-sm font-medium text-[#103B32] hover:bg-[#DCE7DF]/50"
            >
              Request Appointment
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
