"use client";

import Link from "next/link";
import {
  ArrowRight,
  Briefcase,
  ExternalLink,
  GraduationCap,
  Mail,
  ShieldAlert,
  Sparkles,
  Users,
} from "lucide-react";
import { COMPANY, FULLTIME_ROLES, INTERNSHIP_ROLES } from "@/data/site";

const WHY_JOIN = [
  {
    title: "Real Operational Ownership",
    description:
      "Work directly with founders and leads on scheduling, analytics, customer experience, and digital systems.",
    icon: Briefcase,
  },
  {
    title: "Structured Mentorship",
    description:
      "Clear 3-month internship milestones, weekly check-ins, and verified completion documentation.",
    icon: GraduationCap,
  },
  {
    title: "Cross-Functional Exposure",
    description:
      "Collaborate across wellness operations, technology, UI/UX design, and Delhi NCR growth.",
    icon: Users,
  },
  {
    title: "Respectful Work Culture",
    description:
      "Calm, ethical workplace standards with transparent role expectations and flexible hybrid coordination.",
    icon: Sparkles,
  },
];

const HIRING_PROCESS = [
  {
    step: "01",
    title: "External Application",
    detail:
      "Apply through our designated external application form, campus placement cell, or official HR email.",
  },
  {
    step: "02",
    title: "Introductory Call",
    detail: "A 15-minute alignment call covering your background, interests, and availability.",
  },
  {
    step: "03",
    title: "Practical Assessment",
    detail: "A focused role-relevant task or therapy demonstration with our team lead.",
  },
  {
    step: "04",
    title: "Offer & Onboarding",
    detail: "Confirmed mentorship plan, timeline, and formal offer documentation.",
  },
];

const EXTERNAL_PLATFORMS = [
  {
    name: "Official HR Email Application",
    purpose: "Direct resume & portfolio review via contact@rspwellness.in",
    href: `mailto:${COMPANY.email}?subject=${encodeURIComponent(
      "RSP Wellness Career / Internship Application"
    )}`,
  },
  {
    name: "LinkedIn",
    purpose: "Company updates & professional openings",
    href: COMPANY.linkedin,
  },
  {
    name: "Campus Placement Collaboration",
    purpose: "University placement cell coordination",
    href: "/campus-hiring/",
  },
];

const RECRUITMENT_FAQS = [
  {
    q: "Are RSP Wellness internships open to final-year and pre-final-year students?",
    a: "Yes. Students pursuing B.Tech, BCA, BBA, MBA, Design, or related programmes can apply for 3-month internships when cohort openings are active.",
  },
  {
    q: "Why does RSP Wellness use external application platforms or official email?",
    a: "Keeping this website purely static protects student privacy—no resumes or personal candidate data are ever stored in public web files or GitHub repositories.",
  },
  {
    q: "Does RSP charge any registration or security deposit fee?",
    a: "Never. RSP Wellness does not charge candidates any application, interview, registration, or deposit fees at any stage.",
  },
];

