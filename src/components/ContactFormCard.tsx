"use client";

import { useState, type FormEvent } from "react";
import { CheckCircle2, Mail, MessageCircle, Send } from "lucide-react";
import { COMPANY } from "@/data/site";

export function ContactFormCard() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [topic, setTopic] = useState("General Enquiry");
  const [message, setMessage] = useState("");
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const code = `RSP-ENQ-${Math.floor(100000 + Math.random() * 900000)}`;
    setSubmittedRef(code);
  };

  const formattedText = `Hello ${COMPANY.name},\n\nEnquiry Reference: ${submittedRef ?? "New"}\nName: ${name}\nEmail: ${email}\nPhone: ${phone}\nTopic: ${topic}\nMessage: ${message}`;
  const whatsappUrl = `https://wa.me/${COMPANY.whatsappNumber}?text=${encodeURIComponent(
    formattedText
  )}`;
  const mailtoUrl = `mailto:${COMPANY.email}?subject=${encodeURIComponent(
    `[${submittedRef ?? "Enquiry"}] ${topic} — ${name}`
  )}&body=${encodeURIComponent(formattedText)}`;

  if (submittedRef) {
    return (
      <div className="rounded-3xl border border-[#C6A46C]/50 bg-[#FAF8F3] p-6 sm:p-8 shadow-sm">
        <div className="flex items-start gap-3">
          <CheckCircle2 className="mt-1 h-6 w-6 shrink-0 text-[#163D32]" />
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-[#C6A46C]">
              Enquiry Ready
            </p>
            <h3 className="mt-1 font-serif text-2xl font-semibold text-[#163D32]">
              Reference: {submittedRef}
            </h3>
            <p className="mt-2 text-sm text-[#556058]">
              Your message is formatted and ready. Send it directly via WhatsApp or your
              email app so our Delhi NCR desk can respond promptly.
            </p>
          </div>
        </div>

        <div className="mt-5 rounded-2xl border border-[#E2DDD0] bg-[#F2EFE7]/70 p-4 text-xs text-[#202823] space-y-1">
          <p>
            <strong>Name:</strong> {name}
          </p>
          <p>
            <strong>Topic:</strong> {topic}
          </p>
          <p>
            <strong>Contact:</strong> {phone} • {email}
          </p>
          <p>
            <strong>Message:</strong> {message}
          </p>
        </div>

        <div className="mt-6 flex flex-wrap gap-3">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-[#163D32] px-5 py-2.5 text-sm font-medium text-[#FAF8F3] hover:bg-[#0F2B23]"
          >
            <MessageCircle className="h-4 w-4 text-[#C6A46C]" />
            Send via WhatsApp
          </a>
          <a
            href={mailtoUrl}
            className="inline-flex items-center gap-2 rounded-full border border-[#163D32] px-5 py-2.5 text-sm font-medium text-[#163D32] hover:bg-[#163D32]/5"
          >
            <Mail className="h-4 w-4" />
            Open Email App
          </a>
          <button
            type="button"
            onClick={() => {
              setSubmittedRef(null);
              setName("");
              setEmail("");
              setPhone("");
              setMessage("");
            }}
            className="rounded-full px-4 py-2.5 text-sm font-medium text-[#556058] hover:text-[#163D32]"
          >
            New Enquiry
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-3xl border border-[#E2DDD0] bg-[#FAF8F3] p-6 sm:p-8 shadow-sm"
    >
      <h3 className="font-serif text-2xl font-semibold text-[#163D32]">
        Send an Enquiry
      </h3>
      <p className="mt-1 text-sm text-[#556058]">
        Questions about appointments, home visits in Delhi NCR, or corporate wellness? Write to us.
      </p>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-name" className="block text-xs font-medium text-[#202823]">
            Full Name *
          </label>
          <input
            id="contact-name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your full name"
            className="mt-1.5 w-full rounded-xl border border-[#E2DDD0] bg-white px-3.5 py-2.5 text-sm text-[#202823] outline-none focus:border-[#163D32]"
          />
        </div>
        <div>
          <label htmlFor="contact-phone" className="block text-xs font-medium text-[#202823]">
            Phone / WhatsApp *
          </label>
          <input
            id="contact-phone"
            type="tel"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+91 98XXX XXXXX"
            className="mt-1.5 w-full rounded-xl border border-[#E2DDD0] bg-white px-3.5 py-2.5 text-sm text-[#202823] outline-none focus:border-[#163D32]"
          />
        </div>
        <div>
          <label htmlFor="contact-email" className="block text-xs font-medium text-[#202823]">
            Email Address *
          </label>
          <input
            id="contact-email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className="mt-1.5 w-full rounded-xl border border-[#E2DDD0] bg-white px-3.5 py-2.5 text-sm text-[#202823] outline-none focus:border-[#163D32]"
          />
        </div>
        <div>
          <label htmlFor="contact-topic" className="block text-xs font-medium text-[#202823]">
            Enquiry Type
          </label>
          <select
            id="contact-topic"
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            className="mt-1.5 w-full rounded-xl border border-[#E2DDD0] bg-white px-3.5 py-2.5 text-sm text-[#202823] outline-none focus:border-[#163D32]"
          >
            <option>General Enquiry</option>
            <option>Home Service Appointment</option>
            <option>Wellness Centre Visit</option>
            <option>Corporate Wellness Proposal</option>
            <option>Campus & Careers Collaboration</option>
          </select>
        </div>
      </div>

      <div className="mt-4">
        <label htmlFor="contact-message" className="block text-xs font-medium text-[#202823]">
          Message *
        </label>
        <textarea
          id="contact-message"
          rows={4}
          required
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Tell us your preferred location in Delhi NCR, service, or enquiry details..."
          className="mt-1.5 w-full rounded-xl border border-[#E2DDD0] bg-white px-3.5 py-2.5 text-sm text-[#202823] outline-none focus:border-[#163D32]"
        />
      </div>

      <button
        type="submit"
        className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#163D32] px-6 py-3 text-sm font-medium text-[#FAF8F3] transition-colors hover:bg-[#0F2B23] sm:w-auto"
      >
        <Send className="h-4 w-4 text-[#C6A46C]" />
        Prepare Enquiry
      </button>
    </form>
  );
}
