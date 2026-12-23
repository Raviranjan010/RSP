"use client";

import { useState, type FormEvent } from "react";
import {
  Award,
  Briefcase,
  CheckCircle2,
  FileText,
  GraduationCap,
  Mail,
  MessageCircle,
  SearchCheck,
  ShieldCheck,
  Sparkles,
  Upload,
  Users,
} from "lucide-react";
import {
  COMPANY,
  FULLTIME_ROLES,
  INTERNSHIP_ROLES,
  SAMPLE_CERTIFICATES,
} from "@/data/site";

const WHY_JOIN = [
  {
    title: "Real Operational Ownership",
    description:
      "Work directly with founders and leads on scheduling, analytics, customer experience, and digital systems.",
    icon: Briefcase,
  },
  {
    title: "Structured Mentorship",
    description:
      "Clear 3-month internship milestones, weekly check-ins, and verified completion certificates.",
    icon: GraduationCap,
  },
  {
    title: "Cross-Functional Exposure",
    description:
      "Collaborate across wellness operations, technology, UI/UX design, and Delhi NCR growth.",
    icon: Users,
  },
  {
    title: "Respectful Work Culture",
    description:
      "Calm, ethical workplace standards with transparent role expectations and flexible hybrid coordination.",
    icon: Sparkles,
  },
];

const HIRING_PROCESS = [
  {
    step: "01",
    title: "Application Review",
    detail: "Submit your details, portfolio/GitHub, and resume PDF for the role you are applying to.",
  },
  {
    step: "02",
    title: "Introductory Conversation",
    detail: "A 15-minute alignment call covering your background, interests, and availability.",
  },
  {
    step: "03",
    title: "Practical Assessment",
    detail: "A focused role-relevant task or therapy demonstration with our team lead.",
  },
  {
    step: "04",
    title: "Offer & Onboarding",
    detail: "Confirmed mentorship plan, timeline, and formal offer documentation.",
  },
];

const RECRUITMENT_FAQS = [
  {
    q: "Are RSP Wellness internships open to final-year and pre-final-year students?",
    a: "Yes. Students pursuing B.Tech, BCA, BBA, MBA, Design, or related programmes can apply for 3-month internships when cohort openings are active.",
  },
  {
    q: "How are resumes submitted on this static portal?",
    a: "Select your PDF resume in the application form to generate your Application ID immediately, then send your prepared summary and attach your PDF in the pre-filled email to contact@rspwellness.in.",
  },
  {
    q: "Do interns receive a verifiable completion certificate?",
    a: "Yes. Every intern who completes their mentorship tenure receives an RSP Wellness certificate ID verifiable on this page.",
  },
];

