"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { FAQS } from "@/data/site";

export function FaqClient() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const categories = Array.from(new Set(FAQS.map((f) => f.category)));
  const [activeCat, setActiveCat] = useState<string>("All");

  const visibleFaqs =
    activeCat === "All" ? FAQS : FAQS.filter((f) => f.category === activeCat);

  return (
    <>
      <div className="flex flex-wrap gap-2.5">
        {["All", ...categories].map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => {
              setActiveCat(cat);
              setOpenIndex(0);
            }}
            className={`rounded-full px-4 py-2 text-xs font-semibold transition-colors ${
              activeCat === cat
                ? "bg-[#163D32] text-[#FAF8F3]"
                : "border border-[#E2DDD0] bg-white text-[#202823] hover:border-[#163D32]"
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
              className="overflow-hidden rounded-2xl border border-[#E2DDD0] bg-white/85"
            >
              <button
                type="button"
                onClick={() => setOpenIndex(isOpen ? null : idx)}
                className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
              >
                <div>
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-[#C6A46C]">
                    {faq.category}
                  </span>
                  <h2 className="mt-0.5 font-serif text-lg font-semibold text-[#163D32]">
                    {faq.question}
                  </h2>
                </div>
                <ChevronDown
                  className={`h-5 w-5 shrink-0 text-[#163D32] transition-transform ${
                    isOpen ? "rotate-180" : ""
                  }`}
                />
              </button>
              {isOpen && (
                <div className="border-t border-[#E2DDD0]/70 px-6 py-4 text-sm leading-relaxed text-[#556058]">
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
