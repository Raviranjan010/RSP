"use client";

import { useSearchParams } from "next/navigation";
import { useState, type FormEvent } from "react";
import {
  Building2,
  Calendar,
  Home,
  Mail,
  MapPin,
  MessageCircle,
  ShieldCheck,
} from "lucide-react";
import { COMPANY } from "@/data/company";
import { SERVICES } from "@/data/services";

const TIME_SLOTS = [
  "Morning (9:00 AM – 12:00 PM)",
  "Afternoon (12:00 PM – 4:00 PM)",
  "Evening (4:00 PM – 8:00 PM)",
];

export function BookingClient() {
  const searchParams = useSearchParams();
  const initialSlug = searchParams.get("service") ?? SERVICES[0].slug;
  const matchedInitial =
    SERVICES.find((s) => s.slug === initialSlug)?.slug ?? SERVICES[0].slug;

  const [serviceSlug, setServiceSlug] = useState(matchedInitial);
  const [deliveryMode, setDeliveryMode] = useState<
    "Home Service" | "Wellness Centre" | "Corporate On-Site"
  >(matchedInitial === "corporate-wellness" ? "Corporate On-Site" : "Home Service");
  const [date, setDate] = useState("");
  const [timeSlot, setTimeSlot] = useState(TIME_SLOTS[0]);
  const [locality, setLocality] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [notes, setNotes] = useState("");
  const [draftReady, setDraftReady] = useState(false);

  const selectedService =
    SERVICES.find((s) => s.slug === serviceSlug) ?? SERVICES[0];

  const handleServiceChange = (slug: string) => {
    setServiceSlug(slug);
    if (slug === "corporate-wellness") {
      setDeliveryMode("Corporate On-Site");
    } else if (deliveryMode === "Corporate On-Site") {
      setDeliveryMode("Home Service");
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setDraftReady(true);
  };

  const summaryMessage = `Appointment Request — ${COMPANY.name}\n\nService: ${selectedService.name} (${selectedService.duration} • ${selectedService.price})\nPreferred Mode: ${deliveryMode}\nPreferred Date: ${date}\nPreferred Window: ${timeSlot}\nArea / City: ${
    locality || COMPANY.headquarters
  }\nClient Name: ${name}\nReply Email: ${email}${
    notes ? `\nNotes: ${notes}` : ""
  }`;

  const whatsappUrl = COMPANY.whatsappNumber
    ? `https://wa.me/${COMPANY.whatsappNumber}?text=${encodeURIComponent(summaryMessage)}`
    : null;
  const mailtoUrl = `mailto:${COMPANY.email}?subject=${encodeURIComponent(
    `Appointment Request — ${selectedService.name} (${name})`
  )}&body=${encodeURIComponent(summaryMessage)}`;

  if (draftReady) {
    return (
      <div className="mx-auto max-w-3xl rounded-3xl border border-[#B89458]/60 bg-white p-8 shadow-sm">
        <p className="text-xs font-semibold uppercase tracking-widest text-[#B89458]">
          Request Ready to Send
        </p>
        <h2 className="mt-1 font-serif text-3xl font-semibold text-[#103B32]">
          Send Your Appointment Request
        </h2>
        <p className="mt-2 text-sm text-[#4C5A54]">
          Appointments are not automatically confirmed on this static site. Please send the
          prepared request below to our desk so a coordinator can confirm therapist and slot
          availability.
        </p>

        <div className="mt-6 grid gap-3 rounded-2xl border border-[#D9DFDA] bg-[#FAF8F3] p-5 text-sm sm:grid-cols-2">
          <div>
            <p className="text-xs text-[#4C5A54]">Service</p>
            <p className="font-semibold text-[#103B32]">
              {selectedService.name} ({selectedService.duration})
            </p>
          </div>
          <div>
            <p className="text-xs text-[#4C5A54]">Pricing</p>
            <p className="font-semibold text-[#103B32]">{selectedService.price}</p>
          </div>
          <div>
            <p className="text-xs text-[#4C5A54]">Service Mode</p>
            <p className="font-semibold text-[#103B32]">{deliveryMode}</p>
          </div>
          <div>
            <p className="text-xs text-[#4C5A54]">Preferred Schedule</p>
            <p className="font-semibold text-[#103B32]">
              {date} • {timeSlot}
            </p>
          </div>
        </div>

        <div className="mt-7 flex flex-wrap gap-3">
          <a
            href={mailtoUrl}
            className="inline-flex items-center gap-2 rounded-full bg-[#103B32] px-6 py-3 text-sm font-medium text-[#FAF8F3] hover:bg-[#0A2922]"
          >
            <Mail className="h-4 w-4 text-[#B89458]" aria-hidden="true" />
            Send Request via Email ({COMPANY.email})
          </a>
          {whatsappUrl && (
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-[#103B32] px-6 py-3 text-sm font-medium text-[#103B32] hover:bg-[#DCE7DF]/50"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              Send via WhatsApp
            </a>
          )}
          <button
            type="button"
            onClick={() => setDraftReady(false)}
            className="rounded-full px-5 py-3 text-sm font-medium text-[#4C5A54] hover:text-[#103B32]"
          >
            Edit Request
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="grid gap-8 lg:grid-cols-12">
      <form
        onSubmit={handleSubmit}
        className="space-y-6 rounded-3xl border border-[#D9DFDA] bg-white p-6 shadow-xs sm:p-8 lg:col-span-8"
      >
        <div>
          <h2 className="font-serif text-2xl font-semibold text-[#103B32]">
            1. Select Service & Delivery Mode
          </h2>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {SERVICES.map((service) => {
              const active = service.slug === serviceSlug;
              return (
                <button
                  key={service.slug}
                  type="button"
                  onClick={() => handleServiceChange(service.slug)}
                  aria-pressed={active}
                  className={`rounded-2xl border p-4 text-left transition-all ${
                    active
                      ? "border-[#103B32] bg-[#DCE7DF]/45 ring-1 ring-[#103B32]"
                      : "border-[#D9DFDA] bg-[#FAF8F3] hover:border-[#B89458]"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-serif text-base font-semibold text-[#103B32]">
                      {service.name}
                    </span>
                    <span className="text-xs font-semibold text-[#103B32]">{service.price}</span>
                  </div>
                  <p className="mt-1 text-xs text-[#4C5A54]">{service.duration}</p>
                </button>
              );
            })}
          </div>

          <div className="mt-5 grid gap-3 sm:grid-cols-3">
            {(
              [
                { mode: "Home Service", icon: Home, sub: "At your residence" },
                { mode: "Wellness Centre", icon: MapPin, sub: COMPANY.headquarters },
                { mode: "Corporate On-Site", icon: Building2, sub: "Office wellness" },
              ] as const
            ).map(({ mode, icon: Icon, sub }) => (
              <button
                key={mode}
                type="button"
                aria-pressed={deliveryMode === mode}
                onClick={() => setDeliveryMode(mode)}
                className={`flex items-center gap-3 rounded-2xl border px-4 py-3 text-left text-xs transition-colors ${
                  deliveryMode === mode
                    ? "border-[#103B32] bg-[#103B32] text-[#FAF8F3]"
                    : "border-[#D9DFDA] bg-[#FAF8F3] text-[#1D2925] hover:border-[#103B32]"
                }`}
              >
                <Icon className="h-4 w-4 shrink-0 text-[#B89458]" aria-hidden="true" />
                <span>
                  <span className="block font-semibold">{mode}</span>
                  <span className="opacity-80">{sub}</span>
                </span>
              </button>
            ))}
          </div>
        </div>

        <div className="border-t border-[#D9DFDA] pt-6">
          <h2 className="font-serif text-2xl font-semibold text-[#103B32]">
            2. Preferred Date, Window & Area
          </h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="bk-date" className="block text-xs font-medium text-[#1D2925]">
                Preferred Date *
              </label>
              <input
                id="bk-date"
                type="date"
                required
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-[#D9DFDA] bg-[#FAF8F3] px-3.5 py-2.5 text-sm text-[#1D2925]"
              />
            </div>

            <div>
              <label htmlFor="bk-time" className="block text-xs font-medium text-[#1D2925]">
                Preferred Time Window *
              </label>
              <select
                id="bk-time"
                value={timeSlot}
                onChange={(e) => setTimeSlot(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-[#D9DFDA] bg-[#FAF8F3] px-3.5 py-2.5 text-sm text-[#1D2925]"
              >
                {TIME_SLOTS.map((slot) => (
                  <option key={slot} value={slot}>
                    {slot}
                  </option>
                ))}
              </select>
            </div>

            {deliveryMode !== "Wellness Centre" && (
              <div className="sm:col-span-2">
                <label htmlFor="bk-locality" className="block text-xs font-medium text-[#1D2925]">
                  Locality / Area in {COMPANY.headquarters} *
                </label>
                <input
                  id="bk-locality"
                  type="text"
                  required
                  value={locality}
                  onChange={(e) => setLocality(e.target.value)}
                  placeholder="Enter neighbourhood / sector (avoid sharing full private address until confirmed)"
                  className="mt-1.5 w-full rounded-xl border border-[#D9DFDA] bg-[#FAF8F3] px-3.5 py-2.5 text-sm text-[#1D2925]"
                />
              </div>
            )}
          </div>
        </div>

        <div className="border-t border-[#D9DFDA] pt-6">
          <h2 className="font-serif text-2xl font-semibold text-[#103B32]">
            3. Your Contact Details
          </h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="bk-name" className="block text-xs font-medium text-[#1D2925]">
                Full Name *
              </label>
              <input
                id="bk-name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your full name"
                className="mt-1.5 w-full rounded-xl border border-[#D9DFDA] bg-[#FAF8F3] px-3.5 py-2.5 text-sm text-[#1D2925]"
              />
            </div>
            <div>
              <label htmlFor="bk-email" className="block text-xs font-medium text-[#1D2925]">
                Email Address *
              </label>
              <input
                id="bk-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="mt-1.5 w-full rounded-xl border border-[#D9DFDA] bg-[#FAF8F3] px-3.5 py-2.5 text-sm text-[#1D2925]"
              />
            </div>
          </div>

          <div className="mt-4">
            <label htmlFor="bk-notes" className="block text-xs font-medium text-[#1D2925]">
              Preferences / Notes (Optional)
            </label>
            <textarea
              id="bk-notes"
              rows={3}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="e.g., Pressure preference or corporate team size..."
              className="mt-1.5 w-full rounded-xl border border-[#D9DFDA] bg-[#FAF8F3] px-3.5 py-2.5 text-sm text-[#1D2925]"
            />
          </div>
        </div>

        <button
          type="submit"
          className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#103B32] px-7 py-3.5 text-sm font-semibold text-[#FAF8F3] transition-colors hover:bg-[#0A2922] sm:w-auto"
        >
          <Calendar className="h-4 w-4 text-[#B89458]" aria-hidden="true" />
          Prepare Appointment Request
        </button>
      </form>

      <aside className="space-y-5 lg:col-span-4">
        <div className="rounded-3xl border border-[#D9DFDA] bg-[#103B32] p-6 text-[#FAF8F3]">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#E7D7BA]">
            Selected Summary
          </p>
          <h3 className="mt-2 font-serif text-2xl font-semibold">{selectedService.name}</h3>
          <div className="mt-4 space-y-2 text-sm text-[#FAF8F3]/85">
            <p className="flex items-center justify-between">
              <span>Duration</span>
              <span className="font-semibold text-[#E7D7BA]">{selectedService.duration}</span>
            </p>
            <p className="flex items-center justify-between">
              <span>Price</span>
              <span className="font-semibold text-[#E7D7BA]">{selectedService.price}</span>
            </p>
            <p className="flex items-center justify-between">
              <span>Mode</span>
              <span className="font-semibold text-[#E7D7BA]">{deliveryMode}</span>
            </p>
          </div>
          <p className="mt-4 border-t border-[#FAF8F3]/15 pt-4 text-xs leading-relaxed text-[#FAF8F3]/80">
            {selectedService.shortDescription}
          </p>
        </div>

        <div className="space-y-3 rounded-3xl border border-[#D9DFDA] bg-[#DCE7DF]/45 p-6 text-xs leading-relaxed text-[#4C5A54]">
          <p className="flex items-center gap-2 font-semibold text-[#103B32]">
            <ShieldCheck className="h-4 w-4 text-[#B89458]" aria-hidden="true" />
            Privacy-First Request Flow
          </p>
          <p>
            No personal data is stored on this static website. Final slot confirmation happens
            directly with our coordination desk via official email ({COMPANY.email}).
          </p>
        </div>
      </aside>
    </div>
  );
}
