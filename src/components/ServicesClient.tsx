"use client";

import Link from "next/link";
import { useState } from "react";
import { Check, Clock, MapPin } from "lucide-react";
import { COMPANY } from "@/data/company";
import { SERVICES } from "@/data/services";

const FILTERS = ["All", "Home Service", "Wellness Centre", "Corporate On-Site"] as const;

export function ServicesClient() {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>("All");

  const visibleServices =
    filter === "All"
      ? SERVICES
      : SERVICES.filter((s) => s.deliveryModes.includes(filter));

  return (
    <>
      <div className="flex flex-wrap items-center gap-2.5" role="group" aria-label="Filter services by delivery mode">
        {FILTERS.map((mode) => (
          <button
            key={mode}
            type="button"
            aria-pressed={filter === mode}
            onClick={() => setFilter(mode)}
            className={`rounded-full px-4 py-2 text-xs font-semibold transition-colors ${
              filter === mode
                ? "bg-[#103B32] text-[#FAF8F3]"
                : "border border-[#D9DFDA] bg-white text-[#1D2925] hover:border-[#103B32]"
            }`}
          >
            {mode}
          </button>
        ))}
      </div>

      <div className="mt-8 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
        {visibleServices.map((service) => (
          <article
            key={service.slug}
            id={service.slug}
            className="flex flex-col overflow-hidden rounded-3xl border border-[#D9DFDA] bg-white shadow-xs"
          >
            <div className="aspect-4/3 overflow-hidden bg-[#DCE7DF]/30">
              <img
                src={service.image}
                alt={service.imageAlt}
                width={960}
                height={720}
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </div>

            <div className="flex flex-1 flex-col p-6">
              <div className="flex items-start justify-between gap-3">
                <h2 className="font-serif text-2xl font-semibold text-[#103B32]">
                  {service.name}
                </h2>
                <span className="shrink-0 rounded-full bg-[#DCE7DF] px-3 py-1 text-xs font-semibold text-[#103B32]">
                  {service.price}
                </span>
              </div>

              <div className="mt-2 flex flex-wrap items-center gap-3 text-xs text-[#4C5A54]">
                <span className="inline-flex items-center gap-1 font-medium text-[#735624]">
                  <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                  {service.duration}
                </span>
                <span className="inline-flex items-center gap-1">
                  <MapPin className="h-3.5 w-3.5 text-[#103B32]" aria-hidden="true" />
                  {service.deliveryModes.join(" • ")}
                </span>
              </div>

              <p className="mt-3 text-sm leading-relaxed text-[#1D2925]/85">
                {service.shortDescription}
              </p>

              <ul className="mt-4 flex-1 space-y-1.5 text-xs text-[#4C5A54]">
                {service.benefits.map((b) => (
                  <li key={b} className="flex items-start gap-2">
                    <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#103B32]" aria-hidden="true" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 flex gap-3 border-t border-[#D9DFDA] pt-4">
                <Link
                  href={`/services/${service.slug}/`}
                  className="flex-1 rounded-full border border-[#103B32]/35 px-4 py-2.5 text-center text-xs font-semibold text-[#103B32] hover:bg-[#DCE7DF]/40"
                >
                  View Details
                </Link>
                <a
                  href={`mailto:${COMPANY.email}?subject=${encodeURIComponent(
                    `Service Enquiry — ${service.name}`
                  )}`}
                  className="flex-1 rounded-full bg-[#103B32] px-4 py-2.5 text-center text-xs font-semibold text-[#FAF8F3] hover:bg-[#0A2922]"
                >
                  Enquire
                </a>
              </div>
            </div>
          </article>
        ))}
      </div>
    </>
  );
}