export function CareersClient() {
  return (
    <div className="space-y-20">
      {/* 1. Life at RSP */}
      <section className="grid items-center gap-10 lg:grid-cols-2">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C6A46C]">
            Work Culture & Mentorship
          </p>
          <h2 className="mt-2 font-serif text-3xl font-semibold text-[#163D32]">
            Calm Discipline Meets High-Ownership Execution
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-[#202823]/85 sm:text-base">
            We are a compact {COMPANY.teamSizeLabel} team operating across wellness therapy,
            hygiene leadership, client care, and digital tooling in {COMPANY.headquarters}. Every
            contributor sees the direct customer impact of their work—whether preparing a therapy
            room or improving scheduling analytics.
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <Link
              href="/life-at-rsp/"
              className="inline-flex items-center gap-2 rounded-full border border-[#163D32] px-5 py-2.5 text-xs font-semibold text-[#163D32] hover:bg-[#163D32]/5"
            >
              Read Life at RSP
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
            <Link
              href="/technology/"
              className="inline-flex items-center gap-2 rounded-full bg-[#163D32] px-5 py-2.5 text-xs font-semibold text-[#FAF8F3] hover:bg-[#0F2B23]"
            >
              Explore Technology at RSP
            </Link>
          </div>
        </div>
        <div className="overflow-hidden rounded-3xl border border-[#E2DDD0] bg-[#F2EFE7]">
          <img
            src="/images/team-rsp.jpg"
            alt="RSP Wellness team members at our Delhi NCR centre"
            className="aspect-16/10 w-full object-cover"
          />
        </div>
      </section>

      {/* 2. Why Join Us */}
      <section>
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C6A46C]">
          Why Work With RSP?
        </p>
        <h2 className="mt-2 font-serif text-3xl font-semibold text-[#163D32]">
          Built for Learning, Craft & Accountability
        </h2>
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {WHY_JOIN.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="rounded-2xl border border-[#E2DDD0] bg-white/80 p-6"
              >
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#163D32] text-[#C6A46C]">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-4 font-serif text-lg font-semibold text-[#163D32]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm text-[#556058]">{item.description}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* 3. Internships */}
      <section id="internships">
        <div className="flex flex-col justify-between gap-3 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C6A46C]">
              Engineering, Analytics & Growth Opportunities
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-[#163D32]">
              Student Internships (3 Months)
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-[#556058]">
              Confirmed internship structure and upcoming tracks. Click a role to read full
              eligibility, responsibilities, and selection steps.
            </p>
          </div>
          <Link
            href="/campus-hiring/"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#163D32] hover:text-[#C6A46C]"
          >
            Placement Officer Portal
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-7 grid gap-6 sm:grid-cols-2">
          {INTERNSHIP_ROLES.map((role) => (
            <article
              key={role.id}
              className="flex flex-col justify-between rounded-3xl border border-[#E2DDD0] bg-[#F2EFE7]/65 p-6"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="rounded-full bg-[#163D32] px-3 py-1 text-xs font-medium text-[#E5D4B3]">
                    {role.department}
                  </span>
                  <span className="rounded-full border border-[#C6A46C]/60 bg-white px-3 py-1 text-xs font-semibold text-[#163D32]">
                    {role.status} • {role.duration}
                  </span>
                </div>
                <h3 className="mt-3 font-serif text-2xl font-semibold text-[#163D32]">
                  {role.title}
                </h3>
                <p className="mt-1 text-xs text-[#556058]">
                  {role.mode} • Eligibility: {role.eligibility}
                </p>
                <p className="mt-3 text-sm text-[#202823]/85">{role.summary}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {role.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-full border border-[#E2DDD0] bg-white px-3 py-1 text-xs text-[#202823]"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
              <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-[#E2DDD0] pt-4">
                {role.slug && (
                  <Link
                    href={`/careers/${role.slug}/`}
                    className="rounded-full bg-[#163D32] px-5 py-2.5 text-xs font-semibold text-[#FAF8F3] hover:bg-[#0F2B23]"
                  >
                    View Job Description
                  </Link>
                )}
                <a
                  href={`mailto:${COMPANY.email}?subject=${encodeURIComponent(
                    `[${role.jobId}] Application — ${role.title}`
                  )}`}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#163D32] bg-white px-5 py-2.5 text-xs font-semibold text-[#163D32] hover:bg-[#163D32]/5"
                >
                  <Mail className="h-3.5 w-3.5" />
                  Apply via Official Email
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 4. Full-Time Openings */}
      <section id="openings">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C6A46C]">
          Current Openings
        </p>
        <h2 className="mt-2 font-serif text-3xl font-semibold text-[#163D32]">
          Full-Time Roles in {COMPANY.headquarters}
        </h2>
        <div className="mt-7 grid gap-6 md:grid-cols-2">
          {FULLTIME_ROLES.map((role) => (
            <article
              key={role.id}
              className="flex flex-col justify-between rounded-3xl border border-[#E2DDD0] bg-white/90 p-6"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="rounded-full bg-[#163D32]/10 px-3 py-1 text-xs font-semibold text-[#163D32]">
                    {role.department}
                  </span>
                  <span className="text-xs font-medium text-[#C6A46C]">{role.location}</span>
                </div>
                <h3 className="mt-3 font-serif text-2xl font-semibold text-[#163D32]">
                  {role.title}
                </h3>
                <p className="mt-2 text-sm text-[#556058]">{role.summary}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {role.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-full border border-[#E2DDD0] bg-[#FAF8F3] px-3 py-1 text-xs text-[#202823]"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
              <div className="mt-6 border-t border-[#E2DDD0] pt-4">
                <a
                  href={`mailto:${COMPANY.email}?subject=${encodeURIComponent(
                    `[${role.jobId}] Full-Time Application — ${role.title}`
                  )}`}
                  className="inline-flex items-center gap-2 rounded-full bg-[#163D32] px-5 py-2.5 text-xs font-semibold text-[#FAF8F3] hover:bg-[#0F2B23]"
                >
                  <Mail className="h-3.5 w-3.5 text-[#C6A46C]" />
                  Apply via Official Email
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 5. How to Apply & Hiring Procedure */}
      <section className="grid gap-8 lg:grid-cols-12">
        <div className="rounded-3xl border border-[#E2DDD0] bg-[#163D32] p-8 text-[#FAF8F3] lg:col-span-5">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C6A46C]">
            How Students Apply
          </p>
          <h2 className="mt-2 font-serif text-2xl font-semibold sm:text-3xl">
            Privacy-Safe Application Channels
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#FAF8F3]/85">
            To protect applicant privacy, this public static site never collects or stores resumes.
            Use one of our verified external channels below:
          </p>
          <div className="mt-6 space-y-3">
            {EXTERNAL_PLATFORMS.map((platform) => (
              <Link
                key={platform.name}
                href={platform.href}
                className="flex items-center justify-between rounded-2xl border border-[#FAF8F3]/20 bg-[#0F2B23]/70 p-4 text-xs transition-colors hover:border-[#C6A46C]"
              >
                <div>
                  <p className="font-semibold text-[#E5D4B3]">{platform.name}</p>
                  <p className="mt-0.5 text-[#FAF8F3]/75">{platform.purpose}</p>
                </div>
                <ExternalLink className="h-4 w-4 shrink-0 text-[#C6A46C]" />
              </Link>
            ))}
          </div>
        </div>

        <div className="rounded-3xl border border-[#E2DDD0] bg-white/85 p-8 lg:col-span-7">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C6A46C]">
            Hiring Procedure
          </p>
          <h2 className="mt-2 font-serif text-2xl font-semibold text-[#163D32]">
            Transparent 4-Step Selection
          </h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {HIRING_PROCESS.map((item) => (
              <div
                key={item.step}
                className="rounded-2xl border border-[#E2DDD0] bg-[#FAF8F3] p-4"
              >
                <span className="font-serif text-xl font-semibold text-[#C6A46C]">
                  {item.step}
                </span>
                <h3 className="mt-1 font-serif text-base font-semibold text-[#163D32]">
                  {item.title}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-[#556058]">{item.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Recruitment Fraud Awareness */}
      <section className="rounded-3xl border border-[#C6A46C]/60 bg-[#FAF8F3] p-6 sm:p-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div className="flex items-start gap-3">
            <ShieldAlert className="mt-0.5 h-6 w-6 shrink-0 text-[#163D32]" />
            <div>
              <h2 className="font-serif text-xl font-semibold text-[#163D32]">
                Recruitment Fraud Awareness
              </h2>
              <p className="mt-1 max-w-2xl text-sm text-[#556058]">
                {COMPANY.name} never charges application, interview, registration, or security
                deposit fees. Verify all recruitment communication via{" "}
                <a href={`mailto:${COMPANY.email}`} className="underline text-[#163D32]">
                  {COMPANY.email}
                </a>
                .
              </p>
            </div>
          </div>
          <Link
            href="/recruitment-policy/"
            className="shrink-0 rounded-full border border-[#163D32] px-5 py-2.5 text-xs font-semibold text-[#163D32] hover:bg-[#163D32]/5"
          >
            Read Policy
          </Link>
        </div>
      </section>

      {/* 7. Recruitment FAQs */}
      <section>
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C6A46C]">
          Internship FAQs
        </p>
        <h2 className="mt-2 font-serif text-3xl font-semibold text-[#163D32]">
          Questions From Students & Applicants
        </h2>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {RECRUITMENT_FAQS.map((item) => (
            <div
              key={item.q}
              className="rounded-2xl border border-[#E2DDD0] bg-white/80 p-6"
            >
              <h3 className="font-serif text-lg font-semibold text-[#163D32]">{item.q}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#556058]">{item.a}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
