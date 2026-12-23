import type { Metadata } from "next";
import { COMPANY, SITE_CONFIG } from "@/data/company";
import { Breadcrumbs } from "@/components/Breadcrumbs";

export const metadata: Metadata = {
  title: "Cancellation Policy",
  description: "Cancellation and rescheduling guideline template for RSP Wellness.",
  alternates: {
    canonical: `${SITE_CONFIG.siteUrl}/cancellation-policy/`,
  },
};

export default function CancellationPolicyPage() {
  return (
    <article className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
      <Breadcrumbs items={[{ label: "Cancellation Policy" }]} />
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#B89458]">
        Booking Guidelines
      </p>
      <h1 className="mt-2 font-serif text-4xl font-semibold text-[#103B32]">
        Cancellation Policy
      </h1>

      <div className="mt-4 rounded-2xl border border-[#B89458]/60 bg-white p-4 text-xs text-[#4C5A54]">
        <strong className="text-[#103B32]">Owner Review Notice:</strong> Final cancellation notice
        windows and corporate terms require owner confirmation prior to commercial launch.
      </div>

      <div className="mt-8 space-y-6 text-sm leading-relaxed text-[#1D2925]/85">
        <section>
          <h2 className="font-serif text-xl font-semibold text-[#103B32]">
            1. Rescheduling & Cancellations
          </h2>
          <p className="mt-2">
            Clients are requested to inform our coordination desk as early as possible when
            rescheduling or cancelling a confirmed appointment so slots can be reassigned fairly.
          </p>
        </section>

        <section>
          <h2 className="font-serif text-xl font-semibold text-[#103B32]">
            2. How to Notify Us
          </h2>
          <p className="mt-2">
            Please email{" "}
            <a href={`mailto:${COMPANY.email}`} className="underline text-[#103B32]">
              {COMPANY.email}
            </a>{" "}
            {COMPANY.phone ? `or call ${COMPANY.phone} ` : ""}with your scheduled date and name.
          </p>
        </section>
      </div>
    </article>
  );
}
