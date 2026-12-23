import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Code2, Cpu, Layers } from "lucide-react";
import { COMPANY, TECH_STACK, TECHNOLOGY_PROJECTS } from "@/data/site";

export const metadata: Metadata = {
  title: "Technology at RSP",
  description:
    "Explore how RSP Wellness combines hospitality operations with Next.js, TypeScript, analytics, and operational tooling—and what SDE & Data Analyst interns work on.",
};

const STATUS_STYLE = {
  Live: "bg-[#163D32] text-[#E5D4B3]",
  "In Development": "bg-[#C6A46C]/25 text-[#163D32] border border-[#C6A46C]",
  Planned: "bg-[#F2EFE7] text-[#556058] border border-[#E2DDD0]",
} as const;

export default function TechnologyPage() {
  return (
    <div className="pb-20">
      <section className="border-b border-[#E2DDD0] bg-[#163D32] py-16 text-[#FAF8F3] sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C6A46C]">
            Technology at RSP
          </p>
          <h1 className="mt-3 max-w-3xl font-serif text-4xl font-semibold sm:text-5xl">
            Building the Technology Behind Better Wellness Experiences
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#FAF8F3]/85 sm:text-base">
            Reliable wellness care depends on thoughtful operations—clear service discovery,
            punctual therapist dispatch across {COMPANY.headquarters}, and operational analytics.
            Here is what our engineering and analytics team builds.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 space-y-16">
        <div>
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C6A46C]">
                Product & Analytics Roadmap
              </p>
              <h2 className="mt-2 font-serif text-3xl font-semibold text-[#163D32]">
                Systems & Initiatives
              </h2>
            </div>
            <p className="text-xs text-[#556058]">
              Honest status labels: Live, In Development, or Planned.
            </p>
          </div>

          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {TECHNOLOGY_PROJECTS.map((project) => (
              <article
                key={project.name}
                className="flex flex-col justify-between rounded-2xl border border-[#E2DDD0] bg-white/85 p-6"
              >
                <div>
                  <span
                    className={`inline-block rounded-full px-3 py-1 text-[11px] font-semibold ${
                      STATUS_STYLE[project.status]
                    }`}
                  >
                    {project.status}
                  </span>
                  <h3 className="mt-4 font-serif text-lg font-semibold text-[#163D32]">
                    {project.name}
                  </h3>
                  <p className="mt-1 text-xs font-medium text-[#C6A46C]">{project.purpose}</p>
                  <p className="mt-3 text-xs leading-relaxed text-[#556058]">
                    {project.summary}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>

        <div className="grid gap-8 lg:grid-cols-12">
          <div className="rounded-3xl border border-[#E2DDD0] bg-[#F2EFE7]/75 p-8 lg:col-span-7">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#C6A46C]">
              <Code2 className="h-4 w-4" />
              Technology Stack
            </div>
            <h2 className="mt-2 font-serif text-2xl font-semibold text-[#163D32]">
              Tools Our Team Uses
            </h2>
            <p className="mt-2 text-sm text-[#556058]">
              Our public web presence runs on a hardened static Next.js export on Cloudflare Pages,
              while internal analytics and operations workflows use modern Python, SQL, and BI tools.
            </p>
            <div className="mt-6 flex flex-wrap gap-2.5">
              {TECH_STACK.map((tech) => (
                <span
                  key={tech}
                  className="rounded-full border border-[#163D32]/20 bg-white px-4 py-2 text-xs font-semibold text-[#163D32]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <div className="rounded-3xl border border-[#C6A46C]/40 bg-[#163D32] p-8 text-[#FAF8F3] lg:col-span-5">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#C6A46C]">
              <Cpu className="h-4 w-4" />
              Engineering & Analytics Internships
            </div>
            <h2 className="mt-2 font-serif text-2xl font-semibold">
              Work on Practical Real-World Problems
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#FAF8F3]/85">
              Explore our Software Development Intern and Data Analyst Intern specifications,
              selection process, and campus collaboration details.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/careers/software-development-intern/"
                className="inline-flex items-center gap-2 rounded-full bg-[#C6A46C] px-5 py-2.5 text-xs font-semibold text-[#0F2B23] hover:bg-[#E5D4B3]"
              >
                SDE Intern JD
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <Link
                href="/careers/data-analyst-intern/"
                className="inline-flex items-center gap-2 rounded-full border border-[#FAF8F3]/40 px-5 py-2.5 text-xs font-medium text-[#FAF8F3] hover:bg-[#FAF8F3]/10"
              >
                Data Analyst JD
              </Link>
            </div>
          </div>
        </div>

        <div className="rounded-3xl border border-[#E2DDD0] bg-white/80 p-7 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div className="flex items-start gap-3">
            <Layers className="mt-1 h-5 w-5 shrink-0 text-[#C6A46C]" />
            <div>
              <h3 className="font-serif text-lg font-semibold text-[#163D32]">
                Security-First Static Public Website
              </h3>
              <p className="text-xs text-[#556058]">
                Zero public databases, no user logins on the public site, and strict HTTP security
                headers configured for Cloudflare Pages.
              </p>
            </div>
          </div>
          <Link
            href="/security/"
            className="shrink-0 rounded-full border border-[#163D32] px-5 py-2 text-xs font-semibold text-[#163D32] hover:bg-[#163D32]/5"
          >
            View Security Practices
          </Link>
        </div>
      </section>
    </div>
  );
}
