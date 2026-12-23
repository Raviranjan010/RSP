import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Compass, HeartHandshake, Target } from "lucide-react";
import {
  COMPANY,
  COMPANY_MILESTONES,
  CORE_VALUES,
  SITE_CONFIG,
} from "@/data/company";
import { TEAM_MEMBERS } from "@/data/team";
import { Reveal } from "@/components/Reveal";
import { Breadcrumbs } from "@/components/Breadcrumbs";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Company overview, mission, vision, core values, and development milestones of RSP Wellness.",
  alternates: {
    canonical: `${SITE_CONFIG.siteUrl}/about/`,
  },
};

export default function AboutPage() {
  const leaders = TEAM_MEMBERS.filter((m) => m.department === "Leadership");

  return (
    <div className="pb-20">
      <section className="border-b border-[#D9DFDA] bg-[#103B32] py-16 text-[#FAF8F3] sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ label: "About Us" }]} />
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#E7D7BA]">
            About {COMPANY.name}
          </p>
          <h1 className="mt-2 max-w-3xl font-serif text-4xl font-semibold sm:text-5xl">
            {COMPANY.tagline}
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#FAF8F3]/85 sm:text-base">
            {COMPANY.name} is a {COMPANY.businessType.toLowerCase()} business operating in{" "}
            {COMPANY.headquarters}, focused on dependable home services, wellness centre care, and
            thoughtful operational technology.
          </p>
        </div>
      </section>

      {/* Company Overview & Story */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid items-start gap-12 lg:grid-cols-12">
          <Reveal className="space-y-4 text-sm leading-relaxed text-[#1D2925]/85 sm:text-base lg:col-span-6">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#B89458]">
              Our Story
            </p>
            <h2 className="font-serif text-3xl font-semibold text-[#103B32]">
              Why {COMPANY.name} Was Established
            </h2>
            <p>
              Customers looking for therapeutic massage and relaxation services often face
              inconsistent hygiene, unclear pricing, or unreliable scheduling.
            </p>
            <p>
              We established {COMPANY.name} to deliver calm, transparent, and professional care—both
              through residential home visits and wellness centre appointments—supported by a{" "}
              {COMPANY.teamSizeLabel} multidisciplinary team across operations, wellness care,
              support, and technology.
            </p>
          </Reveal>

          <Reveal delay={0.08} className="lg:col-span-6">
            <div className="rounded-3xl border border-[#D9DFDA] bg-white p-6 sm:p-8">
              <h3 className="font-serif text-xl font-semibold text-[#103B32]">
                Company Overview
              </h3>
              <dl className="mt-4 divide-y divide-[#D9DFDA] text-sm">
                {[
                  ["Business Name", COMPANY.name],
                  ["Category", COMPANY.businessType],
                  ["Operating Region", COMPANY.headquarters],
                  ["Team Size", COMPANY.teamSizeLabel],
                  ["Business Model", COMPANY.businessModel],
                  ["Official Email", COMPANY.email],
                  ...(COMPANY.registrationNumber
                    ? [["Registration", COMPANY.registrationNumber]]
                    : []),
                ].map(([label, val]) => (
                  <div key={label} className="flex justify-between gap-4 py-2.5">
                    <dt className="text-[#4C5A54]">{label}</dt>
                    <dd className="text-right font-medium text-[#103B32]">{val}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="border-y border-[#D9DFDA] bg-[#DCE7DF]/35 py-16">
        <div className="mx-auto grid max-w-7xl gap-6 px-4 sm:px-6 md:grid-cols-2 lg:px-8">
          <div className="rounded-3xl border border-[#D9DFDA] bg-white p-8">
            <div className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#103B32] text-[#B89458]">
              <Target className="h-5 w-5" aria-hidden="true" />
            </div>
            <h2 className="mt-4 font-serif text-2xl font-semibold text-[#103B32]">Our Mission</h2>
            <p className="mt-3 text-sm leading-relaxed text-[#4C5A54]">
              To make professional wellness services more accessible through responsible service
              delivery, transparent communication, and convenient technology.
            </p>
          </div>
          <div className="rounded-3xl border border-[#D9DFDA] bg-white p-8">
            <div className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#103B32] text-[#B89458]">
              <Compass className="h-5 w-5" aria-hidden="true" />
            </div>
            <h2 className="mt-4 font-serif text-2xl font-semibold text-[#103B32]">Our Vision</h2>
            <p className="mt-3 text-sm leading-relaxed text-[#4C5A54]">
              To build a trusted wellness brand that combines attentive personal care with
              thoughtful digital experiences.
            </p>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <h2 className="font-serif text-3xl font-semibold text-[#103B32]">Core Values</h2>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {CORE_VALUES.map((val) => (
            <div
              key={val.title}
              className="rounded-2xl border border-[#D9DFDA] bg-white p-5"
            >
              <h3 className="font-serif text-lg font-semibold text-[#103B32]">{val.title}</h3>
              <p className="mt-1.5 text-xs leading-relaxed text-[#4C5A54]">{val.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Leadership & Journey */}
      <section className="border-t border-[#D9DFDA] bg-[#DCE7DF]/25 py-16">
        <div className="mx-auto max-w-7xl space-y-14 px-4 sm:px-6 lg:px-8">
          {leaders.length > 0 && (
            <div>
              <h2 className="font-serif text-3xl font-semibold text-[#103B32]">Leadership</h2>
              <div className="mt-6 grid gap-6 md:grid-cols-2">
                {leaders.map((leader) => (
                  <div
                    key={leader.id}
                    className="flex items-start gap-4 rounded-3xl border border-[#D9DFDA] bg-white p-6"
                  >
                    {leader.photo && (
                      <img
                        src={leader.photo}
                        alt={leader.name}
                        width={56}
                        height={56}
                        className="h-14 w-14 shrink-0 rounded-full object-cover"
                      />
                    )}
                    <div>
                      <h3 className="font-serif text-xl font-semibold text-[#103B32]">
                        {leader.name}
                      </h3>
                      <p className="text-xs font-medium text-[#B89458]">{leader.designation}</p>
                      <p className="mt-2 text-sm text-[#4C5A54]">{leader.bio}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div>
            <h2 className="font-serif text-3xl font-semibold text-[#103B32]">
              Company Journey & Stages
            </h2>
            <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {COMPANY_MILESTONES.map((ms) => (
                <div
                  key={ms.phase}
                  className="rounded-2xl border border-[#D9DFDA] bg-white p-5"
                >
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#B89458]">
                    {ms.phase}
                  </p>
                  <h3 className="mt-2 font-serif text-lg font-semibold text-[#103B32]">
                    {ms.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#4C5A54]">{ms.detail}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 rounded-3xl border border-[#D9DFDA] bg-white p-8">
            <div className="space-y-1">
              <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#B89458]">
                <HeartHandshake className="h-4 w-4" aria-hidden="true" />
                Explore Further
              </p>
              <p className="font-serif text-xl font-semibold text-[#103B32]">
                Learn about our functional teams or university recruitment overview
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/team/"
                className="rounded-full border border-[#103B32] px-5 py-2.5 text-sm font-medium text-[#103B32] hover:bg-[#DCE7DF]/40"
              >
                Our Team
              </Link>
              <Link
                href="/campus-hiring/"
                className="inline-flex items-center gap-2 rounded-full bg-[#103B32] px-5 py-2.5 text-sm font-medium text-[#FAF8F3] hover:bg-[#0A2922]"
              >
                Campus Recruitment
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
