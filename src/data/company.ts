export const SITE_CONFIG = {
  /**
   * Set NEXT_PUBLIC_SITE_URL in Cloudflare Pages environment variables when
   * connecting a custom domain (e.g. https://rspwellness.in).
   * Defaults to the Cloudflare Pages subdomain until custom domain DNS is active.
   */
  siteUrl: (
    process.env.NEXT_PUBLIC_SITE_URL || "https://rsp-wellness.pages.dev"
  ).replace(/\/$/, ""),
  /**
   * Set NEXT_PUBLIC_ALLOW_INDEXING="false" on staging previews to emit Disallow: / in robots.txt.
   */
  allowIndexing: process.env.NEXT_PUBLIC_ALLOW_INDEXING !== "false",
} as const;

export const COMPANY = {
  name: "RSP Wellness",
  shortName: "RSP",
  tagline: "Professional Care. Personal Wellness.",
  businessType: "Professional massage and wellness services",
  founded: "2026",
  teamSizeLabel: "10–12 members",
  headquarters: "Delhi NCR",
  /**
   * Confirmed public contact email. Update here if a separate HR mailbox is provisioned.
   */
  email: "contact@rspwellness.in",
  hrEmail: "contact@rspwellness.in",
  securityEmail: "contact@rspwellness.in",
  /**
   * Pending owner confirmation — leave null to hide gracefully in production UI
   * until dedicated business numbers and verified centre street address are confirmed.
   */
  phone: null as string | null,
  whatsappNumber: null as string | null,
  streetAddress: null as string | null,
  operatingHours: null as string | null,
  registrationNumber: null as string | null,
  gstNumber: null as string | null,
  businessModel: "Home Services & Physical Wellness Centre",
  serviceModes: [
    "Home Services",
    "Physical Wellness Centre",
    "Corporate Wellness",
  ] as const,
} as const;

export const COMPANY_HIGHLIGHTS = [
  { label: "Organization", value: COMPANY.name },
  { label: "Operating Region", value: COMPANY.headquarters },
  { label: "Delivery Model", value: "Home & Centre" },
  { label: "Team Size", value: COMPANY.teamSizeLabel },
  { label: "Services Listed", value: "6 Core Offerings" },
  { label: "Official Email", value: COMPANY.email },
] as const;

export const CORE_VALUES = [
  {
    title: "Integrity",
    description:
      "Honest communication, transparent service information, and zero inflated claims.",
  },
  {
    title: "Customer Privacy",
    description:
      "Respectful handling of client enquiries and strict confidentiality across home and centre visits.",
  },
  {
    title: "Professionalism",
    description:
      "Punctual coordination, courteous conduct, and consistent hygiene preparation.",
  },
  {
    title: "Accountability",
    description:
      "Clear ownership from initial appointment request through post-session follow-up.",
  },
  {
    title: "Thoughtful Technology",
    description:
      "Reliable static web design and structured internal operations workflows.",
  },
  {
    title: "Respect",
    description:
      "Dignified treatment of clients, wellness specialists, student applicants, and university partners.",
  },
  {
    title: "Continuous Learning",
    description:
      "Ongoing service quality reviews alongside mentorship for engineering and analytics talent.",
  },
] as const;

export const COMPANY_MILESTONES = [
  {
    phase: "Stage 1",
    title: "Service Concept & Standards Defined",
    detail:
      "Established hygiene protocols, service scope, and dual home-and-centre delivery design for Delhi NCR.",
  },
  {
    phase: "Stage 2",
    title: "Core Team Assembled",
    detail:
      "Brought together an approximately 10–12 member team across wellness operations, support, and technology.",
  },
  {
    phase: "Stage 3",
    title: "Static Web Architecture Built",
    detail:
      "Developed a secure, static Next.js website prepared for Cloudflare Pages hosting.",
  },
  {
    phase: "Stage 4",
    title: "Launch & Outreach Preparation",
    detail:
      "Completing final operational details, verified centre details, and university internship readiness.",
  },
] as const;

export const WHY_CHOOSE_RSP = [
  {
    title: "Professional Service Delivery",
    description:
      "Consistent focus on technique, courteous conduct, and attentive client care.",
    icon: "ShieldCheck",
  },
  {
    title: "Hygiene and Cleanliness",
    description:
      "Fresh linens, sanitized equipment, sealed oils, and disciplined session preparation.",
    icon: "Sparkles",
  },
  {
    title: "Transparent Pricing",
    description:
      "Clear indicative rates and durations communicated upfront before confirmation.",
    icon: "BadgeIndianRupee",
  },
  {
    title: "Customer Privacy",
    description:
      "Discreet coordination with zero public tracking databases or unnecessary data collection.",
    icon: "Lock",
  },
  {
    title: "Convenient Appointments",
    description:
      "Flexible options across residential visits, centre sessions, and workplace enquiries.",
    icon: "CalendarCheck",
  },
  {
    title: "Dedicated Support",
    description:
      "Direct communication with our coordination desk via official email and configured messaging.",
    icon: "Headphones",
  },
  {
    title: "Professional Conduct",
    description:
      "Clear ethical and behavioural standards maintained across every client interaction.",
    icon: "Clock",
  },
] as const;

export const HOW_IT_WORKS = [
  {
    step: "01",
    title: "Explore Services",
    description:
      "Review our available treatments, durations, and home or centre options.",
  },
  {
    step: "02",
    title: "Contact RSP",
    description:
      "Reach our team via official email or configured messaging with your preferred date and service.",
  },
  {
    step: "03",
    title: "Confirm Availability",
    description:
      "Our coordination desk confirms specialist and slot availability directly with you.",
  },
  {
    step: "04",
    title: "Receive Service",
    description:
      "Enjoy calm, hygienic wellness care delivered at home or at our centre.",
  },
] as const;
