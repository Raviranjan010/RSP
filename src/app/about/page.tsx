import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2, HeartHandshake, ShieldCheck, Sparkles, Users } from "lucide-react";
import { COMPANY } from "@/data/site";
import { Reveal } from "@/components/Reveal";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about RSP Wellness—founded in 2026 in Delhi NCR to provide transparent, hygienic home massage and wellness centre services.",
};

const OBJECTIVES = [
  {
    title: "Consistent Hygiene & Preparation",
    body: "Freshly laundered organic cotton linens, sanitized equipment, and sealed botanical oils for every single appointment.",
    icon: Sparkles,
  },
  {
    title: "Dual-Mode Convenience",
    body: "Choose between calm, sound-insulated treatment suites in Connaught Place or punctual home visits across Delhi NCR.",
    icon: HeartHandshake,
  },
  {
    title: "Vetted Specialists & Conduct",
    body: "A cohesive 10–12 member team of trained therapists, hygiene leads, and coordinators prioritizing client comfort and privacy.",
    icon: ShieldCheck,
  },
];

export default function AboutPage() {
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

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <Reveal>
            <h2 className="font-serif text-3xl font-semibold text-[#163D32]">
              Why We Started RSP Wellness
            </h2>
            <div className="mt-5 space-y-4 text-sm leading-relaxed text-[#202823]/85 sm:text-base">
              <p>
                Finding trustworthy, unhurried wellness care in a fast-moving metropolitan region
                like {COMPANY.headquarters} often meant navigating inconsistent hygiene, unclear
                pricing, or long commutes.
              </p>
              <p>
                We built {COMPANY.name} to combine calm sanctuary hospitality with reliable
                operations. Clients can book a 30-minute head or foot session between meetings,
                schedule a 60-minute Swedish, Deep Tissue, or Aromatherapy massage at home, or bring
                guided wellness sessions into their office.
              </p>
              <p>
                Today, our core group of <strong>{COMPANY.teamSizeLabel}</strong> manages therapy
                delivery, hygiene quality, client scheduling, and campus mentorship programs
                across {COMPANY.serviceAreas.join(", ")}.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="overflow-hidden rounded-3xl border border-[#E2DDD0] bg-[#F2EFE7]">
              <img
                src="/images/team-rsp.jpg"
                alt="RSP Wellness team at our Delhi NCR reception"
                className="aspect-16/10 w-full object-cover"
              />
            </div>
          </Reveal>
        </div>
      </section>

      <section className="border-y border-[#E2DDD0] bg-[#F2EFE7]/55 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-serif text-3xl font-semibold text-[#163D32]">
            Our Operating Principles
          </h2>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {OBJECTIVES.map((obj, idx) => {
              const Icon = obj.icon;
              return (
                <Reveal key={obj.title} delay={idx * 0.06}>
                  <div className="h-full rounded-3xl border border-[#E2DDD0] bg-[#FAF8F3] p-6">
                    <div className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#163D32] text-[#C6A46C]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="mt-4 font-serif text-xl font-semibold text-[#163D32]">
                      {obj.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#556058]">{obj.body}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pt-16 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-[#E2DDD0] bg-white/80 p-8 sm:p-10">
          <div className="grid gap-8 md:grid-cols-2 md:items-center">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-[#C6A46C]">
                Coverage & Presence
              </p>
              <h2 className="mt-2 font-serif text-2xl font-semibold text-[#163D32] sm:text-3xl">
                Serving Individuals & Corporates Across {COMPANY.headquarters}
              </h2>
              <ul className="mt-5 space-y-2.5 text-sm text-[#202823]/85">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-[#163D32]" />
                  <span>Wellness Centre: {COMPANY.address}</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-[#163D32]" />
                  <span>Home Services: {COMPANY.serviceAreas.join(", ")}</span>
                </li>
                <li className="flex items-center gap-2">
                  <Users className="h-4 w-4 text-[#163D32]" />
                  <span>Active Team: {COMPANY.teamSizeLabel}</span>
                </li>
              </ul>
            </div>
            <div className="flex flex-wrap gap-3 md:justify-end">
              <Link
                href="/team/"
                className="rounded-full border border-[#163D32] px-6 py-3 text-sm font-medium text-[#163D32] hover:bg-[#163D32]/5"
              >
                Meet Our Team
              </Link>
              <Link
                href="/booking/"
                className="inline-flex items-center gap-2 rounded-full bg-[#163D32] px-6 py-3 text-sm font-medium text-[#FAF8F3] hover:bg-[#0F2B23]"
              >
                Book a Session
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
