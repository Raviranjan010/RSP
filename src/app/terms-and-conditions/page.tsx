import type { Metadata } from "next";
import { SITE_CONFIG } from "@/data/company";
import { TermsContent } from "@/app/terms/page";

export const metadata: Metadata = {
  title: "Terms and Conditions",
  description: "Terms and Conditions template for RSP Wellness website and services.",
  alternates: {
    canonical: `${SITE_CONFIG.siteUrl}/terms/`,
  },
};

export default function TermsAndConditionsPage() {
  return <TermsContent />;
}
