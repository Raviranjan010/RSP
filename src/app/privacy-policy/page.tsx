import type { Metadata } from "next";
import { COMPANY, SITE_CONFIG } from "@/data/company";
import { Breadcrumbs } from "@/components/Breadcrumbs";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Privacy Policy template for RSP Wellness website visitors and enquiries.",
  alternates: {
    canonical: `${SITE_CONFIG.siteUrl}/privacy-policy/`,
  },
};

export default function PrivacyPolicyPage() {
  return (
    <article className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
      <Breadcrumbs items={[{ label: "Privacy Policy" }]} />
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#735624]">
        Legal & Governance
      </p>
      <h1 className="mt-2 font-serif text-4xl font-semibold text-[#103B32]">Privacy Policy</h1>

      <div className="mt-4 rounded-2xl border border-[#B89458]/60 bg-white p-4 text-xs text-[#4C5A54]">
        <strong className="text-[#103B32]">Owner Review Notice:</strong> This policy template
        requires final business owner and legal review before commercial publication.
      </div>

      <div className="mt-8 space-y-6 text-sm leading-relaxed text-[#1D2925]/85">
        <section>
          <h2 className="font-serif text-xl font-semibold text-[#103B32]">
            1. Static Website Data Practices
          </h2>
          <p className="mt-2">
            This public static website for {COMPANY.name} operates without a backend database, user
            accounts, or advertising trackers. Form helpers compose drafts locally in your browser
            for sending via your chosen email or messaging app.
          </p>
        </section>

        <section>
          <h2 className="font-serif text-xl font-semibold text-[#103B32]">
            2. Information You Voluntarily Share
          </h2>
          <p className="mt-2">
            Details you send directly to {COMPANY.email} (such as your name, contact email, service
            preference, or locality in {COMPANY.headquarters}) are used solely to respond to your
            enquiry or coordinate a requested appointment.
          </p>
        </section>

        <section>
          <h2 className="font-serif text-xl font-semibold text-[#103B32]">
            3. Recruitment Applications
          </h2>
          <p className="mt-2">
            Candidate resumes and academic details are handled solely through designated external
            application platforms or official HR email review and are never stored in this public
            website.
          </p>
        </section>

        <section>
          <h2 className="font-serif text-xl font-semibold text-[#103B32]">4. Contact</h2>
          <p className="mt-2">
            For privacy enquiries, contact{" "}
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
