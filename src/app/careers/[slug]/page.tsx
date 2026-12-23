import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { COMPANY, SITE_CONFIG } from "@/data/company";
import { getRoleBySlug, INTERNSHIP_ROLES } from "@/data/careers";
import { InternshipDetailPage } from "@/components/InternshipDetailPage";

export const dynamicParams = false;

export function generateStaticParams() {
  return INTERNSHIP_ROLES.map((role) => ({ slug: role.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const role = getRoleBySlug(slug);
  if (!role) return {};

  return {
    title: role.title,
    description: `${role.title} specification at ${COMPANY.name} — eligibility, required skills, responsibilities, and selection procedure.`,
    alternates: {
      canonical: `${SITE_CONFIG.siteUrl}/careers/${role.slug}/`,
    },
  };
}

export default async function CareerRoleDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const role = getRoleBySlug(slug);
  if (!role) notFound();

  const jobPostingSchema = role.confirmedOpen
    ? {
        "@context": "https://schema.org",
        "@type": "JobPosting",
        title: role.title,
        description: role.summary,
        employmentType: "INTERN",
        hiringOrganization: {
          "@type": "Organization",
          name: COMPANY.name,
          sameAs: SITE_CONFIG.siteUrl,
        },
        jobLocation: {
          "@type": "Place",
          address: {
            "@type": "PostalAddress",
            addressLocality: COMPANY.headquarters,
            addressCountry: "IN",
          },
        },
      }
    : null;

  return (
    <>
      {jobPostingSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jobPostingSchema) }}
        />
      )}
      <InternshipDetailPage role={role} />
    </>
  );
}
