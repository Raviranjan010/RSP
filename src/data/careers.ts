export interface JobRole {
  jobId: string;
  slug: string;
  title: string;
  department: "Engineering" | "Analytics";
  location: string;
  workMode: string;
  duration: string;
  stipend: string;
  eligibility: string;
  workingHours: string;
  deadline: string;
  /**
   * Set confirmedOpen to true ONLY when the opening, mentor, stipend, and
   * external application URL have been formally approved for live recruitment.
   */
  confirmedOpen: boolean;
  externalApplicationUrl: string | null;
  mentorDepartment: string;
  summary: string;
  responsibilities: string[];
  skills: string[];
  selectionProcedure: string[];
}

export interface TechProject {
  name: string;
  purpose: string;
  status: "Existing" | "In Development" | "Planned";
  summary: string;
}

export const TECHNOLOGY_PROJECTS: TechProject[] = [
  {
    name: "Static Service & Company Platform",
    purpose: "Service discovery and transparent company information",
    status: "Existing",
    summary:
      "Public Next.js static export hosted on Cloudflare Pages—fast, accessible, and designed without a backend attack surface.",
  },
  {
    name: "Appointment Management System",
    purpose: "Scheduling and availability coordination",
    status: "In Development",
    summary:
      "Internal workflow to organize requested time slots, Delhi NCR zones, and centre availability.",
  },
  {
    name: "Business Analytics Dashboard",
    purpose: "Operational reporting and service insights",
    status: "In Development",
    summary:
      "Structured reporting tracking service demand, appointment modes, and operational capacity.",
  },
  {
    name: "Customer Feedback Analytics",
    purpose: "Measuring hygiene and service quality",
    status: "Planned",
    summary:
      "Structured post-session quality review framework to track comfort, punctuality, and hygiene feedback.",
  },
  {
    name: "Resource Allocation System",
    purpose: "Staff and travel coordination",
    status: "Planned",
    summary:
      "Internal scheduling helper matching specialist skills with regional Delhi NCR appointment demand.",
  },
  {
    name: "Demand Forecasting",
    purpose: "Planning future capacity",
    status: "Planned",
    summary:
      "Analytical forecasting across weekday, weekend, and corporate wellness wellness cycles.",
  },
  {
    name: "Recruitment Workflow Coordination",
    purpose: "Structured campus & role screening",
    status: "In Development",
    summary:
      "Private HR evaluation workflows paired with external application platforms so no candidate data sits on the public website.",
  },
  {
    name: "Customer Support Triage",
    purpose: "Clear pre-booking guidance",
    status: "Planned",
    summary:
      "Structured service selection guidance helping clients pick suitable session durations and delivery modes.",
  },
];

export const TECH_STACK = [
  "Next.js (Static Export)",
  "React",
  "TypeScript",
  "Tailwind CSS",
  "Python",
  "SQL / PostgreSQL (Internal)",
  "Power BI",
  "GitHub",
  "Cloudflare Pages",
] as const;

export const INTERNSHIP_ROLES: JobRole[] = [
  {
    jobId: "RSP-INT-SDE-2026",
    slug: "software-development-intern",
    title: "Software Development Engineer Intern",
    department: "Engineering",
    location: "Delhi NCR (To be confirmed)",
    workMode: "To be confirmed",
    duration: "To be confirmed",
    stipend: "To be confirmed",
    eligibility: "Undergraduate / postgraduate engineering or computer science students",
    workingHours: "To be confirmed",
    deadline: "To be announced when cohort opens",
    confirmedOpen: false,
    externalApplicationUrl: null,
    mentorDepartment: "Technology Team",
    summary:
      "Role template for software engineering interns contributing to RSP Wellness digital interfaces, static performance, and internal scheduling prototypes.",
    responsibilities: [
      "Build responsive, accessible Next.js and TypeScript web interfaces.",
      "Assist with internal appointment and operational tooling prototypes.",
      "Follow clean Git workflows, defensive frontend security practices, and code reviews.",
    ],
    skills: ["TypeScript", "React / Next.js", "Tailwind CSS", "Git & GitHub"],
    selectionProcedure: [
      "Application via designated external platform",
      "Portfolio / GitHub review",
      "Introductory discussion",
      "Practical engineering task",
    ],
  },
  {
    jobId: "RSP-INT-DA-2026",
    slug: "data-analyst-intern",
    title: "Data Analyst Intern",
    department: "Analytics",
    location: "Delhi NCR (To be confirmed)",
    workMode: "To be confirmed",
    duration: "To be confirmed",
    stipend: "To be confirmed",
    eligibility: "Students from Engineering, Analytics, Mathematics, Economics, or Business disciplines",
    workingHours: "To be confirmed",
    deadline: "To be announced when cohort opens",
    confirmedOpen: false,
    externalApplicationUrl: null,
    mentorDepartment: "Data Analytics Team",
    summary:
      "Role template for analytics interns supporting appointment demand analysis, Delhi NCR zone utilization, and operational reporting.",
    responsibilities: [
      "Clean and structure operational datasets covering service demand and slot timing.",
      "Build clear reporting dashboards using SQL, Python, or BI tools.",
      "Document metric definitions and insights for operations leadership.",
    ],
    skills: ["SQL", "Python", "Spreadsheets", "Data Visualization / Power BI"],
    selectionProcedure: [
      "Application via designated external platform",
      "Analytical background screening",
      "Introductory discussion",
      "Practical data analysis exercise",
    ],
  },
];

export const ACTIVE_INTERNSHIP_ROLES = INTERNSHIP_ROLES.filter(
  (r) => r.confirmedOpen
);

export function getRoleBySlug(slug: string): JobRole | undefined {
  return INTERNSHIP_ROLES.find((r) => r.slug === slug);
}

/**
 * Approved PDF documents for university placement cells.
 * Populate paths inside /documents/ once PDFs are finalized and approved.
 */
export const CAMPUS_DOCUMENTS: { title: string; href: string | null }[] = [
  { title: "RSP Wellness Company Profile PDF", href: null },
  { title: "SDE Internship Job Description PDF", href: null },
  { title: "Data Analyst Internship Job Description PDF", href: null },
  { title: "Recruitment Policy & Overview PDF", href: null },
];
