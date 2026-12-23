import type { Metadata } from "next";
import { Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { COMPANY } from "@/data/site";
import { ContactFormCard } from "@/components/ContactFormCard";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Contact RSP Wellness in Delhi NCR for home massage appointments, Connaught Place centre visits, corporate wellness proposals, or university placement enquiries.",
};

export default function ContactPage() {
  const whatsappUrl = `https://wa.me/${COMPANY.whatsappNumber}?text=${encodeURIComponent(
    `Hello ${COMPANY.name}, I would like to get in touch regarding your services in ${COMPANY.headquarters}.`
  )}`;

  return (
    <div className="pb-20">
      <section className="border-b border-[#E2DDD0] bg-[#163D32] py-16 text-[#FAF8F3] sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C6A46C]">
            Contact Us
          </p>
          <h1 className="mt-3 max-w-3xl font-serif text-4xl font-semibold sm:text-5xl">
            We Are Here to Help You Plan Your Session
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#FAF8F3]/85 sm:text-base">
            Reach our Delhi NCR coordination desk for home bookings, centre visits, corporate
            wellness programmes, or campus recruitment collaborations.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-5">
            <div className="space-y-4 rounded-3xl border border-[#E2DDD0] bg-white/85 p-6 text-sm">
              <h2 className="font-serif text-2xl font-semibold text-[#163D32]">
                Direct Channels
              </h2>

              <div className="flex items-start gap-3 pt-2">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#C6A46C]" />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#556058]">
                    Business Phone
                  </p>
                  <a
                    href={`tel:${COMPANY.phone.replace(/\s+/g, "")}`}
                    className="font-medium text-[#163D32] hover:underline"
                  >
                    {COMPANY.phone}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#C6A46C]" />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#556058]">
                    Official Email
                  </p>
                  <a
                    href={`mailto:${COMPANY.email}`}
                    className="font-medium text-[#163D32] hover:underline"
                  >
                    {COMPANY.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#C6A46C]" />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#556058]">
                    Operating Hours
                  </p>
                  <p className="text-[#202823]">{COMPANY.operatingHours}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#C6A46C]" />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#556058]">
                    Delhi NCR Centre & Coverage
                  </p>
                  <p className="text-[#202823]">{COMPANY.address}</p>
                  <p className="mt-1 text-xs text-[#556058]">
                    Home service coverage: {COMPANY.serviceAreas.join(", ")}
                  </p>
                </div>
              </div>

              <div className="pt-2">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#163D32] px-5 py-3 text-sm font-medium text-[#FAF8F3] hover:bg-[#0F2B23]"
                >
                  <MessageCircle className="h-4 w-4 text-[#C6A46C]" />
                  Chat on WhatsApp
                </a>
              </div>
            </div>

            <div className="rounded-3xl border border-[#E2DDD0] bg-[#F2EFE7]/75 p-6">
              <h3 className="font-serif text-lg font-semibold text-[#163D32]">
                Centre Directions
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-[#556058]">
                Located in Connaught Place, New Delhi with metro connectivity via Rajiv Chowk.
              </p>
              <a
                href="https://maps.google.com/?q=Connaught+Place+New+Delhi"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-2 text-xs font-semibold text-[#163D32] underline decoration-[#C6A46C] underline-offset-4"
              >
                Open in Google Maps
              </a>
            </div>
          </div>

          <div className="lg:col-span-7">
            <ContactFormCard />
          </div>
        </div>
      </section>
    </div>
  );
}
