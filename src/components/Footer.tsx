import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { COMPANY } from "@/data/company";
import { SERVICES } from "@/data/services";
import { SOCIAL_LINKS } from "@/data/social";
import { Logo } from "./Logo";

export function Footer() {
  return (
    <footer className="border-t border-[#D9DFDA] bg-[#103B32] text-[#FAF8F3]">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-4">
            <Logo variant="light" showTagline />
            <p className="text-sm leading-relaxed text-[#FAF8F3]/85">
              {COMPANY.name} provides professional massage and wellness services across{" "}
              {COMPANY.headquarters}, supporting both home visits and wellness centre
              appointments.
            </p>
            <div className="space-y-2 pt-1 text-xs text-[#E7D7BA]">
              <p className="flex items-center gap-2">
                <MapPin className="h-3.5 w-3.5 shrink-0 text-[#B89458]" aria-hidden="true" />
                <span>{COMPANY.streetAddress ?? `${COMPANY.headquarters} (Home & Centre)`}</span>
              </p>
              {COMPANY.phone && (
                <p className="flex items-center gap-2">
                  <Phone className="h-3.5 w-3.5 shrink-0 text-[#B89458]" aria-hidden="true" />
                  <a href={`tel:${COMPANY.phone.replace(/\s+/g, "")}`} className="hover:underline">
                    {COMPANY.phone}
                  </a>
                </p>
              )}
              <p className="flex items-center gap-2">
                <Mail className="h-3.5 w-3.5 shrink-0 text-[#B89458]" aria-hidden="true" />
                <a href={`mailto:${COMPANY.email}`} className="hover:underline">
                  {COMPANY.email}
                </a>
              </p>
            </div>
          </div>

          <div>
            <h3 className="font-serif text-base font-semibold text-[#E7D7BA]">Company</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#FAF8F3]/85">
              <li>
                <Link href="/" className="hover:text-[#E7D7BA]">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/about/" className="hover:text-[#E7D7BA]">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/team/" className="hover:text-[#E7D7BA]">
                  Our Team
                </Link>
              </li>
              <li>
                <Link href="/gallery/" className="hover:text-[#E7D7BA]">
                  Gallery
                </Link>
              </li>
              <li>
                <Link href="/life-at-rsp/" className="hover:text-[#E7D7BA]">
                  Life at RSP
                </Link>
              </li>
              <li>
                <Link href="/technology/" className="hover:text-[#E7D7BA]">
                  Technology at RSP
                </Link>
              </li>
              <li>
                <Link href="/faq/" className="hover:text-[#E7D7BA]">
                  FAQs
                </Link>
              </li>
              <li>
                <Link href="/contact/" className="hover:text-[#E7D7BA]">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-serif text-base font-semibold text-[#E7D7BA]">Services</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#FAF8F3]/85">
              {SERVICES.map((service) => (
                <li key={service.slug}>
                  <Link href={`/services/${service.slug}/`} className="hover:text-[#E7D7BA]">
                    {service.name} ({service.duration})
                  </Link>
                </li>
              ))}
              <li className="border-t border-[#FAF8F3]/15 pt-2">
                <Link href="/contact/" className="font-medium text-[#E7D7BA] hover:underline">
                  Enquire via Contact Us
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-serif text-base font-semibold text-[#E7D7BA]">
              Careers & Governance
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#FAF8F3]/85">
              <li>
                <Link href="/careers/" className="hover:text-[#E7D7BA]">
                  Careers & Internships
                </Link>
              </li>
              <li>
                <Link href="/campus-hiring/" className="hover:text-[#E7D7BA]">
                  Campus Recruitment
                </Link>
              </li>
              {SOCIAL_LINKS.linkedin && (
                <li>
                  <a
                    href={SOCIAL_LINKS.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#E7D7BA]"
                  >
                    LinkedIn
                  </a>
                </li>
              )}
              {SOCIAL_LINKS.instagram && (
                <li>
                  <a
                    href={SOCIAL_LINKS.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#E7D7BA]"
                  >
                    Instagram
                  </a>
                </li>
              )}
              <li className="border-t border-[#FAF8F3]/15 pt-2">
                <Link href="/privacy-policy/" className="hover:text-[#E7D7BA]">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms/" className="hover:text-[#E7D7BA]">
                  Terms & Conditions
                </Link>
              </li>
              <li>
                <Link href="/cancellation-policy/" className="hover:text-[#E7D7BA]">
                  Cancellation Policy
                </Link>
              </li>
              <li>
                <Link href="/recruitment-policy/" className="hover:text-[#E7D7BA]">
                  Recruitment Fraud Awareness
                </Link>
              </li>
              <li>
                <Link href="/security/" className="hover:text-[#E7D7BA]">
                  Security Contact
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-[#FAF8F3]/15 pt-6 text-xs text-[#FAF8F3]/75 sm:flex-row">
          <p>© {COMPANY.founded} {COMPANY.name}. All rights reserved.</p>
          <p>
            {COMPANY.tagline} • {COMPANY.headquarters}
          </p>
        </div>
      </div>
    </footer>
  );
}
