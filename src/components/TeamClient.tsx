"use client";

import { useState } from "react";
import { Linkedin, Users } from "lucide-react";
import { TEAM_DEPARTMENTS, TEAM_MEMBERS } from "@/data/team";

export function TeamClient() {
  const [department, setDepartment] = useState<string>("All");

  if (TEAM_MEMBERS.length === 0) {
    return (
      <div className="space-y-8">
        <div className="rounded-3xl border border-[#D9DFDA] bg-white p-6 sm:p-8">
          <div className="flex items-start gap-3">
            <Users className="mt-1 h-6 w-6 shrink-0 text-[#B89458]" aria-hidden="true" />
            <div>
              <h2 className="font-serif text-2xl font-semibold text-[#103B32]">
                Consented Team Profiles Coming Soon
              </h2>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#4C5A54]">
                To respect employee privacy and publish only verified information, individual names,
                headshots, and LinkedIn profiles are added here only with each member&apos;s explicit
                approval. Below are the functional teams operating at RSP Wellness.
              </p>
            </div>
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {TEAM_DEPARTMENTS.map((dept) => (
            <article
              key={dept.department}
              className="rounded-2xl border border-[#D9DFDA] bg-white p-6"
            >
              <p className="text-xs font-semibold uppercase tracking-wider text-[#B89458]">
                Department
              </p>
              <h3 className="mt-1 font-serif text-xl font-semibold text-[#103B32]">
                {dept.department}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#4C5A54]">{dept.summary}</p>
            </article>
          ))}
        </div>
      </div>
    );
  }

  const deptNames = ["All", ...Array.from(new Set(TEAM_MEMBERS.map((m) => m.department)))];
  const filtered =
    department === "All"
      ? TEAM_MEMBERS
      : TEAM_MEMBERS.filter((m) => m.department === department);

  return (
    <>
      <div className="flex flex-wrap gap-2.5">
        {deptNames.map((dept) => (
          <button
            key={dept}
            type="button"
            aria-pressed={department === dept}
            onClick={() => setDepartment(dept)}
            className={`rounded-full px-4 py-2 text-xs font-semibold transition-colors ${
              department === dept
                ? "bg-[#103B32] text-[#FAF8F3]"
                : "border border-[#D9DFDA] bg-white text-[#1D2925] hover:border-[#103B32]"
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
            className="flex flex-col justify-between rounded-3xl border border-[#D9DFDA] bg-white p-6 shadow-xs"
          >
            <div>
              <div className="flex items-center gap-4">
                {member.photo && (
                  <img
                    src={member.photo}
                    alt={member.name}
                    width={64}
                    height={64}
                    loading="lazy"
                    className="h-16 w-16 shrink-0 rounded-full border border-[#B89458]/60 object-cover"
                  />
                )}
                <div>
                  <span className="inline-block rounded-full bg-[#DCE7DF] px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-[#103B32]">
                    {member.department}
                  </span>
                  <h2 className="mt-1 font-serif text-xl font-semibold text-[#103B32]">
                    {member.name}
                  </h2>
                  <p className="text-xs font-medium text-[#B89458]">{member.designation}</p>
                </div>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-[#4C5A54]">{member.bio}</p>
              <p className="mt-2 text-xs text-[#1D2925]/80">
                <strong className="text-[#103B32]">Responsibilities:</strong>{" "}
                {member.responsibility}
              </p>
            </div>

            {member.linkedin && (
              <div className="mt-5 border-t border-[#D9DFDA] pt-3">
                <a
                  href={member.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[#103B32] hover:text-[#B89458]"
                >
                  <Linkedin className="h-3.5 w-3.5" aria-hidden="true" />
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
