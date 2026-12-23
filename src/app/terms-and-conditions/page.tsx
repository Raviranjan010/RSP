import type { Metadata } from "next";
import { COMPANY } from "@/data/site";

export const metadata: Metadata = {
  title: "Terms and Conditions",
  description: "Terms and Conditions governing RSP Wellness services and website use.",
};

export default function TermsAndConditionsPage() {
  return (
    <article className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C6A46C]">
        Legal & Compliance
      </p>
      <h1 className="mt-2 font-serif text-4xl font-semibold text-[#163D32]">
        Terms and Conditions
      </h1>
      <p className="mt-2 text-xs text-[#556058]">Effective Year: {COMPANY.founded}</p>

      <div className="mt-8 space-y-6 text-sm leading-relaxed text-[#202823]/85">
        <section>
          <h2 className="font-serif text-xl font-semibold text-[#163D32]">
            1. Scope of Services
          </h2>
          <p className="mt-2">
            {COMPANY.name} provides non-medical, therapeutic relaxation and wellness massage
            services across {COMPANY.headquarters} via home visits, our wellness centre, and
            corporate programmes. Services are not a substitute for clinical diagnosis or medical
            treatment.
          </p>
        </section>

        <section>
          <h2 className="font-serif text-xl font-semibold text-[#163D32]">
            2. Appointments & Conduct
          </h2>
          <p className="mt-2">
            All appointments are subject to therapist and suite availability. Both clients and RSP
            Wellness specialists are expected to maintain respectful, professional conduct during
            every session. We reserve the right to decline or end a session in cases of
            inappropriate behaviour.
          </p>
        </section>

        <section>
          <h2 className="font-serif text-xl font-semibold text-[#163D32]">
            3. Pricing & Updates
          </h2>
          <p className="mt-2">
            Indicative prices displayed on this website apply to standard sessions in{" "}
            {COMPANY.headquarters} and are confirmed prior to final appointment confirmation.
          </p>
        </section>

        <section>
          <h2 className="font-serif text-xl font-semibold text-[#163D32]">4. Contact</h2>
          <p className="mt-2">
            Questions regarding these terms may be directed to{" "}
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
