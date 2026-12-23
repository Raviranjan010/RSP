import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Check, Clock, Mail, MapPin } from "lucide-react";
import { COMPANY, SITE_CONFIG } from "@/data/company";
import { getServiceBySlug, SERVICES } from "@/data/services";
import { Breadcrumbs } from "@/components/Breadcrumbs";

export const dynamicParams = false;

export function generateStaticParams() {
  return SERVICES.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) return {};

  return {
    title: service.name,
    description: service.fullDescription,
    alternates: {
      canonical: `${SITE_CONFIG.siteUrl}/services/${service.slug}/`,
    },
    openGraph: {
      title: `${service.name} | ${COMPANY.name}`,
      description: service.shortDescription,
      url: `${SITE_CONFIG.siteUrl}/services/${service.slug}/`,
      images: [{ url: service.image, width: 960, height: 720, alt: service.imageAlt }],
    },
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) notFound();

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.name,
    description: service.fullDescription,
    provider: {
      "@type": "Organization",
      name: COMPANY.name,
      url: SITE_CONFIG.siteUrl,
    },
    areaServed: COMPANY.headquarters,
  };

  return (
    <div className="pb-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />

      <section className="border-b border-[#D9DFDA] bg-[#103B32] py-14 text-[#FAF8F3] sm:py-18">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[
              { label: "Services", href: "/services/" },
              { label: service.name },
            ]}
          />
          <h1 className="mt-2 font-serif text-3xl font-semibold sm:text-5xl">
            {service.name}
          </h1>
          <div className="mt-4 flex flex-wrap items-center gap-4 text-sm text-[#E7D7BA]">
            <span className="inline-flex items-center gap-1.5">
              <Clock className="h-4 w-4" aria-hidden="true" />
              {service.duration}
            </span>
            <span className="rounded-full bg-[#B89458] px-3.5 py-1 text-xs font-semibold text-[#0A2922]">
              {service.price}
            </span>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-3xl border border-[#D9DFDA] bg-white">
              <img
                src={service.image}
                alt={service.imageAlt}
                width={960}
                height={720}
                className="aspect-4/3 w-full object-cover"
              />
              <p className="px-5 py-3 text-xs text-[#4C5A54]">
                Illustrative service aesthetic.
              </p>
            </div>
          </div>

          <div className="space-y-6 lg:col-span-6">
            <div>
              <h2 className="font-serif text-2xl font-semibold text-[#103B32]">
                Service Overview
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#1D2925]/85 sm:text-base">
                {service.fullDescription}
              </p>
            </div>

            <div className="rounded-2xl border border-[#D9DFDA] bg-white p-5">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-[#103B32]">
                Key Highlights
              </h3>
              <ul className="mt-3 space-y-2 text-sm text-[#4C5A54]">
                {service.benefits.map((benefit) => (
                  <li key={benefit} className="flex items-start gap-2">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#103B32]" aria-hidden="true" />
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-[#D9DFDA] bg-[#DCE7DF]/35 p-5 text-sm">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#103B32]">
                Availability
              </p>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {service.deliveryModes.map((mode) => (
                  <span
                    key={mode}
                    className="inline-flex items-center gap-1 rounded-full border border-[#B89458]/50 bg-white px-3 py-1 text-xs font-medium text-[#103B32]"
                  >
                    <MapPin className="h-3 w-3 text-[#B89458]" aria-hidden="true" />
                    {mode}
                  </span>
                ))}
              </div>
              <p className="mt-3 text-xs text-[#4C5A54]">
                <strong className="text-[#1D2925]">Best suited for:</strong> {service.idealFor}
              </p>
            </div>

            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                href={`/booking/?service=${service.slug}`}
                className="rounded-full bg-[#103B32] px-6 py-3 text-sm font-medium text-[#FAF8F3] hover:bg-[#0A2922]"
              >
                Request Appointment
              </Link>
              <a
                href={`mailto:${COMPANY.email}?subject=${encodeURIComponent(
                  `Enquiry — ${service.name}`
                )}`}
                className="inline-flex items-center gap-2 rounded-full border border-[#103B32] px-5 py-3 text-sm font-medium text-[#103B32] hover:bg-[#DCE7DF]/40"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                Email Desk
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 border-t border-[#D9DFDA] pt-6">
          <Link
            href="/services/"
            className="inline-flex items-center gap-2 text-sm font-medium text-[#103B32] hover:text-[#735624]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back to all services
          </Link>
        </div>
      </section>
    </div>
  );
}
