import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Compass, HeartHandshake, ShieldCheck, Sparkles, Target } from "lucide-react";
import { COMPANY, COMPANY_MILESTONES, CORE_VALUES, TEAM_MEMBERS } from "@/data/site";
import { Reveal } from "@/components/Reveal";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Company overview, mission, vision, core values, leadership, and milestone journey of RSP Wellness in Delhi NCR.",
};

export default function AboutPage() {
  const leaders = TEAM_MEMBERS.filter((m) => m.department === "Leadership");

  return (
    <div className="pb-20">
      <section className="border-b border-[#E2DDD0] bg-[#163D32] py-16 text-[#FAF8F3] sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C6A46C]">
            About {COMPANY.name}
          </p>
          <h1 className="mt-3 max-w-3xl font-serif text-4xl font-semibold sm:text-5xl">
            Professional Care. Personal Wellness.
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#FAF8F3]/85 sm:text-base">
            Founded in {COMPANY.founded} in {COMPANY.headquarters}, RSP Wellness delivers dependable
            massage and recovery care tailored for individuals, busy professionals, and corporate
            teams.
          </p>
        </div>
      </section>

      {/* Company Overview & Story */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid items-start gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-6 space-y-4 text-sm leading-relaxed text-[#202823]/85 sm:text-base">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C6A46C]">
              Our Story
            </p>
            <h2 className="font-serif text-3xl font-semibold text-[#163D32]">
              Why We Established RSP Wellness
            </h2>
            <p>
              Finding trustworthy, unhurried wellness care in {COMPANY.headquarters} often meant
              navigating inconsistent hygiene, unclear pricing, or inconvenient travel.
            </p>
            <p>
              We established {COMPANY.name} to combine calm sanctuary hospitality with reliable
              operations. Clients can schedule a 30-minute head or foot session between meetings,
              book a 60-minute full-body therapy at home, visit our Connaught Place centre, or bring
              guided wellness programmes to their office.
            </p>
          </Reveal>

          <Reveal delay={0.08} className="lg:col-span-6">
            <div className="rounded-3xl border border-[#E2DDD0] bg-white/90 p-6 sm:p-8">
              <h3 className="font-serif text-xl font-semibold text-[#163D32]">
                Company Overview
              </h3>
              <dl className="mt-4 divide-y divide-[#E2DDD0] text-sm">
                {[
                  ["Business Name", COMPANY.name],
                  ["Category", COMPANY.businessType],
                  ["Establishment Year", COMPANY.founded],
                  ["Operating Region", COMPANY.headquarters],
                  ["Team Size", COMPANY.teamSizeLabel],
                  ["Business Model", COMPANY.businessModel],
                  ["Official Email", COMPANY.email],
                ].map(([label, val]) => (
                  <div key={label} className="flex justify-between gap-4 py-2.5">
                    <dt className="text-[#556058]">{label}</dt>
                    <dd className="text-right font-medium text-[#163D32]">{val}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="border-y border-[#E2DDD0] bg-[#F2EFE7]/55 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid gap-6 md:grid-cols-2">
          <div className="rounded-3xl border border-[#E2DDD0] bg-[#FAF8F3] p-8">
            <div className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#163D32] text-[#C6A46C]">
              <Target className="h-5 w-5" />
            </div>
            <h2 className="mt-4 font-serif text-2xl font-semibold text-[#163D32]">Our Mission</h2>
            <p className="mt-3 text-sm leading-relaxed text-[#556058]">
              To make professional wellness services more accessible through responsible service
              delivery, transparent communication, strict hygiene standards, and convenient
              technology.
            </p>
          </div>
          <div className="rounded-3xl border border-[#E2DDD0] bg-[#FAF8F3] p-8">
            <div className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#163D32] text-[#C6A46C]">
              <Compass className="h-5 w-5" />
            </div>
            <h2 className="mt-4 font-serif text-2xl font-semibold text-[#163D32]">Our Vision</h2>
            <p className="mt-3 text-sm leading-relaxed text-[#556058]">
              To build a trusted wellness brand in India that combines attentive personal care with
              thoughtful digital experiences and meaningful career opportunities.
            </p>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <h2 className="font-serif text-3xl font-semibold text-[#163D32]">Core Values</h2>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {CORE_VALUES.map((val) => (
            <div
              key={val.title}
              className="rounded-2xl border border-[#E2DDD0] bg-white/80 p-5"
            >
              <h3 className="font-serif text-lg font-semibold text-[#163D32]">{val.title}</h3>
              <p className="mt-1.5 text-xs leading-relaxed text-[#556058]">{val.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Leadership & Journey */}
      <section className="border-t border-[#E2DDD0] bg-[#F2EFE7]/45 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-14">
          <div>
            <h2 className="font-serif text-3xl font-semibold text-[#163D32]">
              Leadership & Founding Team
            </h2>
            <div className="mt-6 grid gap-6 md:grid-cols-2">
              {leaders.map((leader) => (
                <div
                  key={leader.id}
                  className="rounded-3xl border border-[#E2DDD0] bg-white p-6 flex items-start gap-4"
                >
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-[#C6A46C]/60 bg-[#163D32] font-serif text-lg font-semibold text-[#E5D4B3]">
                    {leader.initials}
                  </div>
                  <div>
                    <h3 className="font-serif text-xl font-semibold text-[#163D32]">
                      {leader.name}
                    </h3>
                    <p className="text-xs font-medium text-[#C6A46C]">{leader.designation}</p>
                    <p className="mt-2 text-sm text-[#556058]">{leader.bio}</p>
                    <p className="mt-1 text-xs text-[#202823]/75">{leader.responsibility}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h2 className="font-serif text-3xl font-semibold text-[#163D32]">
              Company Journey & Milestones
            </h2>
            <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {COMPANY_MILESTONES.map((ms) => (
                <div
                  key={ms.phase}
                  className="rounded-2xl border border-[#E2DDD0] bg-[#FAF8F3] p-5"
                >
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#C6A46C]">
                    {ms.phase}
                  </p>
                  <h3 className="mt-2 font-serif text-lg font-semibold text-[#163D32]">
                    {ms.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#556058]">{ms.detail}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-3xl border border-[#E2DDD0] bg-white p-8 flex flex-wrap items-center justify-between gap-4">
            <div className="space-y-1">
              <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#C6A46C]">
                <HeartHandshake className="h-4 w-4" />
                Explore Further
              </p>
              <p className="font-serif text-xl font-semibold text-[#163D32]">
                Meet our 11-member team or explore campus partnerships
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/team/"
                className="rounded-full border border-[#163D32] px-5 py-2.5 text-sm font-medium text-[#163D32] hover:bg-[#163D32]/5"
              >
                Our Team
              </Link>
              <Link
                href="/campus-hiring/"
                className="inline-flex items-center gap-2 rounded-full bg-[#163D32] px-5 py-2.5 text-sm font-medium text-[#FAF8F3] hover:bg-[#0F2B23]"
              >
                Campus Recruitment
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
