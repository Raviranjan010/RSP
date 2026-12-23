import type { Metadata } from "next";
import Link from "next/link";
import { COMPANY, SITE_CONFIG } from "@/data/company";
import { Breadcrumbs } from "@/components/Breadcrumbs";

export const metadata: Metadata = {
  title: "Recruitment Fraud Awareness",
  description:
    "Official zero-fee recruitment policy and fraud awareness notice for candidates applying to RSP Wellness.",
  alternates: {
    canonical: `${SITE_CONFIG.siteUrl}/recruitment-policy/`,
  },
};

export default function RecruitmentPolicyPage() {
  return (
    <article className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
      <Breadcrumbs items={[{ label: "Recruitment Policy" }]} />
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#735624]">
        Hiring Integrity
      </p>
      <h1 className="mt-2 font-serif text-4xl font-semibold text-[#103B32]">
        Recruitment Fraud Awareness & Policy
      </h1>

      <div className="mt-8 space-y-6 text-sm leading-relaxed text-[#1D2925]/85">
        <section className="rounded-2xl border border-[#B89458]/60 bg-white p-6">
          <h2 className="font-serif text-xl font-semibold text-[#103B32]">
            Zero-Fee Hiring Declaration
          </h2>
          <p className="mt-2">
            <strong>{COMPANY.name}</strong> does not charge candidates any application,
            interview, registration, training, onboarding, or security deposit fees at any stage of
            recruitment—for either full-time roles or student internships.
          </p>
        </section>

        <section>
          <h2 className="font-serif text-xl font-semibold text-[#103B32]">
            1. Official Communication Channels
          </h2>
          <p className="mt-2">
            Genuine interview invitations and campus coordination originate through{" "}
            <a href={`mailto:${COMPANY.hrEmail}`} className="underline text-[#103B32]">
              {COMPANY.hrEmail}
            </a>{" "}
            or verified university placement cells.
          </p>
        </section>

        <section>
          <h2 className="font-serif text-xl font-semibold text-[#103B32]">
            2. Applicant Data Privacy
          </h2>
          <p className="mt-2">
            Resumes and personal records are never stored in this static website or public GitHub
            repository. Active roles route exclusively to designated external application platforms.
          </p>
        </section>

        <section>
          <h2 className="font-serif text-xl font-semibold text-[#103B32]">
            3. Report Suspicious Communications
          </h2>
          <p className="mt-2">
            If you receive any message claiming to represent {COMPANY.name} and requesting money,
            do not make any payment. Report it to{" "}
            <a href={`mailto:${COMPANY.hrEmail}`} className="underline text-[#103B32]">
              {COMPANY.hrEmail}
            </a>{" "}
            or review our{" "}
            <Link href="/campus-hiring/" className="underline text-[#103B32]">
              Campus Recruitment page
            </Link>
            .
          </p>
        </section>
      </div>
    </article>
  );
}
