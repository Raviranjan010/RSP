"use client";

import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { GALLERY_ITEMS } from "@/data/gallery";

export function GalleryClient() {
  const categories = ["All", ...Array.from(new Set(GALLERY_ITEMS.map((i) => i.category)))];
  const [category, setCategory] = useState<string>("All");
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const items =
    category === "All"
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === category);

  useEffect(() => {
    if (activeIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveIndex(null);
      if (e.key === "ArrowRight") {
        setActiveIndex((prev) => (prev === null ? null : (prev + 1) % items.length));
      }
      if (e.key === "ArrowLeft") {
        setActiveIndex((prev) =>
          prev === null ? null : (prev - 1 + items.length) % items.length
        );
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [activeIndex, items.length]);

  const active = activeIndex !== null ? items[activeIndex] ?? null : null;

  return (
    <>
      <div className="mb-6 rounded-2xl border border-[#D9DFDA] bg-[#DCE7DF]/40 p-4 text-xs text-[#4C5A54]">
        <strong className="text-[#103B32]">Transparency Note:</strong> The visuals below showcase
        illustrative wellness service aesthetics and preparation styles. Genuine photographs of our
        physical premises, staff, and team activities will be added once captured with consent.
      </div>

      <div className="flex flex-wrap gap-2.5" role="group" aria-label="Filter gallery categories">
        {categories.map((cat) => (
          <button
            key={cat}
            type="button"
            aria-pressed={category === cat}
            onClick={() => {
              setCategory(cat);
              setActiveIndex(null);
            }}
            className={`rounded-full px-4 py-2 text-xs font-semibold transition-colors ${
              category === cat
                ? "bg-[#103B32] text-[#FAF8F3]"
                : "border border-[#D9DFDA] bg-white text-[#1D2925] hover:border-[#103B32]"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item, idx) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setActiveIndex(idx)}
            className="group overflow-hidden rounded-3xl border border-[#D9DFDA] bg-white text-left shadow-xs transition-all hover:-translate-y-1 hover:shadow-md"
          >
            <div className="aspect-4/3 overflow-hidden bg-[#DCE7DF]/30">
              <img
                src={item.image}
                alt={item.title}
                width={960}
                height={720}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>
            <div className="p-5">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-[#B89458]">
                {item.category}
              </p>
              <h2 className="mt-1 font-serif text-xl font-semibold text-[#103B32]">
                {item.title}
              </h2>
              <p className="mt-1.5 text-xs leading-relaxed text-[#4C5A54]">{item.caption}</p>
            </div>
          </button>
        ))}
      </div>

      {active && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0A2922]/85 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-labelledby="lightbox-title"
          onClick={() => setActiveIndex(null)}
        >
          <div
            className="relative w-full max-w-3xl overflow-hidden rounded-3xl border border-[#D9DFDA] bg-[#FAF8F3] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActiveIndex(null)}
              aria-label="Close image preview"
              className="absolute right-4 top-4 z-10 inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#FAF8F3]/95 text-[#103B32] shadow-sm"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>

            <div className="relative">
              <img
                src={active.image}
                alt={active.title}
                width={960}
                height={720}
                className="max-h-[68vh] w-full object-cover"
              />
              {items.length > 1 && (
                <>
                  <button
                    type="button"
                    aria-label="Previous image"
                    onClick={() =>
                      setActiveIndex((prev) =>
                        prev === null ? 0 : (prev - 1 + items.length) % items.length
                      )
                    }
                    className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-[#FAF8F3]/90 p-2 text-[#103B32] shadow-sm"
                  >
                    <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    aria-label="Next image"
                    onClick={() =>
                      setActiveIndex((prev) =>
                        prev === null ? 0 : (prev + 1) % items.length
                      )
                    }
                    className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-[#FAF8F3]/90 p-2 text-[#103B32] shadow-sm"
                  >
                    <ChevronRight className="h-5 w-5" aria-hidden="true" />
                  </button>
                </>
              )}
            </div>

            <div className="p-6">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#B89458]">
                {active.category}
              </p>
              <h3 id="lightbox-title" className="mt-1 font-serif text-2xl font-semibold text-[#103B32]">
                {active.title}
              </h3>
              <p className="mt-2 text-sm text-[#4C5A54]">{active.caption}</p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
