import type { Metadata } from "next";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { WhatsAppFloatingButton } from "@/components/WhatsAppFloatingButton";
import { COMPANY } from "@/data/site";

export const metadata: Metadata = {
  metadataBase: new URL(`https://${COMPANY.domain}`),
  title: {
    default: "RSP Wellness | Professional Care. Personal Wellness.",
    template: "%s | RSP Wellness",
  },
  description:
    "Professional massage and wellness services in Delhi NCR. Experience tailored home services, our tranquil wellness centre, and corporate wellness programmes.",
  keywords: [
    "RSP Wellness",
    "RSP Wellness Services",
    "RSP Careers",
    "RSP Internship",
    "RSP Campus Recruitment",
    "massage Delhi NCR",
    "home massage Delhi NCR",
    "wellness centre Delhi",
  ],
  openGraph: {
    title: "RSP Wellness | Professional Care. Personal Wellness.",
    description:
      "Experience professional wellness services designed around your comfort, convenience and everyday well-being across Delhi NCR.",
    url: `https://${COMPANY.domain}`,
    siteName: COMPANY.name,
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "/images/hero-wellness.jpg",
        width: 1200,
        height: 675,
        alt: "RSP Wellness sanctuary lounge in Delhi NCR",
      },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: COMPANY.name,
    description: COMPANY.businessType,
    url: `https://${COMPANY.domain}`,
    email: COMPANY.email,
    telephone: COMPANY.phone,
    foundingDate: COMPANY.founded,
    address: {
      "@type": "PostalAddress",
      streetAddress: "Block B, Connaught Place",
      addressLocality: "New Delhi",
      addressRegion: "Delhi NCR",
      postalCode: "110001",
      addressCountry: "IN",
    },
    areaServed: COMPANY.serviceAreas,
    openingHours: "Mo-Su 08:00-21:00",
  };

  return (
    <html lang="en" className="h-full antialiased">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Playfair+Display:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
      </head>
      <body className="min-h-full flex flex-col bg-[#FAF8F3] text-[#202823]">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
        <WhatsAppFloatingButton />
      </body>
    </html>
  );
}
