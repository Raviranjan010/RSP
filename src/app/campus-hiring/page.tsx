import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Building2, CheckCircle2, FileText, GraduationCap, Mail, ShieldAlert } from "lucide-react";
import { COMPANY, INTERNSHIP_ROLES } from "@/data/site";

export const metadata: Metadata = {
  title: "Campus Recruitment",
  description:
    "Information for University Training and Placement Officers regarding RSP Wellness internships, eligibility, selection process, and zero-fee policy.",
};

export default function CampusHiringPage() {
  return (
    <div className="pb-20">
      <section className="border-b border-[#E2DDD0] bg-[#163D32] py-16 text-[#FAF8F3] sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C6A46C]">
            University & Placement Cell Portal
          </p>
          <h1 className="mt-3 max-w-3xl font-serif text-4xl font-semibold sm:text-5xl">
            Campus Recruitment at {COMPANY.name}
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#FAF8F3]/85 sm:text-base">
            Prepared for Training and Placement Officers (TPOs) and university career departments
            seeking transparent internship tracks for engineering, analytics, design, and business
            students.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 space-y-14">
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-7">
            <h2 className="font-serif text-3xl font-semibold text-[#163D32]">
              Company Overview for Placement Cells
            </h2>
            <p className="text-sm leading-relaxed text-[#202823]/85 sm:text-base">
              {COMPANY.name} (founded {COMPANY.founded}, headquartered in {COMPANY.headquarters})
              is a professional massage and wellness services organization operating both home
              visits and a physical wellness centre. Alongside service delivery, our{" "}
              {COMPANY.teamSizeLabel} team builds digital platforms for service discovery,
              scheduling workflows, and operational analytics.
            </p>
            <div className="grid gap-3 pt-2 sm:grid-cols-2 text-sm">
              <div className="rounded-2xl border border-[#E2DDD0] bg-white p-4">
                <p className="text-xs text-[#556058]">Internship Duration</p>
                <p className="mt-1 font-semibold text-[#163D32]">3 Months (Structured Cohorts)</p>
              </div>
              <div className="rounded-2xl border border-[#E2DDD0] bg-white p-4">
                <p className="text-xs text-[#556058]">Work Mode</p>
                <p className="mt-1 font-semibold text-[#163D32]">Hybrid (Delhi NCR) / Remote</p>
              </div>
              <div className="rounded-2xl border border-[#E2DDD0] bg-white p-4">
                <p className="text-xs text-[#556058]">Eligible Courses</p>
                <p className="mt-1 font-semibold text-[#163D32]">B.Tech, BCA, MCA, BBA, MBA, B.Sc</p>
              </div>
              <div className="rounded-2xl border border-[#E2DDD0] bg-white p-4">
                <p className="text-xs text-[#556058]">Mentorship & Evaluation</p>
                <p className="mt-1 font-semibold text-[#163D32]">Weekly Reviews + Final Certificate</p>
              </div>
            </div>
          </div>

          <div className="rounded-3xl border border-[#E2DDD0] bg-[#F2EFE7]/75 p-7 space-y-4 lg:col-span-5">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#C6A46C]">
              <Building2 className="h-4 w-4" />
              Official Placement Contact
            </div>
            <h3 className="font-serif text-2xl font-semibold text-[#163D32]">
              Coordinate a Campus Drive
            </h3>
            <p className="text-sm text-[#556058]">
              Placement officers may reach our operations and HR coordination desk directly for
              verified company profile documents, JD sheets, and cohort timelines.
            </p>
            <div className="space-y-2 text-sm text-[#202823]">
              <p>
                <strong>Contact Desk:</strong> {COMPANY.name} Hiring & Operations
              </p>
              <p>
                <strong>Official Email:</strong>{" "}
                <a href={`mailto:${COMPANY.email}`} className="underline text-[#163D32]">
                  {COMPANY.email}
                </a>
              </p>
              <p>
                <strong>Phone:</strong> {COMPANY.phone}
              </p>
              <p>
                <strong>Location:</strong> {COMPANY.address}
              </p>
            </div>
            <a
              href={`mailto:${COMPANY.email}?subject=${encodeURIComponent(
                "Campus Placement Collaboration Enquiry — RSP Wellness"
              )}`}
              className="inline-flex items-center gap-2 rounded-full bg-[#163D32] px-6 py-3 text-sm font-medium text-[#FAF8F3] hover:bg-[#0F2B23]"
            >
              <Mail className="h-4 w-4 text-[#C6A46C]" />
              Email Placement Desk
            </a>
          </div>
        </div>

        <div>
          <h2 className="font-serif text-3xl font-semibold text-[#163D32]">
            Available Internship Tracks
          </h2>
          <div className="mt-6 grid gap-5 md:grid-cols-2">
            {INTERNSHIP_ROLES.map((role) => (
              <div
                key={role.id}
                className="flex flex-col justify-between rounded-3xl border border-[#E2DDD0] bg-white/85 p-6"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-full bg-[#163D32]/10 px-3 py-1 text-xs font-semibold text-[#163D32]">
                      {role.department}
                    </span>
                    <span className="text-xs font-medium text-[#C6A46C]">{role.status}</span>
                  </div>
                  <h3 className="mt-3 font-serif text-xl font-semibold text-[#163D32]">
                    {role.title}
                  </h3>
                  <p className="mt-1 text-xs text-[#556058]">
                    {role.duration} • {role.eligibility}
                  </p>
                  <p className="mt-3 text-sm text-[#556058]">{role.summary}</p>
                </div>
                {role.slug && (
                  <div className="mt-5 pt-4 border-t border-[#E2DDD0]">
                    <Link
                      href={`/careers/${role.slug}/`}
                      className="inline-flex items-center gap-2 text-xs font-semibold text-[#163D32] hover:text-[#C6A46C]"
                    >
                      View Full Job Description
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          <div className="rounded-3xl border border-[#E2DDD0] bg-white/85 p-7">
            <h3 className="flex items-center gap-2 font-serif text-xl font-semibold text-[#163D32]">
              <GraduationCap className="h-5 w-5 text-[#C6A46C]" />
              Selection & Mentorship Structure
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#556058]">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#163D32]" />
                <span>Step 1: Application via designated external portal or placement cell list</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#163D32]" />
                <span>Step 2: Shortlisting based on skills, projects, and academic availability</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#163D32]" />
                <span>Step 3: Practical assessment + 15-minute alignment conversation</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#163D32]" />
                <span>Step 4: Offer issuance, weekly mentor check-ins, and completion evaluation</span>
              </li>
            </ul>
          </div>

          <div className="rounded-3xl border border-[#E2DDD0] bg-white/85 p-7">
            <h3 className="flex items-center gap-2 font-serif text-xl font-semibold text-[#163D32]">
              <FileText className="h-5 w-5 text-[#C6A46C]" />
              Placement Documents & Brochures
            </h3>
            <p className="mt-2 text-sm text-[#556058]">
              Approved PDF copies of the following documents are shared directly with verified
              Training and Placement Officers upon request:
            </p>
            <ul className="mt-4 space-y-2 text-sm text-[#202823]">
              <li>• RSP Wellness Company Profile</li>
              <li>• Software Development (SDE) Internship Job Description</li>
              <li>• Data Analyst Internship Job Description</li>
              <li>• Internship Programme Overview & Evaluation Rubric</li>
            </ul>
            <Link
              href="/recruitment-policy/"
              className="mt-5 inline-flex items-center gap-2 text-xs font-semibold text-[#163D32] underline decoration-[#C6A46C] underline-offset-4"
            >
              Read Official Recruitment Policy
            </Link>
          </div>
        </div>

        <div className="rounded-3xl border border-[#C6A46C]/60 bg-[#FAF8F3] p-6 sm:p-8">
          <div className="flex items-start gap-3">
            <ShieldAlert className="mt-0.5 h-6 w-6 shrink-0 text-[#163D32]" />
            <div>
              <h3 className="font-serif text-xl font-semibold text-[#163D32]">
                Zero-Fee Recruitment Declaration
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#556058]">
                {COMPANY.name} does not charge candidates any application, interview, registration,
                training, or security deposit fees at any stage. All official recruitment
                communications originate from our verified domain email ({COMPANY.email}).
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
