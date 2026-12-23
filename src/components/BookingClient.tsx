"use client";

import { useSearchParams } from "next/navigation";
import { useState, type FormEvent } from "react";
import {
  Calendar,
  CheckCircle2,
  Clock,
  Home,
  Building2,
  Mail,
  MapPin,
  MessageCircle,
  ShieldCheck,
} from "lucide-react";
import { COMPANY, SERVICES } from "@/data/site";

const TIME_SLOTS = [
  "08:30 AM",
  "10:00 AM",
  "11:30 AM",
  "01:30 PM",
  "03:00 PM",
  "04:30 PM",
  "06:00 PM",
  "07:30 PM",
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
  const [timeSlot, setTimeSlot] = useState(TIME_SLOTS[2]);
  const [locality, setLocality] = useState(COMPANY.serviceAreas[0]);
  const [address, setAddress] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [notes, setNotes] = useState("");
  const [bookingRef, setBookingRef] = useState<string | null>(null);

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
    const ref = `RSP-BK-${Math.floor(100000 + Math.random() * 900000)}`;
    setBookingRef(ref);
  };

  const summaryMessage = `Hello ${COMPANY.name},\n\nBooking Reference: ${bookingRef ?? "Pending"}\nService: ${selectedService.name} (${selectedService.duration} • ${selectedService.price})\nMode: ${deliveryMode}\nDate & Time: ${date} at ${timeSlot}\nArea / Location: ${
    deliveryMode === "Wellness Centre"
      ? COMPANY.address
      : `${locality}${address ? ` — ${address}` : ""}`
  }\nClient Name: ${name}\nPhone: ${phone}\nEmail: ${email}${
    notes ? `\nNotes: ${notes}` : ""
  }`;

  const whatsappUrl = `https://wa.me/${COMPANY.whatsappNumber}?text=${encodeURIComponent(
    summaryMessage
  )}`;
  const mailtoUrl = `mailto:${COMPANY.email}?subject=${encodeURIComponent(
    `Appointment Request [${bookingRef ?? "New"}] — ${selectedService.name}`
  )}&body=${encodeURIComponent(summaryMessage)}`;

  if (bookingRef) {
    return (
      <div className="mx-auto max-w-3xl rounded-3xl border border-[#C6A46C]/60 bg-white p-8 shadow-sm">
        <div className="flex items-start gap-3">
          <CheckCircle2 className="mt-1 h-7 w-7 shrink-0 text-[#163D32]" />
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-[#C6A46C]">
              Appointment Request Created
            </p>
            <h2 className="mt-1 font-serif text-3xl font-semibold text-[#163D32]">
              Booking Reference: {bookingRef}
            </h2>
            <p className="mt-2 text-sm text-[#556058]">
              Complete confirmation in one tap by sending your prepared summary directly to our
              Delhi NCR scheduling desk on WhatsApp or email.
            </p>
          </div>
        </div>

        <div className="mt-6 grid gap-3 rounded-2xl border border-[#E2DDD0] bg-[#FAF8F3] p-5 text-sm sm:grid-cols-2">
          <div>
            <p className="text-xs text-[#556058]">Service</p>
            <p className="font-semibold text-[#163D32]">
              {selectedService.name} ({selectedService.duration})
            </p>
          </div>
          <div>
            <p className="text-xs text-[#556058]">Indicative Price</p>
            <p className="font-semibold text-[#163D32]">{selectedService.price}</p>
          </div>
          <div>
            <p className="text-xs text-[#556058]">Service Mode</p>
            <p className="font-semibold text-[#163D32]">{deliveryMode}</p>
          </div>
          <div>
            <p className="text-xs text-[#556058]">Preferred Schedule</p>
            <p className="font-semibold text-[#163D32]">
              {date} • {timeSlot}
            </p>
          </div>
          <div className="sm:col-span-2">
            <p className="text-xs text-[#556058]">Location</p>
            <p className="font-medium text-[#202823]">
              {deliveryMode === "Wellness Centre"
                ? COMPANY.address
                : `${locality}${address ? ` — ${address}` : ""}`}
            </p>
          </div>
        </div>

        <div className="mt-7 flex flex-wrap gap-3">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-[#163D32] px-6 py-3 text-sm font-medium text-[#FAF8F3] hover:bg-[#0F2B23]"
          >
            <MessageCircle className="h-4 w-4 text-[#C6A46C]" />
            Confirm via WhatsApp
          </a>
          <a
            href={mailtoUrl}
            className="inline-flex items-center gap-2 rounded-full border border-[#163D32] px-6 py-3 text-sm font-medium text-[#163D32] hover:bg-[#163D32]/5"
          >
            <Mail className="h-4 w-4" />
            Send via Email
          </a>
          <button
            type="button"
            onClick={() => setBookingRef(null)}
            className="rounded-full px-5 py-3 text-sm font-medium text-[#556058] hover:text-[#163D32]"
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
        className="space-y-6 rounded-3xl border border-[#E2DDD0] bg-white/90 p-6 shadow-xs sm:p-8 lg:col-span-8"
      >
        <div>
          <h2 className="font-serif text-2xl font-semibold text-[#163D32]">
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
                  className={`rounded-2xl border p-4 text-left transition-all ${
                    active
                      ? "border-[#163D32] bg-[#163D32]/6 ring-1 ring-[#163D32]"
                      : "border-[#E2DDD0] bg-[#FAF8F3] hover:border-[#C6A46C]"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-serif text-base font-semibold text-[#163D32]">
                      {service.name}
                    </span>
                    <span className="text-xs font-semibold text-[#163D32]">{service.price}</span>
                  </div>
                  <p className="mt-1 text-xs text-[#556058]">{service.duration}</p>
                </button>
              );
            })}
          </div>

          <div className="mt-5 grid gap-3 sm:grid-cols-3">
            {(
              [
                { mode: "Home Service", icon: Home, sub: "At your residence" },
                { mode: "Wellness Centre", icon: MapPin, sub: "Connaught Place" },
                { mode: "Corporate On-Site", icon: Building2, sub: "Office wellness" },
              ] as const
            ).map(({ mode, icon: Icon, sub }) => (
              <button
                key={mode}
                type="button"
                onClick={() => setDeliveryMode(mode)}
                className={`flex items-center gap-3 rounded-2xl border px-4 py-3 text-left text-xs transition-colors ${
                  deliveryMode === mode
                    ? "border-[#163D32] bg-[#163D32] text-[#FAF8F3]"
                    : "border-[#E2DDD0] bg-[#FAF8F3] text-[#202823] hover:border-[#163D32]"
                }`}
              >
                <Icon className="h-4 w-4 shrink-0 text-[#C6A46C]" />
                <span>
                  <span className="block font-semibold">{mode}</span>
                  <span className="opacity-75">{sub}</span>
                </span>
              </button>
            ))}
          </div>
        </div>

        <div className="border-t border-[#E2DDD0] pt-6">
          <h2 className="font-serif text-2xl font-semibold text-[#163D32]">
            2. Choose Date, Time & Location
          </h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="bk-date" className="block text-xs font-medium text-[#202823]">
                Preferred Date *
              </label>
              <div className="relative mt-1.5">
                <input
                  id="bk-date"
                  type="date"
                  required
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="w-full rounded-xl border border-[#E2DDD0] bg-[#FAF8F3] px-3.5 py-2.5 text-sm text-[#202823] outline-none focus:border-[#163D32]"
                />
              </div>
            </div>

            <div>
              <label htmlFor="bk-time" className="block text-xs font-medium text-[#202823]">
                Preferred Time Slot *
              </label>
              <select
                id="bk-time"
                value={timeSlot}
                onChange={(e) => setTimeSlot(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-[#E2DDD0] bg-[#FAF8F3] px-3.5 py-2.5 text-sm text-[#202823] outline-none focus:border-[#163D32]"
              >
                {TIME_SLOTS.map((slot) => (
                  <option key={slot} value={slot}>
                    {slot}
                  </option>
                ))}
              </select>
            </div>

            {deliveryMode !== "Wellness Centre" && (
              <>
                <div>
                  <label htmlFor="bk-locality" className="block text-xs font-medium text-[#202823]">
                    Delhi NCR Region *
                  </label>
                  <select
                    id="bk-locality"
                    value={locality}
                    onChange={(e) => setLocality(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-[#E2DDD0] bg-[#FAF8F3] px-3.5 py-2.5 text-sm text-[#202823] outline-none focus:border-[#163D32]"
                  >
                    {COMPANY.serviceAreas.map((area) => (
                      <option key={area} value={area}>
                        {area}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label htmlFor="bk-address" className="block text-xs font-medium text-[#202823]">
                    Address / Office Landmark *
                  </label>
                  <input
                    id="bk-address"
                    type="text"
                    required
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder="House/Flat, Sector or Office Tower"
                    className="mt-1.5 w-full rounded-xl border border-[#E2DDD0] bg-[#FAF8F3] px-3.5 py-2.5 text-sm text-[#202823] outline-none focus:border-[#163D32]"
                  />
                </div>
              </>
            )}
          </div>
        </div>

        <div className="border-t border-[#E2DDD0] pt-6">
          <h2 className="font-serif text-2xl font-semibold text-[#163D32]">
            3. Your Contact Details
          </h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-3">
            <div>
              <label htmlFor="bk-name" className="block text-xs font-medium text-[#202823]">
                Full Name *
              </label>
              <input
                id="bk-name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your full name"
                className="mt-1.5 w-full rounded-xl border border-[#E2DDD0] bg-[#FAF8F3] px-3.5 py-2.5 text-sm text-[#202823] outline-none focus:border-[#163D32]"
              />
            </div>
            <div>
              <label htmlFor="bk-phone" className="block text-xs font-medium text-[#202823]">
                Phone / WhatsApp *
              </label>
              <input
                id="bk-phone"
                type="tel"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+91 98XXX XXXXX"
                className="mt-1.5 w-full rounded-xl border border-[#E2DDD0] bg-[#FAF8F3] px-3.5 py-2.5 text-sm text-[#202823] outline-none focus:border-[#163D32]"
              />
            </div>
            <div>
              <label htmlFor="bk-email" className="block text-xs font-medium text-[#202823]">
                Email Address *
              </label>
              <input
                id="bk-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="mt-1.5 w-full rounded-xl border border-[#E2DDD0] bg-[#FAF8F3] px-3.5 py-2.5 text-sm text-[#202823] outline-none focus:border-[#163D32]"
              />
            </div>
          </div>

          <div className="mt-4">
            <label htmlFor="bk-notes" className="block text-xs font-medium text-[#202823]">
              Pressure Preference / Special Notes (Optional)
            </label>
            <textarea
              id="bk-notes"
              rows={3}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="e.g., Light-to-medium pressure, focus on upper shoulders, or corporate team headcount..."
              className="mt-1.5 w-full rounded-xl border border-[#E2DDD0] bg-[#FAF8F3] px-3.5 py-2.5 text-sm text-[#202823] outline-none focus:border-[#163D32]"
            />
          </div>
        </div>

        <button
          type="submit"
          className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#163D32] px-7 py-3.5 text-sm font-semibold text-[#FAF8F3] transition-colors hover:bg-[#0F2B23] sm:w-auto"
        >
          <Calendar className="h-4 w-4 text-[#C6A46C]" />
          Generate Booking Request
        </button>
      </form>

      <aside className="space-y-5 lg:col-span-4">
        <div className="rounded-3xl border border-[#E2DDD0] bg-[#163D32] p-6 text-[#FAF8F3]">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#C6A46C]">
            Selected Summary
          </p>
          <h3 className="mt-2 font-serif text-2xl font-semibold">{selectedService.name}</h3>
          <div className="mt-4 space-y-2 text-sm text-[#FAF8F3]/85">
            <p className="flex items-center justify-between">
              <span>Duration</span>
              <span className="font-semibold text-[#E5D4B3]">{selectedService.duration}</span>
            </p>
            <p className="flex items-center justify-between">
              <span>Price</span>
              <span className="font-semibold text-[#E5D4B3]">{selectedService.price}</span>
            </p>
            <p className="flex items-center justify-between">
              <span>Mode</span>
              <span className="font-semibold text-[#E5D4B3]">{deliveryMode}</span>
            </p>
          </div>
          <p className="mt-4 border-t border-[#FAF8F3]/15 pt-4 text-xs leading-relaxed text-[#FAF8F3]/75">
            {selectedService.shortDescription}
          </p>
        </div>

        <div className="rounded-3xl border border-[#E2DDD0] bg-[#F2EFE7]/70 p-6 text-xs leading-relaxed text-[#556058] space-y-3">
          <p className="flex items-center gap-2 font-semibold text-[#163D32]">
            <ShieldCheck className="h-4 w-4 text-[#C6A46C]" />
            Hygiene & Privacy Promise
          </p>
          <p>
            All appointments include sanitized tools, fresh cotton linens, and sealed oils. Home
            addresses are used strictly for therapist dispatch.
          </p>
          <p className="flex items-center gap-2 font-medium text-[#163D32]">
            <Clock className="h-4 w-4 text-[#C6A46C]" />
            {COMPANY.operatingHours}
          </p>
        </div>
      </aside>
    </div>
  );
}
