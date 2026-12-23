import type { Metadata } from "next";
import { Suspense } from "react";
import { COMPANY } from "@/data/site";
import { BookingClient } from "@/components/BookingClient";

export const metadata: Metadata = {
  title: "Book Appointment",
  description:
    "Book a massage or wellness appointment with RSP Wellness across Delhi NCR—home service, Connaught Place wellness centre, or corporate on-site.",
};

export default function BookingPage() {
  return (
    <div className="pb-20">
      <section className="border-b border-[#E2DDD0] bg-[#163D32] py-16 text-[#FAF8F3] sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C6A46C]">
            Book Appointment
          </p>
          <h1 className="mt-3 max-w-3xl font-serif text-4xl font-semibold sm:text-5xl">
            Schedule Your Wellness Session
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#FAF8F3]/85 sm:text-base">
            Select a treatment, pick your preferred time in {COMPANY.headquarters}, and confirm
            instantly via WhatsApp or email with transparent upfront pricing.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <Suspense
          fallback={
            <div className="rounded-3xl border border-[#E2DDD0] bg-white p-8 text-sm text-[#556058]">
              Loading booking form...
            </div>
          }
        >
          <BookingClient />
        </Suspense>
      </section>
    </div>
  );
}
