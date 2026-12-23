"use client";

import { MessageCircle } from "lucide-react";
import { COMPANY } from "@/data/site";

export function WhatsAppFloatingButton() {
  const message = encodeURIComponent(
    `Hello ${COMPANY.name}, I would like to enquire about booking a wellness session in ${COMPANY.headquarters}.`
  );
  const href = `https://wa.me/${COMPANY.whatsappNumber}?text=${message}`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp with RSP Wellness"
      className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 rounded-full border border-[#C6A46C]/50 bg-[#163D32] px-4 py-3 text-sm font-medium text-[#FAF8F3] shadow-lg transition-all hover:scale-105 hover:bg-[#0F2B23]"
    >
      <MessageCircle className="h-4 w-4 text-[#C6A46C]" />
      <span className="hidden sm:inline">WhatsApp Us</span>
    </a>
  );
}
