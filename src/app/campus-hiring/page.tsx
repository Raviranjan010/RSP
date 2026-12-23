import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Building2, CheckCircle2, FileText, GraduationCap, Mail, ShieldAlert } from "lucide-react";
import { COMPANY, SITE_CONFIG } from "@/data/company";
import { CAMPUS_DOCUMENTS, INTERNSHIP_ROLES } from "@/data/careers";
import { Breadcrumbs } from "@/components/Breadcrumbs";

export const metadata: Metadata = {
  title: "Campus Recruitment",
  description:
    "Information for University Training and Placement Officers regarding RSP Wellness internships, mentorship, hiring procedure, and zero-fee recruitment policy.",
  alternates: {
    canonical: `${SITE_CONFIG.siteUrl}/campus-hiring/`,
  },
};

export default function CampusHiringPage() {
  return (
    <div className="pb-20">
      <section className="border-b border-[#D9DFDA] bg-[#103B32] py-16 text-[#FAF8F3] sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ label: "Campus Recruitment" }]} />
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#E7D7BA]">
            University & Placement Cell Portal
          </p>
          <h1 className="mt-2 max-w-3xl font-serif text-4xl font-semibold sm:text-5xl">
            Campus Recruitment at {COMPANY.name}
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#FAF8F3]/85 sm:text-base">
            Overview for Training and Placement Officers (TPOs) regarding our company background,
            engineering and analytics projects, mentorship structure, and official HR contact.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl space-y-14 px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-7">
            <h2 className="font-serif text-3xl font-semibold text-[#103B32]">
              Company Introduction for Placement Cells
            </h2>
            <p className="text-sm leading-relaxed text-[#1D2925]/85 sm:text-base">
              {COMPANY.name} operates {COMPANY.businessType.toLowerCase()} in{" "}
              {COMPANY.headquarters}, combining {COMPANY.businessModel.toLowerCase()} with internal
              digital initiatives for scheduling, operational reporting, and customer support.
            </p>
            <div className="grid gap-3 pt-2 text-sm sm:grid-cols-2">
              <div className="rounded-2xl border border-[#D9DFDA] bg-white p-4">
                <p className="text-xs text-[#4C5A54]">Team Size</p>
                <p className="mt-1 font-semibold text-[#103B32]">{COMPANY.teamSizeLabel}</p>
              </div>
              <div className="rounded-2xl border border-[#D9DFDA] bg-white p-4">
                <p className="text-xs text-[#4C5A54]">Operating Region</p>
                <p className="mt-1 font-semibold text-[#103B32]">{COMPANY.headquarters}</p>
              </div>
              <div className="rounded-2xl border border-[#D9DFDA] bg-white p-4">
                <p className="text-xs text-[#4C5A54]">Internship Tracks</p>
                <p className="mt-1 font-semibold text-[#103B32]">Engineering & Data Analytics</p>
              </div>
              <div className="rounded-2xl border border-[#D9DFDA] bg-white p-4">
                <p className="text-xs text-[#4C5A54]">Mentorship Structure</p>
                <p className="mt-1 font-semibold text-[#103B32]">
                  Guided project milestones & reviews
                </p>
              </div>
            </div>
          </div>

          <div className="space-y-4 rounded-3xl border border-[#D9DFDA] bg-[#DCE7DF]/40 p-7 lg:col-span-5">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#B89458]">
              <Building2 className="h-4 w-4" aria-hidden="true" />
              Official HR Contact
            </div>
            <h3 className="font-serif text-2xl font-semibold text-[#103B32]">
              Coordinate With Our Team
            </h3>
            <p className="text-sm text-[#4C5A54]">
              Placement officers may contact our HR desk directly for approved company profiles,
              confirmed cohort dates, and verified role descriptions.
            </p>
            <div className="space-y-2 text-sm text-[#1D2925]">
              <p>
                <strong>Official HR Email:</strong>{" "}
                <a href={`mailto:${COMPANY.hrEmail}`} className="underline text-[#103B32]">
                  {COMPANY.hrEmail}
                </a>
              </p>
              <p>
                <strong>Region:</strong> {COMPANY.headquarters}
              </p>
              {COMPANY.phone && (
                <p>
                  <strong>Phone:</strong> {COMPANY.phone}
                </p>
              )}
            </div>
            <a
              href={`mailto:${COMPANY.hrEmail}?subject=${encodeURIComponent(
                "Campus Placement Collaboration Enquiry — RSP Wellness"
              )}`}
              className="inline-flex items-center gap-2 rounded-full bg-[#103B32] px-6 py-3 text-sm font-medium text-[#FAF8F3] hover:bg-[#0A2922]"
            >
              <Mail className="h-4 w-4 text-[#B89458]" aria-hidden="true" />
              Email Official HR Desk
            </a>
          </div>
        </div>

        <div>
          <h2 className="font-serif text-3xl font-semibold text-[#103B32]">
            Internship Programme Role Templates
          </h2>
          <div className="mt-6 grid gap-5 md:grid-cols-2">
            {INTERNSHIP_ROLES.map((role) => (
              <div
                key={role.jobId}
                className="flex flex-col justify-between rounded-3xl border border-[#D9DFDA] bg-white p-6"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-full bg-[#DCE7DF] px-3 py-1 text-xs font-semibold text-[#103B32]">
                      {role.department}
                    </span>
                    <span className="text-xs font-medium text-[#4C5A54]">
                      {role.confirmedOpen ? "Active Opening" : "Pending Cohort Confirmation"}
                    </span>
                  </div>
                  <h3 className="mt-3 font-serif text-xl font-semibold text-[#103B32]">
                    {role.title}
                  </h3>
                  <p className="mt-1 text-xs text-[#4C5A54]">{role.eligibility}</p>
                  <p className="mt-3 text-sm text-[#4C5A54]">{role.summary}</p>
                </div>
                <div className="mt-5 border-t border-[#D9DFDA] pt-4">
                  <Link
                    href={`/careers/${role.slug}/`}
                    className="inline-flex items-center gap-2 text-xs font-semibold text-[#103B32] hover:text-[#B89458]"
                  >
                    View Role Specification
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          <div className="rounded-3xl border border-[#D9DFDA] bg-white p-7">
            <h3 className="flex items-center gap-2 font-serif text-xl font-semibold text-[#103B32]">
              <GraduationCap className="h-5 w-5 text-[#B89458]" aria-hidden="true" />
              Hiring Procedure & Mentorship
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#4C5A54]">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#103B32]" aria-hidden="true" />
                <span>Applications collected solely through approved external forms</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#103B32]" aria-hidden="true" />
                <span>Shortlisting on technical skills, projects, and academic fit</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#103B32]" aria-hidden="true" />
                <span>Introductory discussion and practical assessment</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#103B32]" aria-hidden="true" />
                <span>Structured mentorship, regular reviews, and completion feedback</span>
              </li>
            </ul>
          </div>

          <div className="rounded-3xl border border-[#D9DFDA] bg-white p-7">
            <h3 className="flex items-center gap-2 font-serif text-xl font-semibold text-[#103B32]">
              <FileText className="h-5 w-5 text-[#B89458]" aria-hidden="true" />
              Company Profile & Approved Job Description PDFs
            </h3>
            <p className="mt-2 text-sm text-[#4C5A54]">
              PDF documents are published or shared once formally approved:
            </p>
            <ul className="mt-4 space-y-2 text-sm text-[#1D2925]">
              {CAMPUS_DOCUMENTS.map((doc) => (
                <li key={doc.title} className="flex items-center justify-between gap-2">
                  <span>• {doc.title}</span>
                  {doc.href ? (
                    <a
                      href={doc.href}
                      className="text-xs font-semibold text-[#103B32] underline"
                    >
                      Download PDF
                    </a>
                  ) : (
                    <span className="text-xs text-[#4C5A54]">Available on HR request</span>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="rounded-3xl border border-[#B89458]/60 bg-white p-6 sm:p-8">
          <div className="flex items-start gap-3">
            <ShieldAlert className="mt-0.5 h-6 w-6 shrink-0 text-[#103B32]" aria-hidden="true" />
            <div>
              <h3 className="font-serif text-xl font-semibold text-[#103B32]">
                Zero-Fee Recruitment Declaration
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#4C5A54]">
                {COMPANY.name} does not charge candidates any application, interview, registration,
                or security deposit fees. Official communications come exclusively from{" "}
                <a href={`mailto:${COMPANY.hrEmail}`} className="underline text-[#103B32]">
                  {COMPANY.hrEmail}
                </a>
                .
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
