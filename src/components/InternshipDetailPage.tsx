import Link from "next/link";
import { ArrowLeft, CheckCircle2, ExternalLink, Info, Mail, ShieldAlert } from "lucide-react";
import { COMPANY } from "@/data/company";
import type { JobRole } from "@/data/careers";
import { Breadcrumbs } from "./Breadcrumbs";

export function InternshipDetailPage({ role }: { role: JobRole }) {
  const applyMailto = `mailto:${COMPANY.hrEmail}?subject=${encodeURIComponent(
    `Enquiry [${role.jobId}] — ${role.title}`
  )}`;

  return (
    <div className="pb-20">
      <section className="border-b border-[#D9DFDA] bg-[#103B32] py-14 text-[#FAF8F3] sm:py-18">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[
              { label: "Careers", href: "/careers/" },
              { label: role.title },
            ]}
          />
          <div className="mt-2 flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-[#B89458] px-3 py-1 text-xs font-semibold text-[#0A2922]">
              {role.department}
            </span>
            <span className="rounded-full border border-[#FAF8F3]/30 px-3 py-1 text-xs">
              Job ID: {role.jobId}
            </span>
            <span className="rounded-full border border-[#FAF8F3]/30 px-3 py-1 text-xs">
              {role.confirmedOpen ? "Active Opening" : "Role Template (Not Currently Open)"}
            </span>
          </div>
          <h1 className="mt-4 font-serif text-3xl font-semibold sm:text-5xl">{role.title}</h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#FAF8F3]/85">
            {role.summary}
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-5xl space-y-10 px-4 py-12 sm:px-6 lg:px-8">
        {!role.confirmedOpen && (
          <div className="flex items-start gap-3 rounded-2xl border border-[#B89458]/60 bg-white p-5 text-sm text-[#4C5A54]">
            <Info className="mt-0.5 h-5 w-5 shrink-0 text-[#B89458]" aria-hidden="true" />
            <p>
              <strong className="text-[#103B32]">Recruitment Status:</strong> This specification is
              published for university placement reference and is{" "}
              <strong>not currently accepting applications</strong>. Confirmed dates, stipend, and
              an external application link will be published here when a cohort opens.
            </p>
          </div>
        )}

        <div className="grid gap-4 rounded-3xl border border-[#D9DFDA] bg-white p-6 text-sm sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <p className="text-xs text-[#4C5A54]">Duration</p>
            <p className="mt-1 font-semibold text-[#103B32]">{role.duration}</p>
          </div>
          <div>
            <p className="text-xs text-[#4C5A54]">Work Mode & Location</p>
            <p className="mt-1 font-semibold text-[#103B32]">
              {role.workMode} • {role.location}
            </p>
          </div>
          <div>
            <p className="text-xs text-[#4C5A54]">Stipend</p>
            <p className="mt-1 font-semibold text-[#103B32]">{role.stipend}</p>
          </div>
          <div>
            <p className="text-xs text-[#4C5A54]">Working Hours</p>
            <p className="mt-1 font-semibold text-[#103B32]">{role.workingHours}</p>
          </div>
          <div className="sm:col-span-2">
            <p className="text-xs text-[#4C5A54]">Eligibility</p>
            <p className="mt-1 font-medium text-[#1D2925]">{role.eligibility}</p>
          </div>
          <div>
            <p className="text-xs text-[#4C5A54]">Application Deadline</p>
            <p className="mt-1 font-medium text-[#1D2925]">{role.deadline}</p>
          </div>
          <div>
            <p className="text-xs text-[#4C5A54]">Mentorship Department</p>
            <p className="mt-1 font-medium text-[#1D2925]">{role.mentorDepartment}</p>
          </div>
        </div>

        <div className="grid gap-8 md:grid-cols-2">
          <div className="rounded-3xl border border-[#D9DFDA] bg-white p-7">
            <h2 className="font-serif text-2xl font-semibold text-[#103B32]">
              Responsibilities
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-[#4C5A54]">
              {role.responsibilities.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#103B32]" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-6">
            <div className="rounded-3xl border border-[#D9DFDA] bg-white p-7">
              <h2 className="font-serif text-2xl font-semibold text-[#103B32]">
                Required Skills
              </h2>
              <div className="mt-4 flex flex-wrap gap-2">
                {role.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full border border-[#B89458]/50 bg-[#FAF8F3] px-3.5 py-1.5 text-xs font-medium text-[#103B32]"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            <div className="rounded-3xl border border-[#D9DFDA] bg-white p-7">
              <h2 className="font-serif text-2xl font-semibold text-[#103B32]">
                Selection Procedure
              </h2>
              <ol className="mt-3 list-inside list-decimal space-y-1.5 text-sm text-[#4C5A54]">
                {role.selectionProcedure.map((step) => (
                  <li key={step}>{step}</li>
                ))}
              </ol>
            </div>
          </div>
        </div>

        <div className="rounded-3xl border border-[#B89458]/60 bg-white p-7">
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
            <div>
              <h2 className="font-serif text-2xl font-semibold text-[#103B32]">
                Application Channel
              </h2>
              <p className="mt-1 max-w-xl text-sm text-[#4C5A54]">
                {role.confirmedOpen && role.externalApplicationUrl
                  ? "Apply directly via our approved external application portal."
                  : "No resumes or personal files are hosted on this website. Reach our HR desk for upcoming cohort timelines."}
              </p>
            </div>
            {role.confirmedOpen && role.externalApplicationUrl ? (
              <a
                href={role.externalApplicationUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#103B32] px-6 py-3 text-sm font-medium text-[#FAF8F3] hover:bg-[#0A2922]"
              >
                Apply Externally
                <ExternalLink className="h-4 w-4 text-[#B89458]" aria-hidden="true" />
              </a>
            ) : (
              <a
                href={applyMailto}
                className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#103B32] px-6 py-3 text-sm font-medium text-[#FAF8F3] hover:bg-[#0A2922]"
              >
                <Mail className="h-4 w-4 text-[#B89458]" aria-hidden="true" />
                Enquire via Official HR Email
              </a>
            )}
          </div>
          <p className="mt-4 flex items-center gap-2 border-t border-[#D9DFDA] pt-4 text-xs text-[#4C5A54]">
            <ShieldAlert className="h-4 w-4 shrink-0 text-[#B89458]" aria-hidden="true" />
            <span>
              Zero-fee policy: {COMPANY.name} never charges candidates any application, interview,
              or security deposit fees.
            </span>
          </p>
        </div>

        <div>
          <Link
            href="/careers/"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#103B32] hover:text-[#735624]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back to Careers
          </Link>
        </div>
      </section>
    </div>
  );
}
