import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Compass, HeartHandshake, Laptop, Sparkles } from "lucide-react";
import { COMPANY } from "@/data/site";

export const metadata: Metadata = {
  title: "Life at RSP",
  description:
    "Discover the workplace culture, hygiene discipline, mentorship, and hybrid collaboration behind RSP Wellness in Delhi NCR.",
};

export default function LifeAtRspPage() {
  return (
    <div className="pb-20">
      <section className="border-b border-[#E2DDD0] bg-[#163D32] py-16 text-[#FAF8F3] sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C6A46C]">
            Life at RSP Wellness
          </p>
          <h1 className="mt-3 max-w-3xl font-serif text-4xl font-semibold sm:text-5xl">
            Calm Hospitality Meets Disciplined Execution
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#FAF8F3]/85 sm:text-base">
            Inside our {COMPANY.teamSizeLabel} team in {COMPANY.headquarters}, wellness specialists,
            operations coordinators, and student builders work side by side.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 space-y-12">
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <div className="space-y-4 text-sm leading-relaxed text-[#202823]/85 sm:text-base">
            <h2 className="font-serif text-3xl font-semibold text-[#163D32]">
              How We Work Together
            </h2>
            <p>
              Whether preparing a private therapy suite in Connaught Place, coordinating a punctual
              home visit in Gurugram, or shipping a faster static web page, our culture values
              clarity, mutual respect, and quiet craftsmanship.
            </p>
            <p>
              We do not believe in chaotic crunch or inflated titles. Everyone has clear ownership,
              direct access to founders and leads, and practical weekly feedback.
            </p>
          </div>
          <div className="overflow-hidden rounded-3xl border border-[#E2DDD0] bg-[#F2EFE7]">
            <img
              src="/images/team-rsp.jpg"
              alt="RSP Wellness team members at our Delhi NCR centre"
              className="aspect-16/10 w-full object-cover"
            />
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              title: "Respectful Workplace",
              body: "Clear dignity, safety, and conduct standards for every therapist, coordinator, and intern.",
              icon: HeartHandshake,
            },
            {
              title: "Hybrid Collaboration",
              body: "Centre operations alongside flexible hybrid sprints for engineering and analytics interns.",
              icon: Laptop,
            },
            {
              title: "Structured Mentorship",
              body: "Defined 3-month goals, code/analysis reviews, and real operational problems.",
              icon: Compass,
            },
            {
              title: "Quality Over Noise",
              body: "Thoughtful attention to hygiene details, typography, and calm client experiences.",
              icon: Sparkles,
            },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="rounded-2xl border border-[#E2DDD0] bg-white/85 p-6"
              >
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#163D32] text-[#C6A46C]">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-4 font-serif text-lg font-semibold text-[#163D32]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm text-[#556058]">{item.body}</p>
              </div>
            );
          })}
        </div>

        <div className="flex flex-wrap gap-4">
          <Link
            href="/careers/"
            className="inline-flex items-center gap-2 rounded-full bg-[#163D32] px-6 py-3 text-sm font-medium text-[#FAF8F3] hover:bg-[#0F2B23]"
          >
            Explore Careers & Internships
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            href="/team/"
            className="rounded-full border border-[#163D32] px-6 py-3 text-sm font-medium text-[#163D32] hover:bg-[#163D32]/5"
          >
            Meet the Team
          </Link>
        </div>
      </section>
    </div>
  );
}
