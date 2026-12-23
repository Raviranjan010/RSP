import Link from "next/link";
import { COMPANY, SERVICES } from "@/data/site";
import { Logo } from "./Logo";
import { Mail, MapPin, Phone } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-[#E2DDD0] bg-[#163D32] text-[#FAF8F3]">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-4">
            <Logo variant="light" showTagline />
            <p className="text-sm leading-relaxed text-[#FAF8F3]/80">
              {COMPANY.name} delivers calm, hygienic, and dependable massage and wellness
              experiences across {COMPANY.headquarters}—both at your residence and at our
              wellness centre.
            </p>
            <div className="space-y-2 pt-1 text-xs text-[#E5D4B3]">
              <p className="flex items-center gap-2">
                <MapPin className="h-3.5 w-3.5 shrink-0 text-[#C6A46C]" />
                <span>{COMPANY.address}</span>
              </p>
              <p className="flex items-center gap-2">
                <Phone className="h-3.5 w-3.5 shrink-0 text-[#C6A46C]" />
                <a href={`tel:${COMPANY.phone.replace(/\s+/g, "")}`} className="hover:underline">
                  {COMPANY.phone}
                </a>
              </p>
              <p className="flex items-center gap-2">
                <Mail className="h-3.5 w-3.5 shrink-0 text-[#C6A46C]" />
                <a href={`mailto:${COMPANY.email}`} className="hover:underline">
                  {COMPANY.email}
                </a>
              </p>
            </div>
          </div>

          <div>
            <h3 className="font-serif text-base font-semibold text-[#E5D4B3]">Company</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#FAF8F3]/85">
              <li>
                <Link href="/" className="hover:text-[#C6A46C]">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/about/" className="hover:text-[#C6A46C]">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/team/" className="hover:text-[#C6A46C]">
                  Our Team
                </Link>
              </li>
              <li>
                <Link href="/gallery/" className="hover:text-[#C6A46C]">
                  Gallery
                </Link>
              </li>
              <li>
                <Link href="/life-at-rsp/" className="hover:text-[#C6A46C]">
                  Life at RSP
                </Link>
              </li>
              <li>
                <Link href="/technology/" className="hover:text-[#C6A46C]">
                  Technology at RSP
                </Link>
              </li>
              <li>
                <Link href="/faq/" className="hover:text-[#C6A46C]">
                  FAQs
                </Link>
              </li>
              <li>
                <Link href="/contact/" className="hover:text-[#C6A46C]">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-serif text-base font-semibold text-[#E5D4B3]">Services</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#FAF8F3]/85">
              {SERVICES.map((service) => (
                <li key={service.slug}>
                  <Link href={`/services/#${service.slug}`} className="hover:text-[#C6A46C]">
                    {service.name} ({service.duration})
                  </Link>
                </li>
              ))}
              <li className="pt-2 border-t border-[#FAF8F3]/15">
                <Link href="/booking/" className="font-medium text-[#E5D4B3] hover:text-[#C6A46C]">
                  Request Appointment
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-serif text-base font-semibold text-[#E5D4B3]">
              Careers & Governance
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#FAF8F3]/85">
              <li>
                <Link href="/careers/" className="hover:text-[#C6A46C]">
                  Careers & Internships
                </Link>
              </li>
              <li>
                <Link href="/campus-hiring/" className="hover:text-[#C6A46C]">
                  Campus Hiring (TPOs)
                </Link>
              </li>
              <li>
                <a
                  href={COMPANY.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#C6A46C]"
                >
                  LinkedIn
                </a>
              </li>
              <li>
                <a
                  href={COMPANY.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#C6A46C]"
                >
                  Instagram
                </a>
              </li>
              <li className="pt-2 border-t border-[#FAF8F3]/15">
                <Link href="/privacy-policy/" className="hover:text-[#C6A46C]">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms-and-conditions/" className="hover:text-[#C6A46C]">
                  Terms & Conditions
                </Link>
              </li>
              <li>
                <Link href="/cancellation-policy/" className="hover:text-[#C6A46C]">
                  Cancellation Policy
                </Link>
              </li>
              <li>
                <Link href="/recruitment-policy/" className="hover:text-[#C6A46C]">
                  Recruitment Policy
                </Link>
              </li>
              <li>
                <Link href="/security/" className="hover:text-[#C6A46C]">
                  Security Contact
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-[#FAF8F3]/15 pt-6 text-xs text-[#FAF8F3]/70 sm:flex-row">
          <p>© {COMPANY.founded} {COMPANY.name}. All rights reserved.</p>
          <p>{COMPANY.tagline} • {COMPANY.headquarters}</p>
        </div>
      </div>
    </footer>
  );
}
