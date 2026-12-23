import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { COMPANY, SITE_CONFIG } from "@/data/company";
import { Breadcrumbs } from "@/components/Breadcrumbs";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Contact RSP Wellness for service enquiries, corporate wellness programmes, or university placement coordination in Delhi NCR.",
  alternates: {
    canonical: `${SITE_CONFIG.siteUrl}/contact/`,
  },
};

export default function ContactPage() {
  const whatsappUrl = COMPANY.whatsappNumber
    ? `https://wa.me/${COMPANY.whatsappNumber}?text=${encodeURIComponent(
        `Hello ${COMPANY.name}, I would like to get in touch regarding services in ${COMPANY.headquarters}.`
      )}`
    : null;

  return (
    <div className="pb-20">
      <section className="border-b border-[#D9DFDA] bg-[#103B32] py-16 text-[#FAF8F3] sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ label: "Contact Us" }]} />
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#E7D7BA]">
            Contact Us
          </p>
          <h1 className="mt-2 max-w-3xl font-serif text-4xl font-semibold sm:text-5xl">
            Connect With {COMPANY.name}
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#FAF8F3]/85 sm:text-base">
            Reach our team in {COMPANY.headquarters} for service enquiries, corporate wellness
            programmes, or university placement coordination.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="space-y-4 rounded-3xl border border-[#D9DFDA] bg-white p-6 text-sm sm:p-8 lg:col-span-5">
            <h2 className="font-serif text-2xl font-semibold text-[#103B32]">
              Official Contact Channels
            </h2>

            {COMPANY.phone && (
              <div className="flex items-start gap-3 pt-2">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#B89458]" aria-hidden="true" />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#4C5A54]">
                    Business Phone
                  </p>
                  <a
                    href={`tel:${COMPANY.phone.replace(/\s+/g, "")}`}
                    className="font-medium text-[#103B32] hover:underline"
                  >
                    {COMPANY.phone}
                  </a>
                </div>
              </div>
            )}

            <div className="flex items-start gap-3 pt-2">
              <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#B89458]" aria-hidden="true" />
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#4C5A54]">
                  Official Email
                </p>
                <a
                  href={`mailto:${COMPANY.email}`}
                  className="font-medium text-[#103B32] hover:underline"
                >
                  {COMPANY.email}
                </a>
              </div>
            </div>

            {COMPANY.operatingHours && (
              <div className="flex items-start gap-3">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#B89458]" aria-hidden="true" />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#4C5A54]">
                    Operating Hours
                  </p>
                  <p className="text-[#1D2925]">{COMPANY.operatingHours}</p>
                </div>
              </div>
            )}

            <div className="flex items-start gap-3">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#B89458]" aria-hidden="true" />
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#4C5A54]">
                  Operating Region & Model
                </p>
                <p className="text-[#1D2925]">
                  {COMPANY.streetAddress ?? COMPANY.headquarters}
                </p>
                <p className="mt-1 text-xs text-[#4C5A54]">{COMPANY.businessModel}</p>
              </div>
            </div>

            <div className="flex flex-wrap gap-3 pt-4">
              <a
                href={`mailto:${COMPANY.email}?subject=${encodeURIComponent(
                  `General Enquiry — ${COMPANY.name}`
                )}`}
                className="inline-flex items-center gap-2 rounded-full bg-[#103B32] px-6 py-3 text-sm font-medium text-[#FAF8F3] hover:bg-[#0A2922]"
              >
                <Mail className="h-4 w-4 text-[#B89458]" aria-hidden="true" />
                Send Email
              </a>
              {whatsappUrl && (
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-[#103B32] px-5 py-3 text-sm font-medium text-[#103B32] hover:bg-[#DCE7DF]/40"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  Chat on WhatsApp
                </a>
              )}
            </div>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:col-span-7">
            <div className="flex flex-col justify-between rounded-3xl border border-[#D9DFDA] bg-white p-6">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#735624]">
                  Individuals & Professionals
                </p>
                <h2 className="mt-2 font-serif text-xl font-semibold text-[#103B32]">
                  Service Enquiries
                </h2>
                <p className="mt-2 text-sm text-[#4C5A54]">
                  Write to us with your preferred therapy, residential or centre preference, and
                  area in {COMPANY.headquarters}.
                </p>
              </div>
              <a
                href={`mailto:${COMPANY.email}?subject=${encodeURIComponent(
                  "Service Enquiry — Delhi NCR"
                )}`}
                className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#103B32] hover:text-[#735624]"
              >
                Email for Services
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>

            <div className="flex flex-col justify-between rounded-3xl border border-[#D9DFDA] bg-white p-6">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#735624]">
                  Organizations
                </p>
                <h2 className="mt-2 font-serif text-xl font-semibold text-[#103B32]">
                  Corporate Wellness
                </h2>
                <p className="mt-2 text-sm text-[#4C5A54]">
                  Planning workplace wellness days or team sessions? Share your team size and
                  office location.
                </p>
              </div>
              <a
                href={`mailto:${COMPANY.email}?subject=${encodeURIComponent(
                  "Corporate Wellness Enquiry — Delhi NCR"
                )}`}
                className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#103B32] hover:text-[#735624]"
              >
                Email Corporate Desk
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>

            <div className="flex flex-col justify-between rounded-3xl border border-[#D9DFDA] bg-[#DCE7DF]/35 p-6 sm:col-span-2">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#735624]">
                  Universities & Placement Cells
                </p>
                <h2 className="mt-2 font-serif text-xl font-semibold text-[#103B32]">
                  Campus Recruitment Coordination
                </h2>
                <p className="mt-2 text-sm text-[#4C5A54]">
                  Placement officers and students can review our Campus Recruitment portal and
                  Technology overview prior to reaching out via {COMPANY.hrEmail}.
                </p>
              </div>
              <div className="mt-5 flex flex-wrap gap-3">
                <Link
                  href="/campus-hiring/"
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#103B32] px-5 py-2.5 text-xs font-semibold text-[#FAF8F3] hover:bg-[#0A2922]"
                >
                  Campus Recruitment
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
                <Link
                  href="/careers/"
                  className="rounded-full border border-[#103B32] bg-white px-5 py-2.5 text-xs font-semibold text-[#103B32] hover:bg-[#DCE7DF]/40"
                >
                  View Careers
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
