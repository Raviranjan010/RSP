export interface TeamMember {
  id: string;
  name: string;
  designation: string;
  department:
    | "Leadership"
    | "Operations"
    | "Technology"
    | "Data Analytics"
    | "Human Resources"
    | "Marketing"
    | "Customer Support"
    | "Wellness Professionals";
  bio: string;
  responsibility: string;
  photo?: string;
  linkedin?: string;
}

export interface DepartmentOverview {
  department: TeamMember["department"];
  summary: string;
}

/**
 * Only add verified team members here once individual names, designations,
 * responsibilities, and optional consented photographs/LinkedIn links are approved.
 * Never add placeholder or fabricated names.
 */
export const TEAM_MEMBERS: TeamMember[] = [];

export const TEAM_DEPARTMENTS: DepartmentOverview[] = [
  {
    department: "Leadership",
    summary:
      "Guides service quality standards, operational governance, and long-term direction.",
  },
  {
    department: "Wellness Professionals",
    summary:
      "Trained massage and wellness specialists focused on hygienic, calm, and attentive care.",
  },
  {
    department: "Operations",
    summary:
      "Coordinates Delhi NCR scheduling, centre readiness, and punctual home-visit logistics.",
  },
  {
    department: "Customer Support",
    summary:
      "Handles client appointment requests, enquiries, and clear communication.",
  },
  {
    department: "Technology",
    summary:
      "Maintains the static web platform and develops internal scheduling and operations tools.",
  },
  {
    department: "Data Analytics",
    summary:
      "Analyzes operational metrics, service utilization, and demand trends to improve care.",
  },
  {
    department: "Human Resources",
    summary:
      "Supports onboarding, training coordination, and ethical university internship programmes.",
  },
  {
    department: "Marketing",
    summary:
      "Manages brand communication, educational wellness content, and corporate outreach.",
  },
];
