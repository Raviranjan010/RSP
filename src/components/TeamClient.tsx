"use client";

import { useState } from "react";
import { Linkedin } from "lucide-react";
import { TEAM_MEMBERS } from "@/data/site";

const DEPARTMENTS = [
  "All",
  "Leadership",
  "Wellness Therapy",
  "Operations & Support",
  "Technology & Growth",
] as const;

export function TeamClient() {
  const [department, setDepartment] = useState<(typeof DEPARTMENTS)[number]>("All");

  const filtered =
    department === "All"
      ? TEAM_MEMBERS
      : TEAM_MEMBERS.filter((m) => m.department === department);

  return (
    <>
      <div className="flex flex-wrap gap-2.5">
        {DEPARTMENTS.map((dept) => (
          <button
            key={dept}
            type="button"
            onClick={() => setDepartment(dept)}
            className={`rounded-full px-4 py-2 text-xs font-semibold transition-colors ${
              department === dept
                ? "bg-[#163D32] text-[#FAF8F3]"
                : "border border-[#E2DDD0] bg-white text-[#202823] hover:border-[#163D32]"
            }`}
          >
            {dept}
          </button>
        ))}
      </div>

      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((member) => (
          <article
            key={member.id}
            className="flex flex-col justify-between rounded-3xl border border-[#E2DDD0] bg-white/85 p-6 shadow-xs"
          >
            <div>
              <div className="flex items-center gap-4">
                <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full border border-[#C6A46C]/60 bg-[#163D32] font-serif text-xl font-semibold text-[#E5D4B3]">
                  {member.initials}
                </div>
                <div>
                  <span className="inline-block rounded-full bg-[#F2EFE7] px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-[#556058]">
                    {member.department}
                  </span>
                  <h2 className="mt-1 font-serif text-xl font-semibold text-[#163D32]">
                    {member.name}
                  </h2>
                  <p className="text-xs font-medium text-[#C6A46C]">{member.designation}</p>
                </div>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-[#556058]">{member.bio}</p>
              <p className="mt-2 text-xs text-[#202823]/75">
                <strong className="text-[#163D32]">Focus:</strong> {member.responsibility}
              </p>
            </div>

            {member.linkedin && (
              <div className="mt-5 border-t border-[#E2DDD0]/80 pt-3">
                <a
                  href={member.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[#163D32] hover:text-[#C6A46C]"
                >
                  <Linkedin className="h-3.5 w-3.5" />
                  LinkedIn Profile
                </a>
              </div>
            )}
          </article>
        ))}
      </div>
    </>
  );
}
