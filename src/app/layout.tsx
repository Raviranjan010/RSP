import type { Metadata } from "next";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { WhatsAppFloatingButton } from "@/components/WhatsAppFloatingButton";

export const metadata: Metadata = {
  metadataBase: new URL("https://rspwellness.in"),
  title: {
    default: "RSP Wellness | Professional Care. Personal Wellness.",
    template: "%s | RSP Wellness",
  },
  description:
    "Professional massage and wellness services in Delhi NCR. Experience tailored home services, our tranquil wellness centre, and corporate wellness programmes.",
  keywords: [
    "RSP Wellness",
    "massage Delhi NCR",
    "home massage Delhi NCR",
    "wellness centre Delhi",
    "Swedish massage Delhi",
    "deep tissue massage",
    "corporate wellness India",
  ],
  openGraph: {
    title: "RSP Wellness | Professional Care. Personal Wellness.",
    description:
      "Experience professional wellness services designed around your comfort, convenience and everyday well-being across Delhi NCR.",
    url: "https://rspwellness.in",
    siteName: "RSP Wellness",
    locale: "en_IN",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Playfair+Display:wght@400;500;600;700&display=swap"
          rel="stylesheet"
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
