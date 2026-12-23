import type { Metadata } from "next";
import { COMPANY } from "@/data/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Privacy Policy for RSP Wellness website visitors, clients, and applicants.",
};

export default function PrivacyPolicyPage() {
  return (
    <article className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C6A46C]">
        Legal & Compliance
      </p>
      <h1 className="mt-2 font-serif text-4xl font-semibold text-[#163D32]">Privacy Policy</h1>
      <p className="mt-2 text-xs text-[#556058]">Effective Year: {COMPANY.founded}</p>

      <div className="mt-8 space-y-6 text-sm leading-relaxed text-[#202823]/85">
        <section>
          <h2 className="font-serif text-xl font-semibold text-[#163D32]">
            1. Information We Collect
          </h2>
          <p className="mt-2">
            When you initiate an appointment request, contact enquiry, or career application on{" "}
            {COMPANY.domain}, you voluntarily provide details such as your name, phone number,
            email address, preferred service, Delhi NCR locality/address, or academic credentials.
            This static website does not store your form submissions on third-party advertising
            networks.
          </p>
        </section>

        <section>
          <h2 className="font-serif text-xl font-semibold text-[#163D32]">
            2. How We Use Your Details
          </h2>
          <p className="mt-2">
            Information shared with {COMPANY.name} via WhatsApp, email, or phone is used solely to
            schedule massage and wellness sessions, coordinate home service visits, respond to
            business or corporate enquiries, and evaluate recruitment applications.
          </p>
        </section>

        <section>
          <h2 className="font-serif text-xl font-semibold text-[#163D32]">
            3. Confidentiality & Data Sharing
          </h2>
          <p className="mt-2">
            We never sell, rent, or trade client contact numbers or residential addresses. Home
            visit addresses are shared strictly with the assigned RSP Wellness specialist on the
            scheduled day of service.
          </p>
        </section>

        <section>
          <h2 className="font-serif text-xl font-semibold text-[#163D32]">4. Contact</h2>
          <p className="mt-2">
            For any privacy questions or data deletion requests, please email{" "}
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
