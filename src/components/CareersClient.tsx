import Link from "next/link";
import {
  ArrowRight,
  Briefcase,
  ExternalLink,
  GraduationCap,
  Info,
  Mail,
  ShieldAlert,
  Sparkles,
  Users,
} from "lucide-react";
import { COMPANY } from "@/data/company";
import { ACTIVE_INTERNSHIP_ROLES, INTERNSHIP_ROLES } from "@/data/careers";
import { SOCIAL_LINKS } from "@/data/social";

const WHY_JOIN = [
  {
    title: "Operational Ownership",
    description:
      "Contribute to real workflows across service discovery, scheduling, analytics, and hospitality.",
    icon: Briefcase,
  },
  {
    title: "Structured Mentorship",
    description:
      "Defined internship goals, regular reviews, and practical engineering or analytics feedback.",
    icon: GraduationCap,
  },
  {
    title: "Cross-Functional Work",
    description:
      "Collaborate directly with operations, customer support, and technical leads.",
    icon: Users,
  },
  {
    title: "Respectful Environment",
    description:
      "Ethical standards, transparent expectations, and zero-fee hiring commitments.",
    icon: Sparkles,
  },
];

const HIRING_PROCEDURE = [
  {
    step: "01",
    title: "Approved External Application",
    detail:
      "When an opening is active, applicants apply through the listed external application platform.",
  },
  {
    step: "02",
    title: "Profile & Project Review",
    detail:
      "Shortlisting based on relevant coursework, practical projects, and availability.",
  },
  {
    step: "03",
    title: "Discussion & Task",
    detail:
      "An introductory conversation followed by a focused, role-relevant assessment.",
  },
  {
    step: "04",
    title: "Confirmation & Onboarding",
    detail:
      "Formal offer documentation, mentorship assignment, and clear schedule confirmation.",
  },
];

const RECRUITMENT_FAQS = [
  {
    q: "How do I know when an internship opening is active?",
    a: "Confirmed openings are marked as Active on this page along with an official external application link and deadline.",
  },
  {
    q: "Why does RSP Wellness use external platforms instead of storing resumes here?",
    a: "This static website never collects or stores candidate resumes or personal files in public code repositories.",
  },
  {
    q: "Does RSP charge any application or registration fee?",
    a: "Never. RSP Wellness does not charge candidates any fee at any stage of recruitment.",
  },
];

