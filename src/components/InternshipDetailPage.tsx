import Link from "next/link";
import { ArrowLeft, CheckCircle2, Mail, ShieldAlert } from "lucide-react";
import { COMPANY, type JobRole } from "@/data/site";

export function InternshipDetailPage({ role }: { role: JobRole }) {
  const applyMailto = `mailto:${COMPANY.email}?subject=${encodeURIComponent(
    `Application [${role.jobId}] — ${role.title}`
  )}&body=${encodeURIComponent(
    `Hello ${COMPANY.name} Hiring Team,\n\nI would like to apply for ${role.title} (${role.jobId}).\n\nFull Name:\nUniversity & Degree:\nGraduation Year:\nLinkedIn URL:\nGitHub / Portfolio URL:\nNote: I have attached my resume PDF.`
  )}`;

  return (
    <div className="pb-20">
      <section className="border-b border-[#E2DDD0] bg-[#163D32] py-14 text-[#FAF8F3] sm:py-18">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <Link
            href="/careers/"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#E5D4B3] hover:underline"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to Careers
          </Link>
          <div className="mt-4 flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-[#C6A46C] px-3 py-1 text-xs font-semibold text-[#0F2B23]">
              {role.department}
            </span>
            <span className="rounded-full border border-[#FAF8F3]/30 px-3 py-1 text-xs">
              Job ID: {role.jobId}
            </span>
            <span className="rounded-full border border-[#FAF8F3]/30 px-3 py-1 text-xs">
              Status: {role.status}
            </span>
          </div>
          <h1 className="mt-4 font-serif text-3xl font-semibold sm:text-5xl">{role.title}</h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#FAF8F3]/85">
            {role.summary}
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8 space-y-10">
        <div className="grid gap-4 rounded-3xl border border-[#E2DDD0] bg-white/90 p-6 sm:grid-cols-2 lg:grid-cols-4 text-sm">
          <div>
            <p className="text-xs text-[#556058]">Duration</p>
            <p className="mt-1 font-semibold text-[#163D32]">{role.duration}</p>
          </div>
          <div>
            <p className="text-xs text-[#556058]">Mode & Location</p>
            <p className="mt-1 font-semibold text-[#163D32]">{role.mode}</p>
          </div>
          <div>
            <p className="text-xs text-[#556058]">Stipend</p>
            <p className="mt-1 font-semibold text-[#163D32]">{role.stipend}</p>
          </div>
          <div>
            <p className="text-xs text-[#556058]">Working Hours</p>
            <p className="mt-1 font-semibold text-[#163D32]">{role.workingHours}</p>
          </div>
          <div className="sm:col-span-2">
            <p className="text-xs text-[#556058]">Eligibility</p>
            <p className="mt-1 font-medium text-[#202823]">{role.eligibility}</p>
          </div>
          <div>
            <p className="text-xs text-[#556058]">Application Deadline</p>
            <p className="mt-1 font-medium text-[#202823]">{role.deadline}</p>
          </div>
          <div>
            <p className="text-xs text-[#556058]">Reporting / Mentorship</p>
            <p className="mt-1 font-medium text-[#202823]">{role.mentorDepartment}</p>
          </div>
        </div>

        <div className="grid gap-8 md:grid-cols-2">
          <div className="rounded-3xl border border-[#E2DDD0] bg-white/85 p-7">
            <h2 className="font-serif text-2xl font-semibold text-[#163D32]">
              Key Responsibilities
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-[#556058]">
              {role.responsibilities.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#163D32]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-6">
            <div className="rounded-3xl border border-[#E2DDD0] bg-white/85 p-7">
              <h2 className="font-serif text-2xl font-semibold text-[#163D32]">
                Required Skills
              </h2>
              <div className="mt-4 flex flex-wrap gap-2">
                {role.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full border border-[#C6A46C]/50 bg-[#FAF8F3] px-3.5 py-1.5 text-xs font-medium text-[#163D32]"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            <div className="rounded-3xl border border-[#E2DDD0] bg-white/85 p-7">
              <h2 className="font-serif text-2xl font-semibold text-[#163D32]">
                Selection Process
              </h2>
              <ol className="mt-3 list-decimal list-inside space-y-1.5 text-sm text-[#556058]">
                {role.selectionProcess.map((step) => (
                  <li key={step}>{step}</li>
                ))}
              </ol>
            </div>
          </div>
        </div>

        <div className="rounded-3xl border border-[#C6A46C]/60 bg-[#FAF8F3] p-7">
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
            <div>
              <h2 className="font-serif text-2xl font-semibold text-[#163D32]">
                How to Apply Safely
              </h2>
              <p className="mt-1 max-w-xl text-sm text-[#556058]">
                Submit your application via our official HR email or through your university
                placement cell. No resumes or candidate data are stored on this static website.
              </p>
            </div>
            <a
              href={applyMailto}
              className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#163D32] px-6 py-3 text-sm font-medium text-[#FAF8F3] hover:bg-[#0F2B23]"
            >
              <Mail className="h-4 w-4 text-[#C6A46C]" />
              Apply via Official Email
            </a>
          </div>
          <p className="mt-4 flex items-center gap-2 border-t border-[#E2DDD0] pt-4 text-xs text-[#556058]">
            <ShieldAlert className="h-4 w-4 shrink-0 text-[#C6A46C]" />
            <span>
              Zero-fee policy: {COMPANY.name} never charges any fee for internship applications or
              interviews.
            </span>
          </p>
        </div>
      </section>
    </div>
  );
}
