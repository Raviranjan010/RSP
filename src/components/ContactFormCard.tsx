"use client";

import { useState, type FormEvent } from "react";
import { Mail, MessageCircle, Send } from "lucide-react";
import { COMPANY } from "@/data/company";

export function ContactFormCard() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [topic, setTopic] = useState("General Enquiry");
  const [message, setMessage] = useState("");
  const [prepared, setPrepared] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setPrepared(true);
  };

  const formattedText = `Hello ${COMPANY.name},\n\nName: ${name}\nEmail: ${email}\nPhone: ${phone || "Not provided"}\nTopic: ${topic}\nMessage: ${message}`;
  const whatsappUrl = COMPANY.whatsappNumber
    ? `https://wa.me/${COMPANY.whatsappNumber}?text=${encodeURIComponent(formattedText)}`
    : null;
  const mailtoUrl = `mailto:${COMPANY.email}?subject=${encodeURIComponent(
    `[${topic}] Enquiry from ${name}`
  )}&body=${encodeURIComponent(formattedText)}`;

  if (prepared) {
    return (
      <div className="rounded-3xl border border-[#B89458]/60 bg-white p-6 shadow-sm sm:p-8">
        <p className="text-xs font-semibold uppercase tracking-widest text-[#B89458]">
          Enquiry Draft Prepared
        </p>
        <h3 className="mt-1 font-serif text-2xl font-semibold text-[#103B32]">
          Send Your Message to {COMPANY.name}
        </h3>
        <p className="mt-2 text-sm text-[#4C5A54]">
          This static website does not transmit form data over a backend server. Click below to
          send your prepared message directly using your email app
          {whatsappUrl ? " or WhatsApp" : ""}.
        </p>

        <div className="mt-5 space-y-1 rounded-2xl border border-[#D9DFDA] bg-[#FAF8F3] p-4 text-xs text-[#1D2925]">
          <p>
            <strong>Name:</strong> {name}
          </p>
          <p>
            <strong>Topic:</strong> {topic}
          </p>
          <p>
            <strong>Email:</strong> {email}
          </p>
          {phone && (
            <p>
              <strong>Phone:</strong> {phone}
            </p>
          )}
          <p>
            <strong>Message:</strong> {message}
          </p>
        </div>

        <div className="mt-6 flex flex-wrap gap-3">
          <a
            href={mailtoUrl}
            className="inline-flex items-center gap-2 rounded-full bg-[#103B32] px-5 py-2.5 text-sm font-medium text-[#FAF8F3] hover:bg-[#0A2922]"
          >
            <Mail className="h-4 w-4 text-[#B89458]" aria-hidden="true" />
            Send via Email ({COMPANY.email})
          </a>
          {whatsappUrl && (
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-[#103B32] px-5 py-2.5 text-sm font-medium text-[#103B32] hover:bg-[#DCE7DF]/50"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              Send via WhatsApp
            </a>
          )}
          <button
            type="button"
            onClick={() => setPrepared(false)}
            className="rounded-full px-4 py-2.5 text-sm font-medium text-[#4C5A54] hover:text-[#103B32]"
          >
            Edit Draft
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-3xl border border-[#D9DFDA] bg-white p-6 shadow-sm sm:p-8"
    >
      <h3 className="font-serif text-2xl font-semibold text-[#103B32]">
        Prepare an Enquiry
      </h3>
      <p className="mt-1 text-sm text-[#4C5A54]">
        Draft a message for appointments in {COMPANY.headquarters}, corporate wellness, or campus
        enquiries.
      </p>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-name" className="block text-xs font-medium text-[#1D2925]">
            Full Name *
          </label>
          <input
            id="contact-name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your full name"
            className="mt-1.5 w-full rounded-xl border border-[#D9DFDA] bg-[#FAF8F3] px-3.5 py-2.5 text-sm text-[#1D2925]"
          />
        </div>
        <div>
          <label htmlFor="contact-phone" className="block text-xs font-medium text-[#1D2925]">
            Phone (Optional)
          </label>
          <input
            id="contact-phone"
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="Your contact number"
            className="mt-1.5 w-full rounded-xl border border-[#D9DFDA] bg-[#FAF8F3] px-3.5 py-2.5 text-sm text-[#1D2925]"
          />
        </div>
        <div>
          <label htmlFor="contact-email" className="block text-xs font-medium text-[#1D2925]">
            Email Address *
          </label>
          <input
            id="contact-email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className="mt-1.5 w-full rounded-xl border border-[#D9DFDA] bg-[#FAF8F3] px-3.5 py-2.5 text-sm text-[#1D2925]"
          />
        </div>
        <div>
          <label htmlFor="contact-topic" className="block text-xs font-medium text-[#1D2925]">
            Enquiry Type
          </label>
          <select
            id="contact-topic"
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            className="mt-1.5 w-full rounded-xl border border-[#D9DFDA] bg-[#FAF8F3] px-3.5 py-2.5 text-sm text-[#1D2925]"
          >
            <option>General Enquiry</option>
            <option>Home Service Appointment</option>
            <option>Wellness Centre Visit</option>
            <option>Corporate Wellness Enquiry</option>
            <option>Campus Recruitment Enquiry</option>
          </select>
        </div>
      </div>

      <div className="mt-4">
        <label htmlFor="contact-message" className="block text-xs font-medium text-[#1D2925]">
          Message *
        </label>
        <textarea
          id="contact-message"
          rows={4}
          required
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Share your preferred service, area in Delhi NCR, or enquiry details..."
          className="mt-1.5 w-full rounded-xl border border-[#D9DFDA] bg-[#FAF8F3] px-3.5 py-2.5 text-sm text-[#1D2925]"
        />
      </div>

      <button
        type="submit"
        className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#103B32] px-6 py-3 text-sm font-medium text-[#FAF8F3] transition-colors hover:bg-[#0A2922] sm:w-auto"
      >
        <Send className="h-4 w-4 text-[#B89458]" aria-hidden="true" />
        Prepare Email Draft
      </button>
    </form>
  );
}
