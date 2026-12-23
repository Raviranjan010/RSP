import type { Metadata } from "next";
import Link from "next/link";
import { FaqClient } from "@/components/FaqClient";

export const metadata: Metadata = {
  title: "FAQs",
  description:
    "Frequently asked questions about RSP Wellness bookings, home services, hygiene standards, pricing, corporate wellness, and student internships.",
};

export default function FaqPage() {
  return (
    <div className="pb-20">
      <section className="border-b border-[#E2DDD0] bg-[#163D32] py-16 text-[#FAF8F3] sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C6A46C]">
            Frequently Asked Questions
          </p>
          <h1 className="mt-3 max-w-3xl font-serif text-4xl font-semibold sm:text-5xl">
            Clear Answers Before You Book
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#FAF8F3]/85 sm:text-base">
            Everything you need to know about our Delhi NCR appointments, hygiene protocols,
            pricing, and career opportunities.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-4 py-14 sm:px-6 lg:px-8">
        <FaqClient />

        <div className="mt-12 rounded-3xl border border-[#E2DDD0] bg-[#F2EFE7]/75 p-7 text-center">
          <h2 className="font-serif text-2xl font-semibold text-[#163D32]">
            Still Have a Question?
          </h2>
          <p className="mt-2 text-sm text-[#556058]">
            Our coordination desk in Delhi NCR is happy to assist you directly.
          </p>
          <div className="mt-5 flex flex-wrap justify-center gap-3">
            <Link
              href="/contact/"
              className="rounded-full bg-[#163D32] px-6 py-2.5 text-sm font-medium text-[#FAF8F3] hover:bg-[#0F2B23]"
            >
              Contact Us
            </Link>
            <Link
              href="/booking/"
              className="rounded-full border border-[#163D32] px-6 py-2.5 text-sm font-medium text-[#163D32] hover:bg-[#163D32]/5"
            >
              Book Appointment
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
