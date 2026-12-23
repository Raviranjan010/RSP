import type { Metadata } from "next";
import { COMPANY } from "@/data/site";

export const metadata: Metadata = {
  title: "Cancellation Policy",
  description: "Rescheduling and cancellation guidelines for RSP Wellness appointments.",
};

export default function CancellationPolicyPage() {
  return (
    <article className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C6A46C]">
        Booking Policies
      </p>
      <h1 className="mt-2 font-serif text-4xl font-semibold text-[#163D32]">
        Cancellation Policy
      </h1>
      <p className="mt-2 text-xs text-[#556058]">Effective Year: {COMPANY.founded}</p>

      <div className="mt-8 space-y-6 text-sm leading-relaxed text-[#202823]/85">
        <section>
          <h2 className="font-serif text-xl font-semibold text-[#163D32]">
            1. Free Rescheduling & Cancellations
          </h2>
          <p className="mt-2">
            You may reschedule or cancel your confirmed appointment free of charge by notifying us
            at least <strong>4 hours</strong> prior to your scheduled slot via WhatsApp or{" "}
            {COMPANY.phone}.
          </p>
        </section>

        <section>
          <h2 className="font-serif text-xl font-semibold text-[#163D32]">
            2. Late Arrivals & Short-Notice Changes
          </h2>
          <p className="mt-2">
            For centre appointments, arriving more than 15 minutes late may shorten session
            duration to avoid delaying subsequent clients. For home visits where a therapist has
            already been dispatched, please inform our desk immediately if an unexpected change
            occurs.
          </p>
        </section>

        <section>
          <h2 className="font-serif text-xl font-semibold text-[#163D32]">
            3. Corporate Bookings
          </h2>
          <p className="mt-2">
            Corporate wellness days and multi-therapist office bookings follow the notice period
            specified in the agreed booking confirmation.
          </p>
        </section>

        <section>
          <h2 className="font-serif text-xl font-semibold text-[#163D32]">
            4. How to Cancel or Reschedule
          </h2>
          <p className="mt-2">
            Share your Booking Reference ID on WhatsApp ({COMPANY.phone}) or email{" "}
            <a href={`mailto:${COMPANY.email}`} className="underline text-[#163D32]">
              {COMPANY.email}
            </a>
            .
          </p>
        </section>
      </div>
    </article>
  );
}
