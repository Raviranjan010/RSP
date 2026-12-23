"use client";

import { useState } from "react";
import { X } from "lucide-react";
import { GALLERY_ITEMS, type GalleryItem } from "@/data/site";

const CATEGORIES = [
  "All",
  "Premises & Reception",
  "Service Rooms",
  "Equipment & Apothecary",
  "Team & Training",
] as const;

export function GalleryClient() {
  const [category, setCategory] = useState<(typeof CATEGORIES)[number]>("All");
  const [active, setActive] = useState<GalleryItem | null>(null);

  const items =
    category === "All"
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === category);

  return (
    <>
      <div className="flex flex-wrap gap-2.5">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setCategory(cat)}
            className={`rounded-full px-4 py-2 text-xs font-semibold transition-colors ${
              category === cat
                ? "bg-[#163D32] text-[#FAF8F3]"
                : "border border-[#E2DDD0] bg-white text-[#202823] hover:border-[#163D32]"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setActive(item)}
            className="group overflow-hidden rounded-3xl border border-[#E2DDD0] bg-white/85 text-left shadow-xs transition-all hover:-translate-y-1 hover:shadow-md"
          >
            <div className="aspect-4/3 overflow-hidden bg-[#F2EFE7]">
              <img
                src={item.image}
                alt={item.title}
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>
            <div className="p-5">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-[#C6A46C]">
                {item.category}
              </p>
              <h2 className="mt-1 font-serif text-xl font-semibold text-[#163D32]">
                {item.title}
              </h2>
              <p className="mt-1.5 text-xs leading-relaxed text-[#556058]">{item.caption}</p>
            </div>
          </button>
        ))}
      </div>

      {active && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F2B23]/80 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          onClick={() => setActive(null)}
        >
          <div
            className="relative w-full max-w-3xl overflow-hidden rounded-3xl border border-[#E2DDD0] bg-[#FAF8F3] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActive(null)}
              aria-label="Close image preview"
              className="absolute right-4 top-4 z-10 inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#FAF8F3]/90 text-[#163D32]"
            >
              <X className="h-4 w-4" />
            </button>
            <img
              src={active.image}
              alt={active.title}
              className="max-h-[70vh] w-full object-cover"
            />
            <div className="p-6">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#C6A46C]">
                {active.category}
              </p>
              <h3 className="mt-1 font-serif text-2xl font-semibold text-[#163D32]">
                {active.title}
              </h3>
              <p className="mt-2 text-sm text-[#556058]">{active.caption}</p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
