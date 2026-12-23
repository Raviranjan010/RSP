"use client";

import Link from "next/link";
import { useState } from "react";
import {
  ArrowRight,
  BadgeIndianRupee,
  CalendarCheck,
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

  const whatsappDirectUrl = `https://wa.me/${COMPANY.whatsappNumber}?text=${encodeURIComponent(
    `Hello ${COMPANY.name}, I would like to book a session in ${COMPANY.headquarters}.`
  )}`;

  return (
    <>
      {/* 2. Hero Section */}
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
              {COMPANY.headquarters} • Home Services & Wellness Centre
            </span>
            <h1 className="mt-6 font-serif text-4xl font-semibold leading-tight tracking-tight text-[#FAF8F3] sm:text-5xl lg:text-6xl">
              Discover a Better Way to Relax.
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-[#FAF8F3]/85 sm:text-lg">
              Experience professional wellness services designed around your comfort,
              convenience and everyday well-being.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/booking/"
                className="inline-flex items-center gap-2 rounded-full bg-[#C6A46C] px-7 py-3.5 text-sm font-semibold text-[#0F2B23] shadow-md transition-all hover:bg-[#E5D4B3]"
              >
                Book an Appointment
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

      {/* 3. About RSP */}
      <section id="about" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <Reveal>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C6A46C]">
              About RSP Wellness
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-[#163D32] sm:text-4xl">
              Thoughtful, Hygienic Care Built for Everyday Life in {COMPANY.headquarters}
            </h2>
            <div className="mt-5 space-y-4 text-sm leading-relaxed text-[#202823]/85 sm:text-base">
              <p>
                Founded in {COMPANY.founded}, <strong>{COMPANY.name}</strong> is a dedicated
                massage and wellness provider serving individuals, working professionals, and
                corporate teams across {COMPANY.headquarters}.
              </p>
              <p>
                We started RSP Wellness with a clear objective: make restorative therapy
                dependable, calm, and transparent—whether you prefer the quiet atmosphere of our
                Connaught Place centre or the convenience of an unhurried home visit across South
                Delhi, Central Delhi, Gurugram, and Noida.
              </p>
              <p>
                Behind every session is a close-knit team of{" "}
                <strong>{COMPANY.teamSizeLabel}</strong> spanning certified wellness therapists,
                hygiene leads, operations coordinators, and digital product builders.
              </p>
            </div>

            <div className="mt-7 grid grid-cols-2 gap-4 sm:grid-cols-3">
              <div className="rounded-2xl border border-[#E2DDD0] bg-[#F2EFE7]/70 p-4">
                <p className="text-xs text-[#556058]">Founded</p>
                <p className="mt-1 font-serif text-xl font-semibold text-[#163D32]">
                  {COMPANY.founded}
                </p>
              </div>
              <div className="rounded-2xl border border-[#E2DDD0] bg-[#F2EFE7]/70 p-4">
                <p className="text-xs text-[#556058]">Team Size</p>
                <p className="mt-1 font-serif text-xl font-semibold text-[#163D32]">
                  {COMPANY.teamSizeLabel}
                </p>
              </div>
              <div className="col-span-2 rounded-2xl border border-[#E2DDD0] bg-[#F2EFE7]/70 p-4 sm:col-span-1">
                <p className="text-xs text-[#556058]">Service Model</p>
                <p className="mt-1 font-serif text-base font-semibold text-[#163D32]">
                  Home & Centre
                </p>
              </div>
            </div>

            <div className="mt-7">
              <Link
                href="/about/"
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#163D32] hover:text-[#C6A46C]"
              >
                Read our full story & values
                <ArrowRight className="h-4 w-4" />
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
                  RSP Wellness Team — {COMPANY.headquarters}
                </span>
                <span>{COMPANY.tagline}</span>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 4. Our Services */}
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
                Every service is delivered exclusively by trained RSP Wellness specialists at your
                residence or at our Delhi NCR wellness centre.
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
                      {service.duration}
                    </p>
                    <p className="mt-3 flex-1 text-sm leading-relaxed text-[#556058]">
                      {service.shortDescription}
                    </p>
                    <div className="mt-6 flex items-center gap-3 pt-4 border-t border-[#E2DDD0]/80">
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
                        Book Now
                      </Link>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Why choose RSP? */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <Reveal className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C6A46C]">
            Why Choose RSP?
          </p>
          <h2 className="mt-2 font-serif text-3xl font-semibold text-[#163D32] sm:text-4xl">
            Standards Built Around Trust & Comfort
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

      {/* 6. How it works */}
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

      {/* 7. Meet our team */}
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
                  <div className="mt-4 pt-3 border-t border-[#E2DDD0]/70">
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

      {/* 8. Company gallery */}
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

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {GALLERY_ITEMS.slice(0, 4).map((item, idx) => (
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

      {/* 9. Careers section */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <Reveal>
          <div className="overflow-hidden rounded-3xl border border-[#C6A46C]/40 bg-[#163D32] px-6 py-12 text-[#FAF8F3] sm:px-12 sm:py-16">
            <div className="max-w-3xl">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C6A46C]">
                Careers & Campus Hiring
              </p>
              <h2 className="mt-2 font-serif text-3xl font-semibold sm:text-4xl">
                Grow Your Career With RSP
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#FAF8F3]/85 sm:text-base">
                Join our growing team and work on meaningful projects across technology, business
                operations, analytics and customer experience.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <Link
                  href="/careers/#openings"
                  className="inline-flex items-center gap-2 rounded-full bg-[#C6A46C] px-6 py-3 text-sm font-semibold text-[#0F2B23] transition-colors hover:bg-[#E5D4B3]"
                >
                  Explore Opportunities
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/careers/#internships"
                  className="inline-flex items-center gap-2 rounded-full border border-[#FAF8F3]/40 px-6 py-3 text-sm font-medium text-[#FAF8F3] transition-colors hover:bg-[#FAF8F3]/10"
                >
                  Internship Programme
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* 10. Customer reviews (Transparent early-stage commitment — no fake reviews) */}
      <section className="border-t border-[#E2DDD0] bg-[#F2EFE7]/45 py-16">
        <div className="mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8">
          <Reveal>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C6A46C]">
              Client Feedback
            </p>
            <h2 className="mt-2 font-serif text-2xl font-semibold text-[#163D32] sm:text-3xl">
              Verified Reviews Published After Real Sessions
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-[#556058]">
              We do not publish synthetic testimonials or fabricated ratings. As our {COMPANY.founded}{" "}
              Delhi NCR clients complete their sessions, verified feedback will appear right here.
              Recently experienced RSP Wellness? Share your thoughts with our care team.
            </p>
            <div className="mt-6">
              <a
                href={`mailto:${COMPANY.email}?subject=${encodeURIComponent(
                  "RSP Wellness — Client Session Feedback"
                )}`}
                className="inline-flex items-center gap-2 rounded-full border border-[#163D32]/30 bg-[#FAF8F3] px-5 py-2.5 text-xs font-semibold text-[#163D32] hover:border-[#163D32]"
              >
                <Mail className="h-3.5 w-3.5 text-[#C6A46C]" />
                Share Genuine Feedback
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 11. Contact section */}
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
              <a
                href="https://maps.google.com/?q=Connaught+Place+New+Delhi"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[#163D32]/30 px-5 py-3 text-sm font-medium text-[#163D32] hover:bg-[#F2EFE7]"
              >
                <MapPin className="h-4 w-4 text-[#C6A46C]" />
                View Delhi NCR Map
              </a>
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
