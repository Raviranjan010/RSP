"use client";

import Link from "next/link";
import { useState } from "react";
import {
  ArrowRight,
  BadgeIndianRupee,
  CalendarCheck,
  ChevronDown,
  Clock,
  Headphones,
  Lock,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
  Sparkles,
  Users,
} from "lucide-react";
import {
  COMPANY,
  COMPANY_HIGHLIGHTS,
  HOW_IT_WORKS,
  WHY_CHOOSE_RSP,
} from "@/data/company";
import { SERVICES } from "@/data/services";
import { TEAM_DEPARTMENTS, TEAM_MEMBERS } from "@/data/team";
import { GALLERY_ITEMS } from "@/data/gallery";
import { FAQS } from "@/data/faq";
import { Reveal } from "./Reveal";

const BENEFIT_ICONS = {
  ShieldCheck,
  BadgeIndianRupee,
  CalendarCheck,
  Sparkles,
  Lock,
  Clock,
  Headphones,
};

export function HomeClient() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const whatsappDirectUrl = COMPANY.whatsappNumber
    ? `https://wa.me/${COMPANY.whatsappNumber}?text=${encodeURIComponent(
        `Hello ${COMPANY.name}, I would like to enquire about wellness services in ${COMPANY.headquarters}.`
      )}`
    : null;

  return (
    <>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-[#103B32] text-[#FAF8F3]">
        <div className="absolute inset-0">
          <picture>
            <source media="(max-width: 767px)" srcSet="/images/hero/sanctuary-mobile.webp" />
            <img
              src="/images/hero/sanctuary.webp"
              alt="Calm wellness sanctuary aesthetic representing RSP Wellness"
              width={1600}
              height={900}
              fetchPriority="high"
              className="h-full w-full object-cover opacity-45"
            />
          </picture>
          <div className="absolute inset-0 bg-linear-to-r from-[#0A2922]/94 via-[#103B32]/82 to-[#103B32]/50" />
        </div>

        <div className="relative mx-auto max-w-7xl px-4 py-24 sm:px-6 sm:py-32 lg:px-8 lg:py-36">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#B89458]/60 bg-[#0A2922]/70 px-4 py-1.5 text-xs font-medium tracking-wide text-[#E7D7BA]">
              {COMPANY.tagline} • {COMPANY.headquarters}
            </span>
            <h1 className="mt-6 font-serif text-4xl font-semibold leading-tight tracking-tight text-[#FAF8F3] sm:text-5xl lg:text-6xl">
              Discover a Better Way to Relax.
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-[#FAF8F3]/85 sm:text-lg">
              Experience professional wellness services designed around your comfort,
              convenience and everyday well-being across home services and wellness centre care in{" "}
              {COMPANY.headquarters}.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href="#services"
                className="inline-flex items-center gap-2 rounded-full bg-[#B89458] px-7 py-3.5 text-sm font-semibold text-[#0A2922] shadow-md transition-colors hover:bg-[#E7D7BA]"
              >
                Explore Services
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <Link
                href="/contact/"
                className="inline-flex items-center gap-2 rounded-full border border-[#FAF8F3]/45 bg-[#FAF8F3]/10 px-7 py-3.5 text-sm font-medium text-[#FAF8F3] backdrop-blur-xs transition-colors hover:bg-[#FAF8F3]/20"
              >
                Contact Our Team
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Company Introduction & Factual Highlights */}
      <section id="about" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <Reveal>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#735624]">
              About {COMPANY.name}
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-[#103B32] sm:text-4xl">
              Accessible, Hygienic Wellness Care in {COMPANY.headquarters}
            </h2>
            <div className="mt-5 space-y-4 text-sm leading-relaxed text-[#1D2925]/85 sm:text-base">
              <p>
                <strong>{COMPANY.name}</strong> is an emerging wellness service business focused on
                making professional massage and relaxation care more accessible and convenient.
              </p>
              <p>
                Our {COMPANY.teamSizeLabel} team brings together service operations, customer
                support, and technology to create a dependable experience for individuals, working
                professionals, and corporate clients across {COMPANY.headquarters}.
              </p>
            </div>

            <div className="mt-7 flex flex-wrap gap-5">
              <Link
                href="/about/"
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#103B32] hover:text-[#735624]"
              >
                Read about RSP Wellness
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/campus-hiring/"
                className="inline-flex items-center gap-2 text-sm font-medium text-[#4C5A54] hover:text-[#103B32]"
              >
                Campus Recruitment Info
              </Link>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="overflow-hidden rounded-3xl border border-[#D9DFDA] bg-[#DCE7DF]/40 shadow-xs">
              <img
                src="/images/services/swedish-massage.webp"
                alt="Illustrative tranquil treatment table setup reflecting RSP Wellness care standards"
                width={960}
                height={720}
                loading="lazy"
                className="aspect-4/3 w-full object-cover"
              />
              <div className="flex flex-wrap items-center justify-between gap-2 px-6 py-4 text-xs text-[#4C5A54]">
                <span className="inline-flex items-center gap-2 font-medium text-[#103B32]">
                  <Users className="h-4 w-4 text-[#B89458]" aria-hidden="true" />
                  {COMPANY.teamSizeLabel} • {COMPANY.headquarters}
                </span>
                <span>Illustrative service ambience</span>
              </div>
            </div>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-6">
          {COMPANY_HIGHLIGHTS.map((item) => (
            <div
              key={item.label}
              className="rounded-2xl border border-[#D9DFDA] bg-white p-4"
            >
              <p className="text-[11px] font-semibold uppercase tracking-wider text-[#4C5A54]">
                {item.label}
              </p>
              <p className="mt-1 font-serif text-base font-semibold text-[#103B32] break-words">
                {item.value}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Services */}
      <section id="services" className="border-y border-[#D9DFDA] bg-[#DCE7DF]/35 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#735624]">
                Our Services
              </p>
              <h2 className="mt-2 font-serif text-3xl font-semibold text-[#103B32] sm:text-4xl">
                Curated Wellness Therapies
              </h2>
              <p className="mt-2 max-w-2xl text-sm text-[#4C5A54]">
                Explore available services across residential home visits, centre appointments, and
                workplace wellness enquiries.
              </p>
            </div>
            <Link
              href="/services/"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#103B32] hover:text-[#735624]"
            >
              View all services
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </Reveal>

          <div className="mt-10 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((service, idx) => (
              <Reveal key={service.slug} delay={idx * 0.04}>
                <article className="flex h-full flex-col overflow-hidden rounded-3xl border border-[#D9DFDA] bg-white shadow-xs transition-all duration-300 hover:-translate-y-1 hover:shadow-md">
                  <div className="aspect-4/3 w-full overflow-hidden bg-[#DCE7DF]/30">
                    <img
                      src={service.image}
                      alt={service.imageAlt}
                      width={960}
                      height={720}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <div className="flex items-start justify-between gap-3">
                      <h3 className="font-serif text-xl font-semibold text-[#103B32]">
                        {service.name}
                      </h3>
                      <span className="shrink-0 rounded-full bg-[#DCE7DF] px-3 py-1 text-xs font-semibold text-[#103B32]">
                        {service.price}
                      </span>
                    </div>
                    <p className="mt-1 inline-flex items-center gap-1.5 text-xs font-medium text-[#735624]">
                      <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                      {service.duration} • {service.deliveryModes.join(" / ")}
                    </p>
                    <p className="mt-3 flex-1 text-sm leading-relaxed text-[#4C5A54]">
                      {service.shortDescription}
                    </p>
                    <div className="mt-6 flex items-center gap-3 border-t border-[#D9DFDA] pt-4">
                      <Link
                        href={`/services/${service.slug}/`}
                        className="flex-1 rounded-full border border-[#103B32]/35 px-4 py-2.5 text-center text-xs font-semibold text-[#103B32] transition-colors hover:border-[#103B32] hover:bg-[#DCE7DF]/40"
                      >
                        View Details
                      </Link>
                      <a
                        href={`mailto:${COMPANY.email}?subject=${encodeURIComponent(
                          `Service Enquiry — ${service.name}`
                        )}`}
                        className="flex-1 rounded-full bg-[#103B32] px-4 py-2.5 text-center text-xs font-semibold text-[#FAF8F3] transition-colors hover:bg-[#0A2922]"
                      >
                        Enquire
                      </a>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Why choose RSP */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <Reveal className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#735624]">
            Why Choose RSP
          </p>
          <h2 className="mt-2 font-serif text-3xl font-semibold text-[#103B32] sm:text-4xl">
            Operating Standards Built Around Trust
          </h2>
        </Reveal>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {WHY_CHOOSE_RSP.map((item, idx) => {
            const Icon = BENEFIT_ICONS[item.icon];
            return (
              <Reveal key={item.title} delay={idx * 0.04}>
                <div className="h-full rounded-2xl border border-[#D9DFDA] bg-white p-6 transition-colors hover:border-[#B89458]">
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#103B32] text-[#B89458]">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="mt-4 font-serif text-lg font-semibold text-[#103B32]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#4C5A54]">
                    {item.description}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* How Appointments Work */}
      <section className="bg-[#103B32] py-20 text-[#FAF8F3]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#E7D7BA]">
              How Appointments Work
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold sm:text-4xl">
              Simple, Direct Request Process
            </h2>
          </Reveal>

          <div className="mt-12 grid gap-6 md:grid-cols-4">
            {HOW_IT_WORKS.map((item, idx) => (
              <Reveal key={item.step} delay={idx * 0.05}>
                <div className="flex h-full flex-col rounded-3xl border border-[#FAF8F3]/15 bg-[#0A2922]/80 p-6">
                  <span className="font-serif text-3xl font-semibold text-[#E7D7BA]">
                    {item.step}
                  </span>
                  <h3 className="mt-3 font-serif text-xl font-semibold text-[#FAF8F3]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#FAF8F3]/80">
                    {item.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Team Preview */}
      <section id="team" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <Reveal className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#735624]">
              Our Team
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-[#103B32] sm:text-4xl">
              A {COMPANY.teamSizeLabel} Multidisciplinary Team
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-[#4C5A54]">
              {TEAM_MEMBERS.length > 0
                ? "Meet the professionals delivering wellness care, operations, and digital systems."
                : "Individual team member profiles and consented photographs are published here as they are approved. Below is how our 10–12 member organization is structured."}
            </p>
          </div>
          <Link
            href="/team/"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#103B32] hover:text-[#735624]"
          >
            View team overview
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </Reveal>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {TEAM_DEPARTMENTS.slice(0, 4).map((dept, idx) => (
            <Reveal key={dept.department} delay={idx * 0.04}>
              <div className="h-full rounded-2xl border border-[#D9DFDA] bg-white p-6">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#735624]">
                  Department
                </p>
                <h3 className="mt-1 font-serif text-lg font-semibold text-[#103B32]">
                  {dept.department}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#4C5A54]">{dept.summary}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Gallery Preview */}
      <section className="border-y border-[#D9DFDA] bg-[#DCE7DF]/35 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#735624]">
                Gallery Preview
              </p>
              <h2 className="mt-2 font-serif text-3xl font-semibold text-[#103B32] sm:text-4xl">
                Service Ambience & Preparation
              </h2>
              <p className="mt-2 max-w-2xl text-sm text-[#4C5A54]">
                Illustrative visuals of our therapy aesthetic; genuine workplace and team photos
                will be added once captured.
              </p>
            </div>
            <Link
              href="/gallery/"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#103B32] hover:text-[#735624]"
            >
              Explore full gallery
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </Reveal>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {GALLERY_ITEMS.slice(0, 6).map((item, idx) => (
              <Reveal key={item.id} delay={idx * 0.04}>
                <figure className="overflow-hidden rounded-2xl border border-[#D9DFDA] bg-white">
                  <div className="aspect-4/3 overflow-hidden">
                    <img
                      src={item.image}
                      alt={item.title}
                      width={960}
                      height={720}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                    />
                  </div>
                  <figcaption className="p-4">
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-[#735624]">
                      {item.category}
                    </p>
                    <p className="mt-1 font-serif text-base font-semibold text-[#103B32]">
                      {item.title}
                    </p>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Technology & Careers */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <Reveal>
          <div className="overflow-hidden rounded-3xl border border-[#B89458]/40 bg-[#103B32] px-6 py-12 text-[#FAF8F3] sm:px-12 sm:py-16">
            <div className="max-w-3xl">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#E7D7BA]">
                Technology & Careers
              </p>
              <h2 className="mt-2 font-serif text-3xl font-semibold sm:text-4xl">
                Building the Technology Behind Better Wellness Experiences
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#FAF8F3]/85 sm:text-base">
                At {COMPANY.name}, we are exploring digital solutions for service discovery,
                appointment management, operational efficiency, and business analytics—supporting
                structured engineering and analytics internship tracks.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <Link
                  href="/technology/"
                  className="inline-flex items-center gap-2 rounded-full bg-[#B89458] px-6 py-3 text-sm font-semibold text-[#0A2922] transition-colors hover:bg-[#E7D7BA]"
                >
                  Explore Technology
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/careers/"
                  className="inline-flex items-center gap-2 rounded-full border border-[#FAF8F3]/40 px-6 py-3 text-sm font-medium text-[#FAF8F3] transition-colors hover:bg-[#FAF8F3]/10"
                >
                  View Careers
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* FAQs Accordion */}
      <section className="border-t border-[#D9DFDA] bg-[#DCE7DF]/30 py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Reveal className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#735624]">
                FAQs
              </p>
              <h2 className="mt-2 font-serif text-3xl font-semibold text-[#103B32]">
                Frequently Asked Questions
              </h2>
            </div>
            <Link
              href="/faq/"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#103B32] hover:text-[#735624]"
            >
              All FAQs
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </Reveal>

          <div className="mt-8 space-y-3">
            {FAQS.slice(0, 5).map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={faq.question}
                  className="overflow-hidden rounded-2xl border border-[#D9DFDA] bg-white"
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="flex w-full items-center justify-between gap-4 px-6 py-4 text-left"
                  >
                    <span className="font-serif text-base font-semibold text-[#103B32]">
                      {faq.question}
                    </span>
                    <ChevronDown
                      aria-hidden="true"
                      className={`h-4 w-4 shrink-0 text-[#103B32] transition-transform ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="border-t border-[#D9DFDA] px-6 py-4 text-sm text-[#4C5A54]">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Contact section */}
      <section id="contact" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          <Reveal className="space-y-6 lg:col-span-5">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#735624]">
                Contact {COMPANY.name}
              </p>
              <h2 className="mt-2 font-serif text-3xl font-semibold text-[#103B32] sm:text-4xl">
                Connect With Our Team
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#4C5A54]">
                Reach us for appointment requests in {COMPANY.headquarters}, corporate wellness
                enquiries, or university placement coordination.
              </p>
            </div>

            <div className="space-y-4 rounded-3xl border border-[#D9DFDA] bg-white p-6 text-sm">
              {COMPANY.phone && (
                <div className="flex items-start gap-3">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#B89458]" aria-hidden="true" />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#4C5A54]">
                      Phone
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

              <div className="flex items-start gap-3">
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
            </div>

            <div className="flex flex-wrap gap-3">
              {whatsappDirectUrl && (
                <a
                  href={whatsappDirectUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[#103B32] px-6 py-3 text-sm font-medium text-[#FAF8F3] hover:bg-[#0A2922]"
                >
                  <MessageCircle className="h-4 w-4 text-[#B89458]" aria-hidden="true" />
                  Message on WhatsApp
                </a>
              )}
              <a
                href={`mailto:${COMPANY.email}?subject=${encodeURIComponent(
                  `Enquiry — ${COMPANY.name}`
                )}`}
                className="inline-flex items-center gap-2 rounded-full bg-[#103B32] px-6 py-3 text-sm font-medium text-[#FAF8F3] hover:bg-[#0A2922]"
              >
                <Mail className="h-4 w-4 text-[#B89458]" aria-hidden="true" />
                Email Our Team
              </a>
              <Link
                href="/contact/"
                className="inline-flex items-center gap-2 rounded-full border border-[#103B32]/35 px-5 py-3 text-sm font-medium text-[#103B32] hover:bg-[#DCE7DF]/40"
              >
                Full Contact Details
              </Link>
            </div>
          </Reveal>

          <Reveal delay={0.08} className="lg:col-span-7">
            <div className="flex h-full flex-col justify-between rounded-3xl border border-[#D9DFDA] bg-white p-6 shadow-xs sm:p-8">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#735624]">
                  Direct Communication
                </p>
                <h3 className="mt-2 font-serif text-2xl font-semibold text-[#103B32]">
                  Appointments, Corporate Wellness & Campus Enquiries
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#4C5A54]">
                  To protect client privacy and keep this site lightweight and static, all
                  enquiries are handled directly by our coordination team via official email
                  {whatsappDirectUrl ? " or business WhatsApp" : ""}.
                </p>
                <div className="mt-6 grid gap-4 sm:grid-cols-2">
                  <div className="rounded-2xl border border-[#D9DFDA] bg-[#FAF8F3] p-4">
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#735624]">
                      For Customers & Corporates
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-[#4C5A54]">
                      Share your preferred service, home or centre preference, and neighbourhood in{" "}
                      {COMPANY.headquarters}.
                    </p>
                  </div>
                  <div className="rounded-2xl border border-[#D9DFDA] bg-[#FAF8F3] p-4">
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#735624]">
                      For Placement Officers
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-[#4C5A54]">
                      Visit our{" "}
                      <Link href="/campus-hiring/" className="font-semibold text-[#103B32] underline">
                        Campus Recruitment
                      </Link>{" "}
                      and{" "}
                      <Link href="/technology/" className="font-semibold text-[#103B32] underline">
                        Technology
                      </Link>{" "}
                      pages for internship details.
                    </p>
                  </div>
                </div>
              </div>
              <div className="mt-6 border-t border-[#D9DFDA] pt-5">
                <a
                  href={`mailto:${COMPANY.email}?subject=${encodeURIComponent(
                    `Wellness Enquiry — ${COMPANY.name}`
                  )}`}
                  className="inline-flex items-center gap-2 rounded-full bg-[#103B32] px-6 py-3 text-sm font-medium text-[#FAF8F3] hover:bg-[#0A2922]"
                >
                  <Mail className="h-4 w-4 text-[#B89458]" aria-hidden="true" />
                  Contact {COMPANY.email}
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
