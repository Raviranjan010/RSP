"use client";

import Link from "next/link";
import { useState } from "react";
import { Check, Clock, MapPin } from "lucide-react";
import { SERVICES, type ServiceItem } from "@/data/site";
import { ServiceDetailModal } from "./ServiceDetailModal";

const FILTERS = ["All", "Home Service", "Wellness Centre", "Corporate On-Site"] as const;

export function ServicesClient() {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>("All");
  const [selected, setSelected] = useState<ServiceItem | null>(null);

  const visibleServices =
    filter === "All"
      ? SERVICES
      : SERVICES.filter((s) => s.deliveryModes.includes(filter));

  return (
    <>
      <div className="flex flex-wrap items-center gap-2.5">
        {FILTERS.map((mode) => (
          <button
            key={mode}
            type="button"
            onClick={() => setFilter(mode)}
            className={`rounded-full px-4 py-2 text-xs font-semibold transition-colors ${
              filter === mode
                ? "bg-[#163D32] text-[#FAF8F3]"
                : "border border-[#E2DDD0] bg-white text-[#202823] hover:border-[#163D32]"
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
            className="flex flex-col overflow-hidden rounded-3xl border border-[#E2DDD0] bg-white/85 shadow-xs"
          >
            <div className="aspect-4/3 overflow-hidden bg-[#F2EFE7]">
              <img
                src={service.image}
                alt={service.name}
                className="h-full w-full object-cover"
              />
            </div>

            <div className="flex flex-1 flex-col p-6">
              <div className="flex items-start justify-between gap-3">
                <h2 className="font-serif text-2xl font-semibold text-[#163D32]">
                  {service.name}
                </h2>
                <span className="shrink-0 rounded-full bg-[#163D32]/10 px-3 py-1 text-xs font-semibold text-[#163D32]">
                  {service.price}
                </span>
              </div>

              <div className="mt-2 flex flex-wrap items-center gap-3 text-xs text-[#556058]">
                <span className="inline-flex items-center gap-1 font-medium text-[#C6A46C]">
                  <Clock className="h-3.5 w-3.5" />
                  {service.duration}
                </span>
                <span className="inline-flex items-center gap-1">
                  <MapPin className="h-3.5 w-3.5 text-[#163D32]" />
                  {service.deliveryModes.join(" • ")}
                </span>
              </div>

              <p className="mt-3 text-sm leading-relaxed text-[#202823]/80">
                {service.shortDescription}
              </p>

              <ul className="mt-4 flex-1 space-y-1.5 text-xs text-[#556058]">
                {service.benefits.map((b) => (
                  <li key={b} className="flex items-start gap-2">
                    <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#163D32]" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 flex gap-3 border-t border-[#E2DDD0] pt-4">
                <button
                  type="button"
                  onClick={() => setSelected(service)}
                  className="flex-1 rounded-full border border-[#163D32]/30 px-4 py-2.5 text-xs font-semibold text-[#163D32] hover:bg-[#163D32]/5"
                >
                  View Details
                </button>
                <Link
                  href={`/booking/?service=${service.slug}`}
                  className="flex-1 rounded-full bg-[#163D32] px-4 py-2.5 text-center text-xs font-semibold text-[#FAF8F3] hover:bg-[#0F2B23]"
                >
                  Book Now
                </Link>
              </div>
            </div>
          </article>
        ))}
      </div>

      <ServiceDetailModal service={selected} onClose={() => setSelected(null)} />
    </>
  );
}
