import type { Metadata } from "next";
import "@fontsource/inter/latin-400.css";
import "@fontsource/inter/latin-500.css";
import "@fontsource/inter/latin-600.css";
import "@fontsource/inter/latin-700.css";
import "@fontsource/playfair-display/latin-400.css";
import "@fontsource/playfair-display/latin-600.css";
import "@fontsource/playfair-display/latin-700.css";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { WhatsAppFloatingButton } from "@/components/WhatsAppFloatingButton";
import { MotionProvider } from "@/components/MotionProvider";
import { COMPANY, SITE_CONFIG } from "@/data/company";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.siteUrl),
  title: {
    default: `${COMPANY.name} | ${COMPANY.tagline}`,
    template: `%s | ${COMPANY.name}`,
  },
  description:
    "Professional massage and wellness services in Delhi NCR across home services, wellness centre care, and corporate wellness enquiries.",
  keywords: [
    "RSP Wellness",
    "RSP Wellness Services",
    "RSP Careers",
    "RSP Internship",
    "RSP Campus Recruitment",
    "massage Delhi NCR",
    "wellness services Delhi NCR",
  ],
  robots: SITE_CONFIG.allowIndexing
    ? { index: true, follow: true }
    : { index: false, follow: false },
  openGraph: {
    title: `${COMPANY.name} | ${COMPANY.tagline}`,
    description:
      "Experience professional wellness services designed around your comfort, convenience and everyday well-being.",
    url: SITE_CONFIG.siteUrl,
    siteName: COMPANY.name,
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "/images/og-preview.jpg",
        width: 1200,
        height: 630,
        alt: "RSP Wellness sanctuary ambience",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${COMPANY.name} | ${COMPANY.tagline}`,
    description:
      "Professional massage and wellness services across Delhi NCR.",
    images: ["/images/og-preview.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: COMPANY.name,
    description: COMPANY.businessType,
    url: SITE_CONFIG.siteUrl,
    email: COMPANY.email,
    foundingDate: COMPANY.founded,
    areaServed: COMPANY.headquarters,
  };

  return (
    <html lang="en" className="h-full antialiased">
      <head>
        <link rel="preload" as="image" href="/images/hero/sanctuary.webp" type="image/webp" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
      </head>
      <body className="min-h-full flex flex-col bg-[#FAF8F3] text-[#1D2925]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-[#103B32] focus:px-5 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-[#FAF8F3]"
        >
          Skip to main content
        </a>
        <MotionProvider>
          <Navbar />
          <main id="main-content" className="flex-1">
            {children}
          </main>
          <Footer />
          <WhatsAppFloatingButton />
        </MotionProvider>
      </body>
    </html>
  );
}
