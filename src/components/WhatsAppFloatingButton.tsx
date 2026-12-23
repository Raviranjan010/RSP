"use client";

import { MessageCircle } from "lucide-react";
import { COMPANY } from "@/data/company";

export function WhatsAppFloatingButton() {
  if (!COMPANY.whatsappNumber) return null;

  const message = encodeURIComponent(
    `Hello ${COMPANY.name}, I would like to request information regarding wellness services in ${COMPANY.headquarters}.`
  );
  const href = `https://wa.me/${COMPANY.whatsappNumber}?text=${message}`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp with RSP Wellness"
      className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 rounded-full border border-[#B89458]/60 bg-[#103B32] px-4 py-3 text-sm font-medium text-[#FAF8F3] shadow-lg transition-transform hover:scale-105 hover:bg-[#0A2922]"
    >
      <MessageCircle className="h-4 w-4 text-[#B89458]" aria-hidden="true" />
      <span className="hidden sm:inline">WhatsApp Us</span>
    </a>
  );
}
