import type { Metadata } from "next";
import Link from "next/link";
import { COMPANY, TEAM_MEMBERS } from "@/data/site";
import { TeamClient } from "@/components/TeamClient";

export const metadata: Metadata = {
  title: "Our Team",
  description:
    "Meet the 10–12 member RSP Wellness team across wellness therapy, hygiene leadership, client support, and technology in Delhi NCR.",
};

export default function TeamPage() {
  return (
    <div className="pb-20">
      <section className="border-b border-[#E2DDD0] bg-[#163D32] py-16 text-[#FAF8F3] sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C6A46C]">
            Our Team ({TEAM_MEMBERS.length} Members)
          </p>
          <h1 className="mt-3 max-w-3xl font-serif text-4xl font-semibold sm:text-5xl">
            People Dedicated to Calm, Reliable Care
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#FAF8F3]/85 sm:text-base">
            Every RSP Wellness appointment in {COMPANY.headquarters} is backed by trained
            therapists, hygiene leads, operations coordinators, and product builders.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="mb-12 overflow-hidden rounded-3xl border border-[#E2DDD0] bg-[#F2EFE7]">
          <img
            src="/images/team-rsp.jpg"
            alt="RSP Wellness team together at our Delhi NCR centre"
            className="aspect-16/7 w-full object-cover"
          />
        </div>

        <TeamClient />

        <div className="mt-14 rounded-3xl border border-[#E2DDD0] bg-[#F2EFE7]/70 p-8 text-center">
          <h2 className="font-serif text-2xl font-semibold text-[#163D32]">
            Interested in Joining Our Team?
          </h2>
          <p className="mx-auto mt-2 max-w-xl text-sm text-[#556058]">
            We welcome certified wellness therapists as well as university students for structured
            3-month internships.
          </p>
          <Link
            href="/careers/"
            className="mt-5 inline-flex rounded-full bg-[#163D32] px-6 py-3 text-sm font-medium text-[#FAF8F3] hover:bg-[#0F2B23]"
          >
            View Careers & Internships
          </Link>
        </div>
      </section>
    </div>
  );
}