export function CareersClient() {
  return (
    <div className="space-y-20">
      {/* Culture & Technology Link */}
      <section className="grid items-center gap-10 lg:grid-cols-2">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#735624]">
            Work Culture & Mentorship
          </p>
          <h2 className="mt-2 font-serif text-3xl font-semibold text-[#103B32]">
            Calm Hospitality Meets Practical Engineering & Analytics
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-[#1D2925]/85 sm:text-base">
            Our {COMPANY.teamSizeLabel} organization in {COMPANY.headquarters} combines personal
            wellness services with operational tooling and data reporting. Explore how our
            technology projects support service quality.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href="/life-at-rsp/"
              className="inline-flex items-center gap-2 rounded-full border border-[#103B32] px-5 py-2.5 text-xs font-semibold text-[#103B32] hover:bg-[#DCE7DF]/40"
            >
              Life at RSP
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
            <Link
              href="/technology/"
              className="inline-flex items-center gap-2 rounded-full bg-[#103B32] px-5 py-2.5 text-xs font-semibold text-[#FAF8F3] hover:bg-[#0A2922]"
            >
              Explore Technology at RSP
            </Link>
          </div>
        </div>

        <div className="overflow-hidden rounded-3xl border border-[#D9DFDA] bg-white">
          <img
            src="/images/services/corporate-wellness.webp"
            alt="Illustrative RSP Wellness modern collaborative lounge environment"
            width={960}
            height={720}
            loading="lazy"
            className="aspect-4/3 w-full object-cover"
          />
          <p className="px-5 py-3 text-xs text-[#4C5A54]">
            Illustrative workplace aesthetic.
          </p>
        </div>
      </section>

      {/* Why Work With RSP */}
      <section>
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#735624]">
          Why Work With RSP
        </p>
        <h2 className="mt-2 font-serif text-3xl font-semibold text-[#103B32]">
          Built for Learning, Craft & Accountability
        </h2>
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {WHY_JOIN.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="rounded-2xl border border-[#D9DFDA] bg-white p-6"
              >
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#103B32] text-[#B89458]">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="mt-4 font-serif text-lg font-semibold text-[#103B32]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm text-[#4C5A54]">{item.description}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Active Openings OR Professional No Current Openings State */}
      <section id="openings">
        <div className="flex flex-col justify-between gap-3 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#735624]">
              Openings & Internship Tracks
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-[#103B32]">
              Current Recruitment Status
            </h2>
          </div>
          <Link
            href="/campus-hiring/"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#103B32] hover:text-[#735624]"
          >
            Placement Officer Portal
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        {ACTIVE_INTERNSHIP_ROLES.length === 0 ? (
          <div className="mt-7 rounded-3xl border border-[#D9DFDA] bg-white p-7 sm:p-9">
            <div className="flex items-start gap-3">
              <Info className="mt-1 h-6 w-6 shrink-0 text-[#B89458]" aria-hidden="true" />
              <div>
                <span className="inline-block rounded-full bg-[#DCE7DF] px-3 py-1 text-xs font-semibold text-[#103B32]">
                  No Current Openings
                </span>
                <h3 className="mt-3 font-serif text-2xl font-semibold text-[#103B32]">
                  No Active Public Vacancies at This Time
                </h3>
                <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#4C5A54]">
                  We publish vacancies only when mentors, duration, stipend, and cohort dates are
                  formally confirmed. You may still review our structured internship role templates
                  below or contact our HR desk at{" "}
                  <a href={`mailto:${COMPANY.hrEmail}`} className="underline text-[#103B32]">
                    {COMPANY.hrEmail}
                  </a>{" "}
                  for upcoming cohort enquiries.
                </p>
              </div>
            </div>
          </div>
        ) : (
          <div className="mt-7 grid gap-6 md:grid-cols-2">
            {ACTIVE_INTERNSHIP_ROLES.map((role) => (
              <article
                key={role.jobId}
                className="flex flex-col justify-between rounded-3xl border border-[#D9DFDA] bg-white p-6"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-full bg-[#103B32] px-3 py-1 text-xs font-medium text-[#E7D7BA]">
                      {role.department}
                    </span>
                    <span className="text-xs font-semibold text-[#103B32]">
                      Active • {role.duration}
                    </span>
                  </div>
                  <h3 className="mt-3 font-serif text-2xl font-semibold text-[#103B32]">
                    {role.title}
                  </h3>
                  <p className="mt-1 text-xs text-[#4C5A54]">
                    {role.location} • {role.workMode}
                  </p>
                  <p className="mt-3 text-sm text-[#1D2925]/85">{role.summary}</p>
                </div>
                <div className="mt-6 flex flex-wrap gap-3 border-t border-[#D9DFDA] pt-4">
                  <Link
                    href={`/careers/${role.slug}/`}
                    className="rounded-full bg-[#103B32] px-5 py-2.5 text-xs font-semibold text-[#FAF8F3] hover:bg-[#0A2922]"
                  >
                    View Job Description
                  </Link>
                  {role.externalApplicationUrl && (
                    <a
                      href={role.externalApplicationUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full border border-[#103B32] px-5 py-2.5 text-xs font-semibold text-[#103B32] hover:bg-[#DCE7DF]/40"
                    >
                      Apply Externally
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
        )}

        {/* Role Templates Preview for Students & Placement Cells */}
        <div className="mt-10">
          <h3 className="font-serif text-2xl font-semibold text-[#103B32]">
            Engineering & Analytics Internship Role Specifications
          </h3>
          <p className="mt-1 text-sm text-[#4C5A54]">
            Preview the role templates we use for university recruitment cohorts.
          </p>
          <div className="mt-5 grid gap-6 md:grid-cols-2">
            {INTERNSHIP_ROLES.map((role) => (
              <article
                key={role.jobId}
                className="flex flex-col justify-between rounded-3xl border border-[#D9DFDA] bg-[#DCE7DF]/30 p-6"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="rounded-full bg-[#103B32] px-3 py-1 text-xs font-medium text-[#E7D7BA]">
                      {role.department}
                    </span>
                    <span className="rounded-full border border-[#D9DFDA] bg-white px-3 py-1 text-xs font-semibold text-[#4C5A54]">
                      {role.confirmedOpen ? "Active Opening" : "Not Currently Accepting"}
                    </span>
                  </div>
                  <h4 className="mt-3 font-serif text-xl font-semibold text-[#103B32]">
                    {role.title}
                  </h4>
                  <p className="mt-1 text-xs text-[#4C5A54]">
                    Job ID: {role.jobId} • {role.eligibility}
                  </p>
                  <p className="mt-3 text-sm text-[#1D2925]/85">{role.summary}</p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {role.skills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-full border border-[#D9DFDA] bg-white px-3 py-1 text-xs text-[#1D2925]"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="mt-6 border-t border-[#D9DFDA] pt-4">
                  <Link
                    href={`/careers/${role.slug}/`}
                    className="inline-flex items-center gap-2 rounded-full border border-[#103B32] bg-white px-5 py-2.5 text-xs font-semibold text-[#103B32] hover:bg-[#103B32] hover:text-[#FAF8F3]"
                  >
                    Read Full Role Specification
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Official Recruitment Contact & Hiring Procedure */}
      <section className="grid gap-8 lg:grid-cols-12">
        <div className="rounded-3xl border border-[#D9DFDA] bg-[#103B32] p-8 text-[#FAF8F3] lg:col-span-5">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#E7D7BA]">
            Official Recruitment Contact
          </p>
          <h2 className="mt-2 font-serif text-2xl font-semibold sm:text-3xl">
            Privacy-Safe Application Approach
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#FAF8F3]/85">
            Active vacancies link to approved external application forms so resumes and student data
            are never stored in this static website.
          </p>
          <div className="mt-6 space-y-3">
            <a
              href={`mailto:${COMPANY.hrEmail}?subject=${encodeURIComponent(
                "RSP Wellness Recruitment Enquiry"
              )}`}
              className="flex items-center justify-between rounded-2xl border border-[#FAF8F3]/20 bg-[#0A2922]/80 p-4 text-xs transition-colors hover:border-[#B89458]"
            >
              <div>
                <p className="font-semibold text-[#E7D7BA]">Official HR Email</p>
                <p className="mt-0.5 text-[#FAF8F3]/80">{COMPANY.hrEmail}</p>
              </div>
              <Mail className="h-4 w-4 shrink-0 text-[#B89458]" aria-hidden="true" />
            </a>

            <Link
              href="/campus-hiring/"
              className="flex items-center justify-between rounded-2xl border border-[#FAF8F3]/20 bg-[#0A2922]/80 p-4 text-xs transition-colors hover:border-[#B89458]"
            >
              <div>
                <p className="font-semibold text-[#E7D7BA]">University Placement Cells</p>
                <p className="mt-0.5 text-[#FAF8F3]/80">Campus Recruitment Portal</p>
              </div>
              <ArrowRight className="h-4 w-4 shrink-0 text-[#B89458]" aria-hidden="true" />
            </Link>

            {SOCIAL_LINKS.linkedin && (
              <a
                href={SOCIAL_LINKS.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between rounded-2xl border border-[#FAF8F3]/20 bg-[#0A2922]/80 p-4 text-xs transition-colors hover:border-[#B89458]"
              >
                <div>
                  <p className="font-semibold text-[#E7D7BA]">LinkedIn</p>
                  <p className="mt-0.5 text-[#FAF8F3]/80">Company hiring updates</p>
                </div>
                <ExternalLink className="h-4 w-4 shrink-0 text-[#B89458]" aria-hidden="true" />
              </a>
            )}
          </div>
        </div>

        <div className="rounded-3xl border border-[#D9DFDA] bg-white p-8 lg:col-span-7">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#735624]">
            Hiring Procedure
          </p>
          <h2 className="mt-2 font-serif text-2xl font-semibold text-[#103B32]">
            Transparent 4-Step Selection
          </h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {HIRING_PROCEDURE.map((item) => (
              <div
                key={item.step}
                className="rounded-2xl border border-[#D9DFDA] bg-[#FAF8F3] p-4"
              >
                <span className="font-serif text-xl font-semibold text-[#735624]">
                  {item.step}
                </span>
                <h3 className="mt-1 font-serif text-base font-semibold text-[#103B32]">
                  {item.title}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-[#4C5A54]">{item.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Recruitment Fraud Awareness */}
      <section className="rounded-3xl border border-[#B89458]/60 bg-white p-6 sm:p-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div className="flex items-start gap-3">
            <ShieldAlert className="mt-0.5 h-6 w-6 shrink-0 text-[#103B32]" aria-hidden="true" />
            <div>
              <h2 className="font-serif text-xl font-semibold text-[#103B32]">
                Recruitment Fraud Awareness
              </h2>
              <p className="mt-1 max-w-2xl text-sm text-[#4C5A54]">
                {COMPANY.name} never charges application, interview, registration, or security
                deposit fees. Verify all recruitment communications via{" "}
                <a href={`mailto:${COMPANY.hrEmail}`} className="underline text-[#103B32]">
                  {COMPANY.hrEmail}
                </a>
                .
              </p>
            </div>
          </div>
          <Link
            href="/recruitment-policy/"
            className="shrink-0 rounded-full border border-[#103B32] px-5 py-2.5 text-xs font-semibold text-[#103B32] hover:bg-[#DCE7DF]/40"
          >
            Read Policy
          </Link>
        </div>
      </section>

      {/* Recruitment FAQs */}
      <section>
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#735624]">
          Internship FAQs
        </p>
        <h2 className="mt-2 font-serif text-3xl font-semibold text-[#103B32]">
          Questions From Students & Applicants
        </h2>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {RECRUITMENT_FAQS.map((item) => (
            <div
              key={item.q}
              className="rounded-2xl border border-[#D9DFDA] bg-white p-6"
            >
              <h3 className="font-serif text-lg font-semibold text-[#103B32]">{item.q}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#4C5A54]">{item.a}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
