import type { Metadata } from "next";
import { Suspense } from "react";
import { COMPANY, SITE_CONFIG } from "@/data/company";
import { BookingClient } from "@/components/BookingClient";
import { Breadcrumbs } from "@/components/Breadcrumbs";

export const metadata: Metadata = {
  title: "Request Appointment",
  description:
    "Prepare and send an appointment request for RSP Wellness home services, wellness centre visits, or corporate enquiries in Delhi NCR.",
  alternates: {
    canonical: `${SITE_CONFIG.siteUrl}/booking/`,
  },
};

export default function BookingPage() {
  return (
    <div className="pb-20">
      <section className="border-b border-[#D9DFDA] bg-[#103B32] py-16 text-[#FAF8F3] sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ label: "Request Appointment" }]} />
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#E7D7BA]">
            Appointment Request
          </p>
          <h1 className="mt-2 max-w-3xl font-serif text-4xl font-semibold sm:text-5xl">
            Request a Wellness Session
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#FAF8F3]/85 sm:text-base">
            Select a treatment and preferred window in {COMPANY.headquarters}, then send your
            prepared request directly to our coordination desk.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <Suspense
          fallback={
            <div className="rounded-3xl border border-[#D9DFDA] bg-white p-8 text-sm text-[#4C5A54]">
              Loading appointment request form...
            </div>
          }
        >
          <BookingClient />
        </Suspense>
      </section>
    </div>
  );
}