export function CareersClient() {
  const allRoleTitles = [
    ...INTERNSHIP_ROLES.map((r) => `${r.title} (${r.duration})`),
    ...FULLTIME_ROLES.map((r) => `${r.title} (Full-Time)`),
  ];

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [university, setUniversity] = useState("");
  const [degree, setDegree] = useState("");
  const [gradYear, setGradYear] = useState("2027");
  const [skills, setSkills] = useState("");
  const [linkedinUrl, setLinkedinUrl] = useState("");
  const [githubUrl, setGithubUrl] = useState("");
  const [resumeName, setResumeName] = useState("");
  const [position, setPosition] = useState(allRoleTitles[0]);
  const [consent, setConsent] = useState(false);
  const [applicationId, setApplicationId] = useState<string | null>(null);

  const [certInput, setCertInput] = useState("");
  const [certResult, setCertResult] = useState<
    | { found: true; id: string; holder: string; role: string; duration: string; issued: string }
    | { found: false; id: string }
    | null
  >(null);

  const selectRoleForApply = (roleLabel: string) => {
    setPosition(roleLabel);
    const el = document.getElementById("apply");
    el?.scrollIntoView({ behavior: "smooth" });
  };

  const handleApply = (e: FormEvent) => {
    e.preventDefault();
    const id = `RSP-APP-2026-${Math.floor(1000 + Math.random() * 9000)}`;
    setApplicationId(id);
  };

  const handleVerifyCert = (e: FormEvent) => {
    e.preventDefault();
    const normalized = certInput.trim().toUpperCase();
    if (!normalized) return;
    const match = SAMPLE_CERTIFICATES[normalized];
    if (match) {
      setCertResult({ found: true, id: normalized, ...match });
    } else {
      setCertResult({ found: false, id: normalized });
    }
  };

  const applicationSummary = `Application ID: ${applicationId ?? "Pending"}
Position Applied For: ${position}
Full Name: ${fullName}
Email: ${email}
Phone: ${phone}
University: ${university || "N/A"}
Degree & Graduation Year: ${degree || "N/A"} (${gradYear})
Key Skills: ${skills}
LinkedIn: ${linkedinUrl || "N/A"}
GitHub / Portfolio: ${githubUrl || "N/A"}
Selected Resume PDF: ${resumeName || "Attach PDF before sending"}
Consent Given: ${consent ? "Yes" : "No"}`;

  const mailtoUrl = `mailto:${COMPANY.email}?subject=${encodeURIComponent(
    `[${applicationId ?? "Application"}] ${position} — ${fullName}`
  )}&body=${encodeURIComponent(
    `${applicationSummary}\n\n(Note: Please attach your Resume PDF "${resumeName || "resume.pdf"}" to this email before sending.)`
  )}`;

  const whatsappUrl = `https://wa.me/${COMPANY.whatsappNumber}?text=${encodeURIComponent(
    `Hello ${COMPANY.name} Hiring Team,\n\n${applicationSummary}`
  )}`;

  return (
    <div className="space-y-20">
      {/* 1. Life at RSP */}
      <section className="grid items-center gap-10 lg:grid-cols-2">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C6A46C]">
            Life at RSP
          </p>
          <h2 className="mt-2 font-serif text-3xl font-semibold text-[#163D32]">
            Calm Discipline Meets High-Ownership Execution
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-[#202823]/85 sm:text-base">
            We are a compact {COMPANY.teamSizeLabel} team operating across wellness therapy,
            hygiene leadership, client care, and digital tooling in {COMPANY.headquarters}. Every
            contributor sees the direct customer impact of their work—whether preparing a therapy
            room or improving booking flows.
          </p>
          <ul className="mt-5 space-y-2 text-sm text-[#556058]">
            <li>• Honest mentorship from active practitioners and product leads</li>
            <li>• Clear expectations, documented hygiene & delivery workflows</li>
            <li>• Hybrid engineering & analytics collaboration alongside Connaught Place centre ops</li>
          </ul>
        </div>
        <div className="overflow-hidden rounded-3xl border border-[#E2DDD0] bg-[#F2EFE7]">
          <img
            src="/images/team-rsp.jpg"
            alt="RSP Wellness team members at our Delhi NCR centre"
            className="aspect-16/10 w-full object-cover"
          />
        </div>
      </section>

      {/* 2. Why Join Us */}
      <section>
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C6A46C]">
          Why Join Us
        </p>
        <h2 className="mt-2 font-serif text-3xl font-semibold text-[#163D32]">
          Built for Learning, Craft & Accountability
        </h2>
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {WHY_JOIN.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="rounded-2xl border border-[#E2DDD0] bg-white/80 p-6"
              >
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#163D32] text-[#C6A46C]">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-4 font-serif text-lg font-semibold text-[#163D32]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm text-[#556058]">{item.description}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* 3. Open Positions (Full-Time) */}
      <section id="openings">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C6A46C]">
          Open Positions
        </p>
        <h2 className="mt-2 font-serif text-3xl font-semibold text-[#163D32]">
          Full-Time Roles in {COMPANY.headquarters}
        </h2>
        <div className="mt-7 grid gap-6 md:grid-cols-2">
          {FULLTIME_ROLES.map((role) => (
            <article
              key={role.id}
              className="flex flex-col justify-between rounded-3xl border border-[#E2DDD0] bg-white/90 p-6"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="rounded-full bg-[#163D32]/10 px-3 py-1 text-xs font-semibold text-[#163D32]">
                    {role.department}
                  </span>
                  <span className="text-xs font-medium text-[#C6A46C]">{role.location}</span>
                </div>
                <h3 className="mt-3 font-serif text-2xl font-semibold text-[#163D32]">
                  {role.title}
                </h3>
                <p className="mt-2 text-sm text-[#556058]">{role.summary}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {role.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-full border border-[#E2DDD0] bg-[#FAF8F3] px-3 py-1 text-xs text-[#202823]"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
              <div className="mt-6 pt-4 border-t border-[#E2DDD0]">
                <button
                  type="button"
                  onClick={() => selectRoleForApply(`${role.title} (Full-Time)`)}
                  className="rounded-full bg-[#163D32] px-5 py-2.5 text-xs font-semibold text-[#FAF8F3] hover:bg-[#0F2B23]"
                >
                  Apply for Role
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 4. Internships */}
      <section id="internships">
        <div className="flex flex-col justify-between gap-3 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C6A46C]">
              Internship Programme
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-[#163D32]">
              Student Internships (3 Months)
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-[#556058]">
              Indicative tracks open per active cohort, mentor capacity, and project scope.
            </p>
          </div>
        </div>

        <div className="mt-7 grid gap-6 sm:grid-cols-2">
          {INTERNSHIP_ROLES.map((role) => (
            <article
              key={role.id}
              className="flex flex-col justify-between rounded-3xl border border-[#E2DDD0] bg-[#F2EFE7]/65 p-6"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-full bg-[#163D32] px-3 py-1 text-xs font-medium text-[#E5D4B3]">
                    {role.department}
                  </span>
                  <span className="text-xs font-semibold text-[#163D32]">{role.duration}</span>
                </div>
                <h3 className="mt-3 font-serif text-2xl font-semibold text-[#163D32]">
                  {role.title}
                </h3>
                <p className="mt-1 text-xs text-[#556058]">{role.location}</p>
                <p className="mt-3 text-sm text-[#202823]/85">{role.summary}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {role.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-full border border-[#E2DDD0] bg-white px-3 py-1 text-xs text-[#202823]"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
              <div className="mt-6 pt-4 border-t border-[#E2DDD0]">
                <button
                  type="button"
                  onClick={() => selectRoleForApply(`${role.title} (${role.duration})`)}
                  className="rounded-full border border-[#163D32] bg-white px-5 py-2.5 text-xs font-semibold text-[#163D32] hover:bg-[#163D32] hover:text-[#FAF8F3]"
                >
                  Apply as {role.title}
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 5. Campus Hiring & 6. Hiring Process */}
      <section className="grid gap-8 lg:grid-cols-12">
        <div className="rounded-3xl border border-[#E2DDD0] bg-[#163D32] p-8 text-[#FAF8F3] lg:col-span-5">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C6A46C]">
            Campus Hiring
          </p>
          <h2 className="mt-2 font-serif text-2xl font-semibold sm:text-3xl">
            University Placement Collaborations
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#FAF8F3]/85">
            We partner with college placement cells across Delhi NCR and pan-India for summer and
            semester internships in Engineering, Analytics, Design, and Digital Marketing.
          </p>
          <p className="mt-4 text-xs text-[#E5D4B3]">
            Placement officers can write directly to{" "}
            <a href={`mailto:${COMPANY.email}`} className="underline">
              {COMPANY.email}
            </a>{" "}
            with cohort timelines.
          </p>
        </div>

        <div className="rounded-3xl border border-[#E2DDD0] bg-white/85 p-8 lg:col-span-7">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C6A46C]">
            Hiring Process
          </p>
          <h2 className="mt-2 font-serif text-2xl font-semibold text-[#163D32]">
            Transparent 4-Step Selection
          </h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {HIRING_PROCESS.map((item) => (
              <div
                key={item.step}
                className="rounded-2xl border border-[#E2DDD0] bg-[#FAF8F3] p-4"
              >
                <span className="font-serif text-xl font-semibold text-[#C6A46C]">
                  {item.step}
                </span>
                <h3 className="mt-1 font-serif text-base font-semibold text-[#163D32]">
                  {item.title}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-[#556058]">{item.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Apply Now Form */}
      <section id="apply" className="rounded-3xl border border-[#E2DDD0] bg-white/95 p-6 sm:p-10">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C6A46C]">
          Apply Now
        </p>
        <h2 className="mt-2 font-serif text-3xl font-semibold text-[#163D32]">
          Candidate Application Form
        </h2>
        <p className="mt-2 text-sm text-[#556058]">
          Fill in your details below to generate your official Application ID and submit your
          application via email or WhatsApp.
        </p>

        {applicationId ? (
          <div className="mt-6 rounded-2xl border border-[#C6A46C]/60 bg-[#FAF8F3] p-6 sm:p-8">
            <div className="flex items-start gap-3">
              <CheckCircle2 className="mt-1 h-6 w-6 shrink-0 text-[#163D32]" />
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-[#C6A46C]">
                  Application ID Generated
                </p>
                <h3 className="mt-1 font-serif text-2xl font-semibold text-[#163D32]">
                  {applicationId}
                </h3>
                <p className="mt-2 text-sm text-[#556058]">
                  Complete your submission by sending your pre-filled application email (please
                  remember to attach <strong>{resumeName || "your Resume PDF"}</strong>) or sharing
                  it on WhatsApp.
                </p>
              </div>
            </div>

            <pre className="mt-5 whitespace-pre-wrap rounded-xl border border-[#E2DDD0] bg-white p-4 font-sans text-xs leading-relaxed text-[#202823]">
              {applicationSummary}
            </pre>

            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={mailtoUrl}
                className="inline-flex items-center gap-2 rounded-full bg-[#163D32] px-6 py-3 text-sm font-medium text-[#FAF8F3] hover:bg-[#0F2B23]"
              >
                <Mail className="h-4 w-4 text-[#C6A46C]" />
                Send Application Email
              </a>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[#163D32] px-6 py-3 text-sm font-medium text-[#163D32] hover:bg-[#163D32]/5"
              >
                <MessageCircle className="h-4 w-4" />
                Notify via WhatsApp
              </a>
              <button
                type="button"
                onClick={() => setApplicationId(null)}
                className="rounded-full px-4 py-3 text-sm font-medium text-[#556058] hover:text-[#163D32]"
              >
                Edit Application
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleApply} className="mt-7 space-y-5">
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              <div>
                <label htmlFor="app-name" className="block text-xs font-medium text-[#202823]">
                  Full Name *
                </label>
                <input
                  id="app-name"
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Your full name"
                  className="mt-1.5 w-full rounded-xl border border-[#E2DDD0] bg-[#FAF8F3] px-3.5 py-2.5 text-sm outline-none focus:border-[#163D32]"
                />
              </div>

              <div>
                <label htmlFor="app-email" className="block text-xs font-medium text-[#202823]">
                  Email Address *
                </label>
                <input
                  id="app-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@university.edu"
                  className="mt-1.5 w-full rounded-xl border border-[#E2DDD0] bg-[#FAF8F3] px-3.5 py-2.5 text-sm outline-none focus:border-[#163D32]"
                />
              </div>

              <div>
                <label htmlFor="app-phone" className="block text-xs font-medium text-[#202823]">
                  Phone Number *
                </label>
                <input
                  id="app-phone"
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+91 98XXX XXXXX"
                  className="mt-1.5 w-full rounded-xl border border-[#E2DDD0] bg-[#FAF8F3] px-3.5 py-2.5 text-sm outline-none focus:border-[#163D32]"
                />
              </div>

              <div>
                <label htmlFor="app-uni" className="block text-xs font-medium text-[#202823]">
                  University / Institute Name
                </label>
                <input
                  id="app-uni"
                  type="text"
                  value={university}
                  onChange={(e) => setUniversity(e.target.value)}
                  placeholder="e.g., Delhi University / DTU / NSUT"
                  className="mt-1.5 w-full rounded-xl border border-[#E2DDD0] bg-[#FAF8F3] px-3.5 py-2.5 text-sm outline-none focus:border-[#163D32]"
                />
              </div>

              <div>
                <label htmlFor="app-degree" className="block text-xs font-medium text-[#202823]">
                  Degree / Qualification
                </label>
                <input
                  id="app-degree"
                  type="text"
                  value={degree}
                  onChange={(e) => setDegree(e.target.value)}
                  placeholder="e.g., B.Tech CSE / BBA / Certified Therapist"
                  className="mt-1.5 w-full rounded-xl border border-[#E2DDD0] bg-[#FAF8F3] px-3.5 py-2.5 text-sm outline-none focus:border-[#163D32]"
                />
              </div>

              <div>
                <label htmlFor="app-year" className="block text-xs font-medium text-[#202823]">
                  Graduation Year
                </label>
                <select
                  id="app-year"
                  value={gradYear}
                  onChange={(e) => setGradYear(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-[#E2DDD0] bg-[#FAF8F3] px-3.5 py-2.5 text-sm outline-none focus:border-[#163D32]"
                >
                  {["2024", "2025", "2026", "2027", "2028", "2029", "Experienced"].map((yr) => (
                    <option key={yr} value={yr}>
                      {yr}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="app-position" className="block text-xs font-medium text-[#202823]">
                  Position Applied For *
                </label>
                <select
                  id="app-position"
                  value={position}
                  onChange={(e) => setPosition(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-[#E2DDD0] bg-[#FAF8F3] px-3.5 py-2.5 text-sm outline-none focus:border-[#163D32]"
                >
                  {allRoleTitles.map((title) => (
                    <option key={title} value={title}>
                      {title}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="app-linkedin" className="block text-xs font-medium text-[#202823]">
                  LinkedIn URL
                </label>
                <input
                  id="app-linkedin"
                  type="url"
                  value={linkedinUrl}
                  onChange={(e) => setLinkedinUrl(e.target.value)}
                  placeholder="https://linkedin.com/in/..."
                  className="mt-1.5 w-full rounded-xl border border-[#E2DDD0] bg-[#FAF8F3] px-3.5 py-2.5 text-sm outline-none focus:border-[#163D32]"
                />
              </div>

              <div>
                <label htmlFor="app-github" className="block text-xs font-medium text-[#202823]">
                  GitHub / Portfolio URL
                </label>
                <input
                  id="app-github"
                  type="url"
                  value={githubUrl}
                  onChange={(e) => setGithubUrl(e.target.value)}
                  placeholder="https://github.com/..."
                  className="mt-1.5 w-full rounded-xl border border-[#E2DDD0] bg-[#FAF8F3] px-3.5 py-2.5 text-sm outline-none focus:border-[#163D32]"
                />
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="app-skills" className="block text-xs font-medium text-[#202823]">
                  Key Skills *
                </label>
                <input
                  id="app-skills"
                  type="text"
                  required
                  value={skills}
                  onChange={(e) => setSkills(e.target.value)}
                  placeholder="e.g., Next.js, TypeScript, Figma, SQL, or Swedish Therapy"
                  className="mt-1.5 w-full rounded-xl border border-[#E2DDD0] bg-[#FAF8F3] px-3.5 py-2.5 text-sm outline-none focus:border-[#163D32]"
                />
              </div>

              <div>
                <label htmlFor="app-resume" className="block text-xs font-medium text-[#202823]">
                  Resume PDF *
                </label>
                <label
                  htmlFor="app-resume"
                  className="mt-1.5 flex cursor-pointer items-center justify-between rounded-xl border border-dashed border-[#163D32]/40 bg-[#FAF8F3] px-4 py-2.5 text-sm text-[#556058] hover:border-[#163D32]"
                >
                  <span className="inline-flex items-center gap-2 truncate">
                    <Upload className="h-4 w-4 shrink-0 text-[#C6A46C]" />
                    {resumeName || "Select Resume PDF (.pdf)"}
                  </span>
                  <FileText className="h-4 w-4 shrink-0 text-[#163D32]" />
                  <input
                    id="app-resume"
                    type="file"
                    accept=".pdf,application/pdf"
                    required
                    className="sr-only"
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      setResumeName(file ? file.name : "");
                    }}
                  />
                </label>
              </div>
            </div>

            <label className="flex items-start gap-2.5 text-xs text-[#556058]">
              <input
                type="checkbox"
                required
                checked={consent}
                onChange={(e) => setConsent(e.target.checked)}
                className="mt-0.5 h-4 w-4 rounded accent-[#163D32]"
              />
              <span>
                I consent to {COMPANY.name} reviewing my application details for recruitment and
                campus hiring evaluation in accordance with the Privacy Policy.
              </span>
            </label>

            <button
              type="submit"
              className="inline-flex items-center gap-2 rounded-full bg-[#163D32] px-7 py-3.5 text-sm font-semibold text-[#FAF8F3] hover:bg-[#0F2B23]"
            >
              Generate Application ID
            </button>
          </form>
        )}
      </section>

      {/* 8. Verify Certificate */}
      <section
        id="verify"
        className="rounded-3xl border border-[#E2DDD0] bg-[#F2EFE7]/70 p-6 sm:p-10"
      >
        <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-6">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C6A46C]">
              Document Verification
            </p>
            <h2 className="mt-2 font-serif text-2xl font-semibold text-[#163D32] sm:text-3xl">
              Verify Internship or Experience Certificate
            </h2>
            <p className="mt-2 text-sm text-[#556058]">
              Enter an official RSP Wellness Certificate ID (e.g.{" "}
              <code className="rounded bg-white px-1.5 py-0.5 text-xs text-[#163D32]">
                RSP-CERT-2026-001
              </code>
              ) or email{" "}
              <a href={`mailto:${COMPANY.email}`} className="underline text-[#163D32]">
                {COMPANY.email}
              </a>{" "}
              for placement cell verification.
            </p>
          </div>

          <div className="lg:col-span-6">
            <form onSubmit={handleVerifyCert} className="flex flex-col gap-3 sm:flex-row">
              <input
                type="text"
                value={certInput}
                onChange={(e) => setCertInput(e.target.value)}
                placeholder="Enter Certificate ID (e.g., RSP-CERT-2026-001)"
                className="flex-1 rounded-full border border-[#E2DDD0] bg-white px-5 py-3 text-sm outline-none focus:border-[#163D32]"
              />
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#163D32] px-6 py-3 text-sm font-medium text-[#FAF8F3] hover:bg-[#0F2B23]"
              >
                <SearchCheck className="h-4 w-4 text-[#C6A46C]" />
                Verify
              </button>
            </form>

            {certResult && (
              <div
                className={`mt-4 rounded-2xl border p-4 text-xs ${
                  certResult.found
                    ? "border-[#163D32]/30 bg-white text-[#163D32]"
                    : "border-[#C6A46C] bg-white text-[#556058]"
                }`}
              >
                {certResult.found ? (
                  <div className="space-y-1">
                    <p className="flex items-center gap-1.5 font-semibold">
                      <Award className="h-4 w-4 text-[#C6A46C]" />
                      Verified Record: {certResult.id}
                    </p>
                    <p>Holder: {certResult.holder}</p>
                    <p>Role: {certResult.role}</p>
                    <p>
                      Duration: {certResult.duration} • Issued: {certResult.issued}
                    </p>
                  </div>
                ) : (
                  <p className="flex items-center gap-2">
                    <ShieldCheck className="h-4 w-4 shrink-0 text-[#C6A46C]" />
                    <span>
                      No static registry entry matched <strong>{certResult.id}</strong>. Please
                      contact {COMPANY.email} with a copy of the document for manual confirmation.
                    </span>
                  </p>
                )}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 9. Recruitment FAQs */}
      <section>
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C6A46C]">
          Recruitment FAQs
        </p>
        <h2 className="mt-2 font-serif text-3xl font-semibold text-[#163D32]">
          Questions From Students & Applicants
        </h2>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {RECRUITMENT_FAQS.map((item) => (
            <div
              key={item.q}
              className="rounded-2xl border border-[#E2DDD0] bg-white/80 p-6"
            >
              <h3 className="font-serif text-lg font-semibold text-[#163D32]">{item.q}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#556058]">{item.a}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
