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
  Linkedin,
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
  FAQS,
  GALLERY_ITEMS,
  HOW_IT_WORKS,
  SERVICES,
  TEAM_MEMBERS,
  WHY_CHOOSE_RSP,
  type ServiceItem,
} from "@/data/site";
import { Reveal } from "./Reveal";
import { ServiceDetailModal } from "./ServiceDetailModal";
import { ContactFormCard } from "./ContactFormCard";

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
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const whatsappDirectUrl = `https://wa.me/${COMPANY.whatsappNumber}?text=${encodeURIComponent(
    `Hello ${COMPANY.name}, I would like to request an appointment in ${COMPANY.headquarters}.`
  )}`;

  return (
    <>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-[#163D32] text-[#FAF8F3]">
        <div className="absolute inset-0">
          <img
            src="/images/hero-wellness.jpg"
            alt="RSP Wellness tranquil sanctuary lounge in Delhi NCR"
            className="h-full w-full object-cover opacity-45"
          />
          <div className="absolute inset-0 bg-linear-to-r from-[#0F2B23]/92 via-[#163D32]/78 to-[#163D32]/45" />
        </div>

        <div className="relative mx-auto max-w-7xl px-4 py-24 sm:px-6 sm:py-32 lg:px-8 lg:py-36">
          <Reveal className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#C6A46C]/50 bg-[#0F2B23]/60 px-4 py-1.5 text-xs font-medium tracking-wide text-[#E5D4B3]">
              {COMPANY.tagline} • {COMPANY.headquarters}
            </span>
            <h1 className="mt-6 font-serif text-4xl font-semibold leading-tight tracking-tight text-[#FAF8F3] sm:text-5xl lg:text-6xl">
              Discover a Better Way to Relax.
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-[#FAF8F3]/85 sm:text-lg">
              Experience professional wellness services designed around your comfort,
              convenience and everyday well-being across home visits and our {COMPANY.headquarters}{" "}
              wellness centre.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/booking/"
                className="inline-flex items-center gap-2 rounded-full bg-[#C6A46C] px-7 py-3.5 text-sm font-semibold text-[#0F2B23] shadow-md transition-all hover:bg-[#E5D4B3]"
              >
                Request Appointment
                <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href="#services"
                className="inline-flex items-center gap-2 rounded-full border border-[#FAF8F3]/40 bg-[#FAF8F3]/10 px-7 py-3.5 text-sm font-medium text-[#FAF8F3] backdrop-blur-xs transition-colors hover:bg-[#FAF8F3]/20"
              >
                Explore Services
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      {/* About RSP + Factual Company Highlights */}
      <section id="about" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <Reveal>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C6A46C]">
              About RSP Wellness
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-[#163D32] sm:text-4xl">
              Accessible, Hygienic Wellness Care in {COMPANY.headquarters}
            </h2>
            <div className="mt-5 space-y-4 text-sm leading-relaxed text-[#202823]/85 sm:text-base">
              <p>
                <strong>{COMPANY.name}</strong> is an emerging massage and wellness service
                organization focused on making dependable, hygienic care accessible for individuals,
                working professionals, and corporate teams across {COMPANY.headquarters}.
              </p>
              <p>
                Our team brings together certified wellness therapists, client operations, customer
                support, and software engineering to deliver calm experiences—whether at your
                residence or inside our Connaught Place centre.
              </p>
            </div>

            <div className="mt-7 flex flex-wrap gap-4">
              <Link
                href="/about/"
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#163D32] hover:text-[#C6A46C]"
              >
                Read our full story & values
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/campus-hiring/"
                className="inline-flex items-center gap-2 text-sm font-medium text-[#556058] hover:text-[#163D32]"
              >
                Placement Cell Info
              </Link>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="overflow-hidden rounded-3xl border border-[#E2DDD0] bg-[#F2EFE7] shadow-sm">
              <img
                src="/images/team-rsp.jpg"
                alt="RSP Wellness team at our Delhi NCR centre"
                className="aspect-16/10 w-full object-cover"
              />
              <div className="flex items-center justify-between px-6 py-4 text-xs text-[#556058]">
                <span className="inline-flex items-center gap-2 font-medium text-[#163D32]">
                  <Users className="h-4 w-4 text-[#C6A46C]" />
                  {COMPANY.teamSizeLabel} • {COMPANY.headquarters}
                </span>
                <span>{COMPANY.businessModel}</span>
              </div>
            </div>
          </Reveal>
        </div>

        {/* Factual Highlights */}
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-6">
          {COMPANY_HIGHLIGHTS.map((item) => (
            <div
              key={item.label}
              className="rounded-2xl border border-[#E2DDD0] bg-white/80 p-4"
            >
              <p className="text-[11px] font-semibold uppercase tracking-wider text-[#556058]">
                {item.label}
              </p>
              <p className="mt-1 font-serif text-base font-semibold text-[#163D32]">
                {item.value}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Our Services */}
      <section id="services" className="border-y border-[#E2DDD0] bg-[#F2EFE7]/55 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C6A46C]">
                Our Services
              </p>
              <h2 className="mt-2 font-serif text-3xl font-semibold text-[#163D32] sm:text-4xl">
                Curated Wellness Therapies
              </h2>
              <p className="mt-2 max-w-2xl text-sm text-[#556058]">
                Delivered exclusively by trained RSP Wellness specialists across home visits, our
                centre, and corporate wellness sessions.
              </p>
            </div>
            <Link
              href="/services/"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#163D32] hover:text-[#C6A46C]"
            >
              Compare all services
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Reveal>

          <div className="mt-10 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((service, idx) => (
              <Reveal key={service.slug} delay={idx * 0.05}>
                <article className="flex h-full flex-col overflow-hidden rounded-3xl border border-[#E2DDD0] bg-[#FAF8F3] shadow-xs transition-all duration-300 hover:-translate-y-1 hover:shadow-md">
                  <div className="aspect-4/3 w-full overflow-hidden bg-[#F2EFE7]">
                    <img
                      src={service.image}
                      alt={service.name}
                      className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <div className="flex items-start justify-between gap-3">
                      <h3 className="font-serif text-xl font-semibold text-[#163D32]">
                        {service.name}
                      </h3>
                      <span className="shrink-0 rounded-full bg-[#163D32]/8 px-3 py-1 text-xs font-semibold text-[#163D32]">
                        {service.price}
                      </span>
                    </div>
                    <p className="mt-1 inline-flex items-center gap-1.5 text-xs font-medium text-[#C6A46C]">
                      <Clock className="h-3.5 w-3.5" />
                      {service.duration} • {service.deliveryModes.join(" / ")}
                    </p>
                    <p className="mt-3 flex-1 text-sm leading-relaxed text-[#556058]">
                      {service.shortDescription}
                    </p>
                    <div className="mt-6 flex items-center gap-3 border-t border-[#E2DDD0]/80 pt-4">
                      <button
                        type="button"
                        onClick={() => setSelectedService(service)}
                        className="flex-1 rounded-full border border-[#163D32]/30 px-4 py-2.5 text-xs font-semibold text-[#163D32] transition-colors hover:border-[#163D32] hover:bg-[#163D32]/5"
                      >
                        View Details
                      </button>
                      <Link
                        href={`/booking/?service=${service.slug}`}
                        className="flex-1 rounded-full bg-[#163D32] px-4 py-2.5 text-center text-xs font-semibold text-[#FAF8F3] transition-colors hover:bg-[#0F2B23]"
                      >
                        Request Slot
                      </Link>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Why choose RSP? */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <Reveal className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C6A46C]">
            Why Choose RSP?
          </p>
          <h2 className="mt-2 font-serif text-3xl font-semibold text-[#163D32] sm:text-4xl">
            Operating Standards Built Around Trust
          </h2>
        </Reveal>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {WHY_CHOOSE_RSP.map((item, idx) => {
            const Icon = BENEFIT_ICONS[item.icon];
            return (
              <Reveal key={item.title} delay={idx * 0.04}>
                <div className="h-full rounded-2xl border border-[#E2DDD0] bg-white/70 p-6 transition-colors hover:border-[#C6A46C]">
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#163D32] text-[#C6A46C]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 font-serif text-lg font-semibold text-[#163D32]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#556058]">
                    {item.description}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* How it works */}
      <section className="bg-[#163D32] py-20 text-[#FAF8F3]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C6A46C]">
              How It Works
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold sm:text-4xl">
              From Selection to Serenity in Four Steps
            </h2>
          </Reveal>

          <div className="mt-12 grid gap-6 md:grid-cols-4">
            {HOW_IT_WORKS.map((item, idx) => (
              <Reveal key={item.step} delay={idx * 0.06}>
                <div className="relative flex h-full flex-col rounded-3xl border border-[#FAF8F3]/15 bg-[#0F2B23]/70 p-6">
                  <span className="font-serif text-3xl font-semibold text-[#C6A46C]">
                    {item.step}
                  </span>
                  <h3 className="mt-3 font-serif text-xl font-semibold text-[#FAF8F3]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#FAF8F3]/75">
                    {item.description}
                  </p>
                  {idx < HOW_IT_WORKS.length - 1 && (
                    <ArrowRight className="mt-4 hidden h-5 w-5 text-[#C6A46C] md:block" />
                  )}
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Meet our team */}
      <section id="team" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <Reveal className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C6A46C]">
              Meet Our Team
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-[#163D32] sm:text-4xl">
              The People Behind RSP Wellness ({TEAM_MEMBERS.length} Members)
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-[#556058]">
              Certified therapists, hygiene specialists, client coordinators, and builders working
              together across Delhi NCR.
            </p>
          </div>
          <Link
            href="/team/"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#163D32] hover:text-[#C6A46C]"
          >
            View full team directory
            <ArrowRight className="h-4 w-4" />
          </Link>
        </Reveal>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {TEAM_MEMBERS.slice(0, 6).map((member, idx) => (
            <Reveal key={member.id} delay={idx * 0.04}>
              <div className="flex h-full flex-col justify-between rounded-2xl border border-[#E2DDD0] bg-white/80 p-6">
                <div>
                  <div className="flex items-center gap-4">
                    <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-[#C6A46C]/60 bg-[#163D32] font-serif text-lg font-semibold text-[#E5D4B3]">
                      {member.initials}
                    </div>
                    <div>
                      <h3 className="font-serif text-lg font-semibold text-[#163D32]">
                        {member.name}
                      </h3>
                      <p className="text-xs font-medium text-[#C6A46C]">
                        {member.designation}
                      </p>
                    </div>
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-[#556058]">{member.bio}</p>
                </div>
                {member.linkedin && (
                  <div className="mt-4 border-t border-[#E2DDD0]/70 pt-3">
                    <a
                      href={member.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-[#163D32] hover:text-[#C6A46C]"
                    >
                      <Linkedin className="h-3.5 w-3.5" />
                      LinkedIn Profile
                    </a>
                  </div>
                )}
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Gallery preview (6 items) */}
      <section className="border-y border-[#E2DDD0] bg-[#F2EFE7]/55 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C6A46C]">
                Company Gallery
              </p>
              <h2 className="mt-2 font-serif text-3xl font-semibold text-[#163D32] sm:text-4xl">
                Our Spaces, Rooms & Craft
              </h2>
              <p className="mt-2 max-w-2xl text-sm text-[#556058]">
                A glimpse into our Connaught Place reception, private therapy rooms, apothecary,
                and team training sessions.
              </p>
            </div>
            <Link
              href="/gallery/"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#163D32] hover:text-[#C6A46C]"
            >
              Explore full gallery
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Reveal>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {GALLERY_ITEMS.slice(0, 6).map((item, idx) => (
              <Reveal key={item.id} delay={idx * 0.05}>
                <figure className="overflow-hidden rounded-2xl border border-[#E2DDD0] bg-[#FAF8F3]">
                  <div className="aspect-4/3 overflow-hidden">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                    />
                  </div>
                  <figcaption className="p-4">
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-[#C6A46C]">
                      {item.category}
                    </p>
                    <p className="mt-1 font-serif text-base font-semibold text-[#163D32]">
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
          <div className="overflow-hidden rounded-3xl border border-[#C6A46C]/40 bg-[#163D32] px-6 py-12 text-[#FAF8F3] sm:px-12 sm:py-16">
            <div className="max-w-3xl">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C6A46C]">
                Technology & Careers
              </p>
              <h2 className="mt-2 font-serif text-3xl font-semibold sm:text-4xl">
                Building the Technology Behind Better Wellness Experiences
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#FAF8F3]/85 sm:text-base">
                At RSP, we are exploring digital solutions for service discovery, appointment
                management, operational efficiency and business analytics—creating meaningful
                3-month internship opportunities for engineering and analytics students.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <Link
                  href="/technology/"
                  className="inline-flex items-center gap-2 rounded-full bg-[#C6A46C] px-6 py-3 text-sm font-semibold text-[#0F2B23] transition-colors hover:bg-[#E5D4B3]"
                >
                  Explore Technology
                  <ArrowRight className="h-4 w-4" />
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
      <section className="border-t border-[#E2DDD0] bg-[#F2EFE7]/45 py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Reveal className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C6A46C]">
                FAQs
              </p>
              <h2 className="mt-2 font-serif text-3xl font-semibold text-[#163D32]">
                Frequently Asked Questions
              </h2>
            </div>
            <Link
              href="/faq/"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#163D32] hover:text-[#C6A46C]"
            >
              All FAQs
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Reveal>

          <div className="mt-8 space-y-3">
            {FAQS.slice(0, 5).map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={faq.question}
                  className="overflow-hidden rounded-2xl border border-[#E2DDD0] bg-[#FAF8F3]"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="flex w-full items-center justify-between gap-4 px-6 py-4 text-left"
                  >
                    <span className="font-serif text-base font-semibold text-[#163D32]">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-[#163D32] transition-transform ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="border-t border-[#E2DDD0]/70 px-6 py-4 text-sm text-[#556058]">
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
          <Reveal className="lg:col-span-5 space-y-6">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C6A46C]">
                Contact RSP Wellness
              </p>
              <h2 className="mt-2 font-serif text-3xl font-semibold text-[#163D32] sm:text-4xl">
                Connect With Our Delhi NCR Desk
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#556058]">
                Reach us for home appointments, wellness centre visits, corporate proposals, or
                university placement enquiries.
              </p>
            </div>

            <div className="space-y-4 rounded-3xl border border-[#E2DDD0] bg-white/80 p-6 text-sm">
              <div className="flex items-start gap-3">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#C6A46C]" />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#556058]">
                    Phone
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
                    Wellness Centre & Service Areas
                  </p>
                  <p className="text-[#202823]">{COMPANY.address}</p>
                  <p className="mt-1 text-xs text-[#556058]">
                    Home visits across {COMPANY.serviceAreas.join(", ")}
                  </p>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-3">
              <a
                href={whatsappDirectUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#163D32] px-6 py-3 text-sm font-medium text-[#FAF8F3] hover:bg-[#0F2B23]"
              >
                <MessageCircle className="h-4 w-4 text-[#C6A46C]" />
                Message on WhatsApp
              </a>
              <Link
                href="/booking/"
                className="inline-flex items-center gap-2 rounded-full border border-[#163D32]/30 px-5 py-3 text-sm font-medium text-[#163D32] hover:bg-[#F2EFE7]"
              >
                Request Appointment
              </Link>
            </div>
          </Reveal>

          <Reveal delay={0.08} className="lg:col-span-7">
            <ContactFormCard />
          </Reveal>
        </div>
      </section>

      <ServiceDetailModal
        service={selectedService}
        onClose={() => setSelectedService(null)}
      />
    </>
  );
}
