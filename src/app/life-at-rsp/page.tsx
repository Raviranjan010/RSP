import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Compass, HeartHandshake, Laptop, Sparkles } from "lucide-react";
import { COMPANY, SITE_CONFIG } from "@/data/company";
import { Breadcrumbs } from "@/components/Breadcrumbs";

export const metadata: Metadata = {
  title: "Life at RSP",
  description:
    "Discover the workplace values, collaboration, and mentorship culture at RSP Wellness.",
  alternates: {
    canonical: `${SITE_CONFIG.siteUrl}/life-at-rsp/`,
  },
};

export default function LifeAtRspPage() {
  return (
    <div className="pb-20">
      <section className="border-b border-[#D9DFDA] bg-[#103B32] py-16 text-[#FAF8F3] sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ label: "Life at RSP" }]} />
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#E7D7BA]">
            Life at {COMPANY.name}
          </p>
          <h1 className="mt-2 max-w-3xl font-serif text-4xl font-semibold sm:text-5xl">
            Calm Hospitality Meets Disciplined Execution
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#FAF8F3]/85 sm:text-base">
            Inside our {COMPANY.teamSizeLabel} team in {COMPANY.headquarters}, wellness operations,
            customer support, and technology collaborate closely.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl space-y-12 px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <div className="space-y-4 text-sm leading-relaxed text-[#1D2925]/85 sm:text-base">
            <h2 className="font-serif text-3xl font-semibold text-[#103B32]">
              How Our Team Collaborates
            </h2>
            <p>
              Whether coordinating client appointments across {COMPANY.headquarters} or refining our
              static web platform and reporting workflows, our culture prioritizes clarity, mutual
              respect, and dependable execution.
            </p>
            <p>
              Team members and interns receive structured mentorship, clear expectations, and direct
              feedback from operational and technical leads.
            </p>
          </div>
          <div className="overflow-hidden rounded-3xl border border-[#D9DFDA] bg-white">
            <img
              src="/images/services/corporate-wellness.webp"
              alt="Illustrative calm workplace lounge aesthetic"
              width={960}
              height={720}
              loading="lazy"
              className="aspect-4/3 w-full object-cover"
            />
            <p className="px-5 py-3 text-xs text-[#4C5A54]">
              Illustrative workspace aesthetic.
            </p>
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              title: "Respectful Workplace",
              body: "Clear dignity, safety, and professional conduct standards across every role.",
              icon: HeartHandshake,
            },
            {
              title: "Practical Engineering",
              body: "Building clean, low-footprint digital tooling that directly helps service teams.",
              icon: Laptop,
            },
            {
              title: "Structured Mentorship",
              body: "Defined goals, weekly reviews, and thoughtful technical or analytical guidance.",
              icon: Compass,
            },
            {
              title: "Attention to Detail",
              body: "Consistent care in hygiene preparation, typography, and client communication.",
              icon: Sparkles,
            },
          ].map((item) => {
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
                <p className="mt-2 text-sm text-[#4C5A54]">{item.body}</p>
              </div>
            );
          })}
        </div>

        <div className="flex flex-wrap gap-4">
          <Link
            href="/careers/"
            className="inline-flex items-center gap-2 rounded-full bg-[#103B32] px-6 py-3 text-sm font-medium text-[#FAF8F3] hover:bg-[#0A2922]"
          >
            Explore Careers
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
          <Link
            href="/team/"
            className="rounded-full border border-[#103B32] px-6 py-3 text-sm font-medium text-[#103B32] hover:bg-[#DCE7DF]/40"
          >
            Team Overview
          </Link>
        </div>
      </section>
    </div>
  );
}
