"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { FAQS } from "@/data/faq";

export function FaqClient() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const categories = Array.from(new Set(FAQS.map((f) => f.category)));
  const [activeCat, setActiveCat] = useState<string>("All");

  const visibleFaqs =
    activeCat === "All" ? FAQS : FAQS.filter((f) => f.category === activeCat);

  return (
    <>
      <div className="flex flex-wrap gap-2.5" role="group" aria-label="Filter FAQs by category">
        {["All", ...categories].map((cat) => (
          <button
            key={cat}
            type="button"
            aria-pressed={activeCat === cat}
            onClick={() => {
              setActiveCat(cat);
              setOpenIndex(0);
            }}
            className={`rounded-full px-4 py-2 text-xs font-semibold transition-colors ${
              activeCat === cat
                ? "bg-[#103B32] text-[#FAF8F3]"
                : "border border-[#D9DFDA] bg-white text-[#1D2925] hover:border-[#103B32]"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="mt-8 space-y-3">
        {visibleFaqs.map((faq, idx) => {
          const isOpen = openIndex === idx;
          return (
            <div
              key={faq.question}
              className="overflow-hidden rounded-2xl border border-[#D9DFDA] bg-white"
            >
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setOpenIndex(isOpen ? null : idx)}
                className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
              >
                <div>
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-[#735624]">
                    {faq.category}
                  </span>
                  <h2 className="mt-0.5 font-serif text-lg font-semibold text-[#103B32]">
                    {faq.question}
                  </h2>
                </div>
                <ChevronDown
                  aria-hidden="true"
                  className={`h-5 w-5 shrink-0 text-[#103B32] transition-transform ${
                    isOpen ? "rotate-180" : ""
                  }`}
                />
              </button>
              {isOpen && (
                <div className="border-t border-[#D9DFDA] px-6 py-4 text-sm leading-relaxed text-[#4C5A54]">
                  {faq.answer}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </>
  );
}
