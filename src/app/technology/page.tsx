import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Code2, Cpu, Layers } from "lucide-react";
import { COMPANY, SITE_CONFIG } from "@/data/company";
import { TECH_STACK, TECHNOLOGY_PROJECTS } from "@/data/careers";
import { Breadcrumbs } from "@/components/Breadcrumbs";

export const metadata: Metadata = {
  title: "Technology at RSP",
  description:
    "How technology supports RSP Wellness across service discovery, scheduling coordination, and operational analytics.",
  alternates: {
    canonical: `${SITE_CONFIG.siteUrl}/technology/`,
  },
};

const STATUS_STYLE = {
  Existing: "bg-[#103B32] text-[#E7D7BA]",
  "In Development": "bg-[#B89458]/25 text-[#103B32] border border-[#B89458]",
  Planned: "bg-[#DCE7DF]/60 text-[#4C5A54] border border-[#D9DFDA]",
} as const;

export default function TechnologyPage() {
  return (
    <div className="pb-20">
      <section className="border-b border-[#D9DFDA] bg-[#103B32] py-16 text-[#FAF8F3] sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ label: "Technology at RSP" }]} />
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#E7D7BA]">
            Technology at RSP
          </p>
          <h1 className="mt-2 max-w-3xl font-serif text-4xl font-semibold sm:text-5xl">
            Building the Technology Behind Better Wellness Experiences
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#FAF8F3]/85 sm:text-base">
            Reliable wellness care relies on dependable operations—clear service discovery,
            scheduling coordination across {COMPANY.headquarters}, and operational insights.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl space-y-16 px-4 py-14 sm:px-6 lg:px-8">
        <div>
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#735624]">
                Product & Analytics Roadmap
              </p>
              <h2 className="mt-2 font-serif text-3xl font-semibold text-[#103B32]">
                Existing, In Development & Planned Systems
              </h2>
            </div>
            <p className="text-xs text-[#4C5A54]">
              Clear distinction between existing work, active development, and future plans.
            </p>
          </div>

          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {TECHNOLOGY_PROJECTS.map((project) => (
              <article
                key={project.name}
                className="flex flex-col justify-between rounded-2xl border border-[#D9DFDA] bg-white p-6"
              >
                <div>
                  <span
                    className={`inline-block rounded-full px-3 py-1 text-[11px] font-semibold ${
                      STATUS_STYLE[project.status]
                    }`}
                  >
                    {project.status}
                  </span>
                  <h3 className="mt-4 font-serif text-lg font-semibold text-[#103B32]">
                    {project.name}
                  </h3>
                  <p className="mt-1 text-xs font-medium text-[#735624]">{project.purpose}</p>
                  <p className="mt-3 text-xs leading-relaxed text-[#4C5A54]">
                    {project.summary}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>

        <div className="grid gap-8 lg:grid-cols-12">
          <div className="rounded-3xl border border-[#D9DFDA] bg-[#DCE7DF]/40 p-8 lg:col-span-7">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#735624]">
              <Code2 className="h-4 w-4" aria-hidden="true" />
              Technology Stack
            </div>
            <h2 className="mt-2 font-serif text-2xl font-semibold text-[#103B32]">
              Technologies We Use & Explore
            </h2>
            <p className="mt-2 text-sm text-[#4C5A54]">
              Our public website runs as a hardened static Next.js export on Cloudflare Pages, while
              internal reporting and scheduling tools use TypeScript, Python, SQL, and BI tooling.
            </p>
            <div className="mt-6 flex flex-wrap gap-2.5">
              {TECH_STACK.map((tech) => (
                <span
                  key={tech}
                  className="rounded-full border border-[#103B32]/20 bg-white px-4 py-2 text-xs font-semibold text-[#103B32]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <div className="rounded-3xl border border-[#B89458]/40 bg-[#103B32] p-8 text-[#FAF8F3] lg:col-span-5">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#E7D7BA]">
              <Cpu className="h-4 w-4" aria-hidden="true" />
              Engineering & Analytics Tracks
            </div>
            <h2 className="mt-2 font-serif text-2xl font-semibold">
              Explore Role Specifications
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#FAF8F3]/85">
              Review our Software Development Engineer Intern and Data Analyst Intern specifications
              and mentorship details.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/careers/software-development-intern/"
                className="inline-flex items-center gap-2 rounded-full bg-[#B89458] px-5 py-2.5 text-xs font-semibold text-[#0A2922] hover:bg-[#E7D7BA]"
              >
                SDE Intern Spec
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
              <Link
                href="/careers/data-analyst-intern/"
                className="inline-flex items-center gap-2 rounded-full border border-[#FAF8F3]/40 px-5 py-2.5 text-xs font-medium text-[#FAF8F3] hover:bg-[#FAF8F3]/10"
              >
                Data Analyst Spec
              </Link>
            </div>
          </div>
        </div>

        <div className="flex flex-col justify-between gap-4 rounded-3xl border border-[#D9DFDA] bg-white p-7 sm:flex-row sm:items-center">
          <div className="flex items-start gap-3">
            <Layers className="mt-1 h-5 w-5 shrink-0 text-[#B89458]" aria-hidden="true" />
            <div>
              <h3 className="font-serif text-lg font-semibold text-[#103B32]">
                Security-First Static Public Website
              </h3>
              <p className="text-xs text-[#4C5A54]">
                No public database, no user authentication backend, and strict HTTP security headers
                configured for Cloudflare Pages.
              </p>
            </div>
          </div>
          <Link
            href="/security/"
            className="shrink-0 rounded-full border border-[#103B32] px-5 py-2 text-xs font-semibold text-[#103B32] hover:bg-[#DCE7DF]/40"
          >
            Security Practices
          </Link>
        </div>
      </section>
    </div>
  );
}
