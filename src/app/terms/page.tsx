import type { Metadata } from "next";
import { COMPANY, SITE_CONFIG } from "@/data/company";
import { Breadcrumbs } from "@/components/Breadcrumbs";

export const metadata: Metadata = {
  title: "Terms and Conditions",
  description: "Terms and Conditions template for RSP Wellness website and services.",
  alternates: {
    canonical: `${SITE_CONFIG.siteUrl}/terms/`,
  },
};

export function TermsContent() {
  return (
    <article className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
      <Breadcrumbs items={[{ label: "Terms and Conditions" }]} />
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#735624]">
        Legal & Governance
      </p>
      <h1 className="mt-2 font-serif text-4xl font-semibold text-[#103B32]">
        Terms and Conditions
      </h1>

      <div className="mt-4 rounded-2xl border border-[#B89458]/60 bg-white p-4 text-xs text-[#4C5A54]">
        <strong className="text-[#103B32]">Owner Review Notice:</strong> This policy template
        requires final business owner and legal review before commercial publication.
      </div>

      <div className="mt-8 space-y-6 text-sm leading-relaxed text-[#1D2925]/85">
        <section>
          <h2 className="font-serif text-xl font-semibold text-[#103B32]">
            1. Informational Website Purpose
          </h2>
          <p className="mt-2">
            This website provides general service and company information for {COMPANY.name} in{" "}
            {COMPANY.headquarters}. Listed services are non-medical wellness and relaxation
            offerings and do not replace clinical diagnosis or medical care.
          </p>
        </section>

        <section>
          <h2 className="font-serif text-xl font-semibold text-[#103B32]">
            2. Appointment Requests & Confirmation
          </h2>
          <p className="mt-2">
            Submitting an appointment request draft does not create an automatic confirmed booking.
            Final slot availability, pricing, and location confirmation are agreed directly with
            our coordination desk.
          </p>
        </section>

        <section>
          <h2 className="font-serif text-xl font-semibold text-[#103B32]">3. Contact</h2>
          <p className="mt-2">
            Questions regarding these terms may be sent to{" "}
            <a href={`mailto:${COMPANY.email}`} className="underline text-[#103B32]">
              {COMPANY.email}
            </a>
            .
          </p>
        </section>
      </div>
    </article>
  );
}

export default function TermsPage() {
  return <TermsContent />;
}
