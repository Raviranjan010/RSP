import type { Metadata } from "next";
import { INTERNSHIP_ROLES } from "@/data/site";
import { InternshipDetailPage } from "@/components/InternshipDetailPage";

const role = INTERNSHIP_ROLES.find((r) => r.slug === "data-analyst-intern")!;

export const metadata: Metadata = {
  title: role.title,
  description: `${role.title} (${role.duration}) at RSP Wellness — eligibility, responsibilities, skills, and official application process.`,
};

export default function DataAnalystInternPage() {
  return <InternshipDetailPage role={role} />;
}
