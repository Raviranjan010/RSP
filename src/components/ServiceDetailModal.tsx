"use client";

import Link from "next/link";
import { Check, Clock, MapPin, X } from "lucide-react";
import type { ServiceItem } from "@/data/site";

interface ServiceDetailModalProps {
  service: ServiceItem | null;
  onClose: () => void;
}

export function ServiceDetailModal({ service, onClose }: ServiceDetailModalProps) {
  if (!service) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F2B23]/70 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="service-modal-title"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-[#E2DDD0] bg-[#FAF8F3] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close service details"
          className="absolute right-4 top-4 z-10 inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#FAF8F3]/90 text-[#163D32] shadow-sm transition-colors hover:bg-[#163D32] hover:text-[#FAF8F3]"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="aspect-16/9 w-full overflow-hidden bg-[#F2EFE7]">
          <img
            src={service.image}
            alt={service.name}
            className="h-full w-full object-cover"
          />
        </div>

        <div className="p-6 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-[#C6A46C]">
                RSP Wellness Therapy
              </p>
              <h3
                id="service-modal-title"
                className="mt-1 font-serif text-2xl font-semibold text-[#163D32] sm:text-3xl"
              >
                {service.name}
              </h3>
            </div>
            <div className="text-right">
              <p className="font-serif text-2xl font-semibold text-[#163D32]">{service.price}</p>
              <p className="inline-flex items-center gap-1 text-xs text-[#556058]">
                <Clock className="h-3.5 w-3.5 text-[#C6A46C]" />
                {service.duration}
              </p>
            </div>
          </div>

          <p className="mt-4 text-sm leading-relaxed text-[#202823]/85">
            {service.fullDescription}
          </p>

          <div className="mt-6 grid gap-5 sm:grid-cols-2">
            <div className="rounded-2xl border border-[#E2DDD0] bg-[#F2EFE7]/60 p-4">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-[#163D32]">
                Key Benefits
              </h4>
              <ul className="mt-3 space-y-2 text-sm text-[#202823]/85">
                {service.benefits.map((benefit) => (
                  <li key={benefit} className="flex items-start gap-2">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#163D32]" />
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-[#E2DDD0] bg-[#F2EFE7]/60 p-4">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-[#163D32]">
                Availability & Ideal For
              </h4>
              <div className="mt-3 flex flex-wrap gap-2">
                {service.deliveryModes.map((mode) => (
                  <span
                    key={mode}
                    className="inline-flex items-center gap-1 rounded-full border border-[#C6A46C]/50 bg-[#FAF8F3] px-3 py-1 text-xs font-medium text-[#163D32]"
                  >
                    <MapPin className="h-3 w-3 text-[#C6A46C]" />
                    {mode}
                  </span>
                ))}
              </div>
              <p className="mt-3 text-xs leading-relaxed text-[#556058]">
                <strong className="text-[#202823]">Best suited for:</strong> {service.idealFor}
              </p>
            </div>
          </div>

          <div className="mt-7 flex flex-wrap items-center justify-end gap-3 border-t border-[#E2DDD0] pt-5">
            <button
              type="button"
              onClick={onClose}
              className="rounded-full border border-[#E2DDD0] px-5 py-2.5 text-sm font-medium text-[#202823] hover:bg-[#F2EFE7]"
            >
              Close
            </button>
            <Link
              href={`/booking/?service=${service.slug}`}
              className="rounded-full bg-[#163D32] px-6 py-2.5 text-sm font-medium text-[#FAF8F3] transition-colors hover:bg-[#0F2B23]"
            >
              Book Now
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
