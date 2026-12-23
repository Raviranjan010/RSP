import type { Metadata } from "next";
import Link from "next/link";
import { COMPANY } from "@/data/site";

export const metadata: Metadata = {
  title: "Recruitment Policy & Fraud Awareness",
  description:
    "Official zero-fee recruitment policy and fraud awareness notice for candidates applying to RSP Wellness.",
};

export default function RecruitmentPolicyPage() {
  return (
    <article className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C6A46C]">
        Hiring Integrity
      </p>
      <h1 className="mt-2 font-serif text-4xl font-semibold text-[#163D32]">
        Recruitment Policy & Fraud Awareness
      </h1>
      <p className="mt-2 text-xs text-[#556058]">Effective Year: {COMPANY.founded}</p>

      <div className="mt-8 space-y-6 text-sm leading-relaxed text-[#202823]/85">
        <section className="rounded-2xl border border-[#C6A46C]/60 bg-[#FAF8F3] p-6">
          <h2 className="font-serif text-xl font-semibold text-[#163D32]">
            Zero-Fee Hiring Commitment
          </h2>
          <p className="mt-2">
            <strong>{COMPANY.name}</strong> does not charge candidates any application,
            interview, registration, training, onboarding, or security deposit fees at any stage of
            recruitment—for either full-time roles or student internships.
          </p>
        </section>

        <section>
          <h2 className="font-serif text-xl font-semibold text-[#163D32]">
            1. Official Communication Channels
          </h2>
          <p className="mt-2">
            Genuine interview invitations, offer letters, and campus placement coordination come
            exclusively through our official email domain (
            <a href={`mailto:${COMPANY.email}`} className="underline text-[#163D32]">
              {COMPANY.email}
            </a>
            ) or verified university placement cells.
          </p>
        </section>

        <section>
          <h2 className="font-serif text-xl font-semibold text-[#163D32]">
            2. Protecting Applicant Privacy
          </h2>
          <p className="mt-2">
            This public static website does not host or expose applicant resumes or personal records.
            Applications are collected strictly through designated external hiring channels or
            official HR email review.
          </p>
        </section>

        <section>
          <h2 className="font-serif text-xl font-semibold text-[#163D32]">
            3. Verify Suspicious Offers
          </h2>
          <p className="mt-2">
            If you receive any suspicious message claiming to represent {COMPANY.name} or
            requesting payment, do not share financial details. Forward the message immediately to{" "}
            <a href={`mailto:${COMPANY.email}`} className="underline text-[#163D32]">
              {COMPANY.email}
            </a>{" "}
            or review our{" "}
            <Link href="/campus-hiring/" className="underline text-[#163D32]">
              Campus Recruitment page
            </Link>
            .
          </p>
        </section>
      </div>
    </article>
  );
}
