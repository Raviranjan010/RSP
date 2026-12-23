export interface ServiceItem {
  slug: string;
  name: string;
  duration: string;
  price: string;
  numericPrice?: number;
  image: string;
  shortDescription: string;
  fullDescription: string;
  benefits: string[];
  deliveryModes: ("Home Service" | "Wellness Centre" | "Corporate On-Site")[];
  idealFor: string;
}

export interface TeamMember {
  id: string;
  name: string;
  designation: string;
  department: "Leadership" | "Wellness Therapy" | "Operations & Support" | "Technology & Growth";
  bio: string;
  initials: string;
  linkedin?: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category:
    | "Premises & Reception"
    | "Service Rooms"
    | "Equipment & Apothecary"
    | "Team & Training";
  caption: string;
  image: string;
}

export interface JobRole {
  id: string;
  title: string;
  department: string;
  type: "Internship" | "Full-Time";
  duration: string;
  location: string;
  summary: string;
  skills: string[];
}

export const COMPANY = {
  name: "RSP Wellness",
  shortName: "RSP",
  tagline: "Professional Care. Personal Wellness.",
  businessType: "Professional massage and wellness services",
  founded: "2026",
  teamSizeLabel: "10–12 members",
  teamCount: 11,
  headquarters: "Delhi NCR",
  address: "Block B, Connaught Place, New Delhi – 110001, Delhi NCR",
  serviceAreas: [
    "South Delhi",
    "Central Delhi",
    "Gurugram",
    "Noida",
  ],
  businessModel: "Home Services & Physical Wellness Centre",
  phone: "+91 98110 45200",
  whatsappNumber: "919811045200",
  email: "contact@rspwellness.in",
  domain: "rspwellness.in",
  operatingHours: "Mon – Sun: 8:00 AM – 9:00 PM IST",
  linkedin: "https://www.linkedin.com",
  instagram: "https://www.instagram.com",
};

export const SERVICES: ServiceItem[] = [
  {
    slug: "head-massage",
    name: "Head Massage",
    duration: "30 min",
    price: "₹399",
    numericPrice: 399,
    image: "/images/service-head.jpg",
    shortDescription:
      "Focused scalp, neck, and temple tension release using warm botanical oils to ease screen fatigue and mental stress.",
    fullDescription:
      "Designed for working professionals and individuals experiencing headaches, neck stiffness, or long screen hours. Our therapists use rhythmic cranial and upper-shoulder techniques with warmed herbal oils or dry pressure options.",
    benefits: [
      "Relieves temple, forehead, and neck tension",
      "Supports deeper sleep and mental calm",
      "Available at your home or our Delhi NCR centre",
    ],
    deliveryModes: ["Home Service", "Wellness Centre"],
    idealFor: "Working professionals, students, and daily screen-fatigue relief",
  },
  {
    slug: "foot-massage",
    name: "Foot Massage",
    duration: "30 min",
    price: "₹499",
    numericPrice: 499,
    image: "/images/service-foot.jpg",
    shortDescription:
      "Restorative lower-leg and foot reflexology treatment with warm towel preparation to revive tired feet and circulation.",
    fullDescription:
      "Beginning with a warm aromatic towel cleanse, this 30-minute session targets pressure points along the arches, ankles, and calves to reduce heaviness after commuting, standing, or travel.",
    benefits: [
      "Soothes arch, heel, and calf soreness",
      "Promotes relaxation and lower-limb circulation",
      "Hygienic single-use kits and warm cotton linens",
    ],
    deliveryModes: ["Home Service", "Wellness Centre"],
    idealFor: "Frequent commuters, travellers, and post-work recovery",
  },
  {
    slug: "swedish-massage",
    name: "Swedish Massage",
    duration: "60 min",
    price: "₹999",
    numericPrice: 999,
    image: "/images/service-swedish.jpg",
    shortDescription:
      "Classic full-body relaxation therapy with long, flowing strokes tailored to calm the nervous system and ease stiffness.",
    fullDescription:
      "Our signature 60-minute relaxation session combines gentle-to-moderate gliding strokes, kneading, and rhythmic pacing in a tranquil environment—whether in our quiet therapy rooms or set up seamlessly at your residence.",
    benefits: [
      "Reduces everyday muscular tightness and stress",
      "Customizable light to medium pressure",
      "Includes organic cold-pressed carrier oil blend",
    ],
    deliveryModes: ["Home Service", "Wellness Centre"],
    idealFor: "First-time wellness clients and full-body stress relief",
  },
  {
    slug: "deep-tissue-massage",
    name: "Deep Tissue Massage",
    duration: "60 min",
    price: "₹1,499",
    numericPrice: 1499,
    image: "/images/service-deep-tissue.jpg",
    shortDescription:
      "Targeted myofascial and deep muscular therapy for chronic knots, lower-back tightness, and active recovery.",
    fullDescription:
      "Built for persistent postural tension and physically demanding routines. Therapists apply slow, deliberate pressure across deeper muscle layers, shoulders, and lumbar regions with careful comfort check-ins.",
    benefits: [
      "Targets stubborn knots in shoulders and lower back",
      "Improves mobility and postural comfort",
      "Performed by certified, vetted specialists",
    ],
    deliveryModes: ["Home Service", "Wellness Centre"],
    idealFor: "Athletes, desk posture strain, and chronic muscle tightness",
  },
  {
    slug: "aromatherapy",
    name: "Aromatherapy",
    duration: "60 min",
    price: "₹1,299",
    numericPrice: 1299,
    image: "/images/service-aromatherapy.jpg",
    shortDescription:
      "Sensory full-body massage pairing curated lavender, eucalyptus, and sandalwood essential oil blends with soothing touch.",
    fullDescription:
      "An unhurried 60-minute botanical ritual combining inhalation calm with gentle rhythmic massage. Select from calming, restorative, or clarifying essential oil infusions blended fresh before your session.",
    benefits: [
      "Pure essential oil blends tailored to your mood",
      "Calms sensory overload and supports restorative rest",
      "Gentle pressure suited to sensitive muscles",
    ],
    deliveryModes: ["Home Service", "Wellness Centre"],
    idealFor: "Deep relaxation, burnout recovery, and evening unwind",
  },
  {
    slug: "corporate-wellness",
    name: "Corporate Wellness",
    duration: "Custom",
    price: "Enquire",
    image: "/images/service-corporate.jpg",
    shortDescription:
      "Structured on-site desk-relief sessions and wellness days tailored for Delhi NCR offices and leadership teams.",
    fullDescription:
      "Partner with RSP Wellness to bring seated head, neck, shoulder, and posture-recovery sessions directly to your workplace, or provide team wellness passes at our Delhi NCR centre with transparent monthly billing.",
    benefits: [
      "Flexible half-day, full-day, or recurring office schedules",
      "Dedicated coordinator and zero-disruption setup",
      "Custom invoicing and GST-ready corporate proposals",
    ],
    deliveryModes: ["Corporate On-Site", "Wellness Centre"],
    idealFor: "Corporate HR teams, co-working spaces, and executive retreats",
  },
];

export const WHY_CHOOSE_RSP = [
  {
    title: "Professional Service Providers",
    description:
      "Every therapist is vetted for technique, conduct, and clear client communication before joining our active roster.",
    icon: "ShieldCheck",
  },
  {
    title: "Transparent Pricing",
    description:
      "Clear upfront rates with no surprise surcharges—you know the exact duration and price before confirming.",
    icon: "BadgeIndianRupee",
  },
  {
    title: "Easy Online Booking",
    description:
      "Select your treatment, choose home or centre, pick a convenient slot, and confirm directly without friction.",
    icon: "CalendarCheck",
  },
  {
    title: "Hygiene Standards",
    description:
      "Sanitized equipment, fresh laundered cotton linens, sealed botanical oils, and strict single-use consumables.",
    icon: "Sparkles",
  },
  {
    title: "Customer Privacy",
    description:
      "Discreet home visits, private treatment suites, and respectful data handling across every booking.",
    icon: "Lock",
  },
  {
    title: "Flexible Scheduling",
    description:
      "Morning to evening appointments seven days a week across Delhi NCR, built around busy workdays.",
    icon: "Clock",
  },
  {
    title: "Customer Support",
    description:
      "Responsive human assistance over phone, WhatsApp, and email for rescheduling, queries, and corporate care.",
    icon: "Headphones",
  },
] as const;

export const HOW_IT_WORKS = [
  {
    step: "01",
    title: "Select Service",
    description:
      "Choose from our curated therapies or corporate packages based on duration and comfort preference.",
  },
  {
    step: "02",
    title: "Choose Date and Time",
    description:
      "Pick a preferred slot between 8:00 AM and 9:00 PM for either home service or our Delhi NCR centre.",
  },
  {
    step: "03",
    title: "Confirm Booking",
    description:
      "Submit your request and receive a booking reference immediately with direct WhatsApp or email confirmation.",
  },
  {
    step: "04",
    title: "Receive Service",
    description:
      "Arrive at our tranquil centre or welcome our specialist at home with sanitized linens and oils.",
  },
] as const;

export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: "tm-1",
    name: "Rohan Sharma",
    designation: "Founder & Operations Lead",
    department: "Leadership",
    bio: "Oversees service quality standards, Delhi NCR expansion, and corporate wellness partnerships.",
    initials: "RS",
    linkedin: "https://www.linkedin.com",
  },
  {
    id: "tm-2",
    name: "Priya Nair",
    designation: "Co-Founder & Client Experience Head",
    department: "Leadership",
    bio: "Designs customer care protocols, therapist onboarding, and hygiene compliance checklists.",
    initials: "PN",
    linkedin: "https://www.linkedin.com",
  },
  {
    id: "tm-3",
    name: "Ananya Verma",
    designation: "Lead Wellness Therapist (Swedish & Aromatherapy)",
    department: "Wellness Therapy",
    bio: "Specializes in relaxation therapy, essential oil blending, and gentle postural release.",
    initials: "AV",
    linkedin: "https://www.linkedin.com",
  },
  {
    id: "tm-4",
    name: "Vikram Chauhan",
    designation: "Senior Deep Tissue Specialist",
    department: "Wellness Therapy",
    bio: "Focuses on myofascial release, upper-back stiffness, and athletic muscle recovery.",
    initials: "VC",
    linkedin: "https://www.linkedin.com",
  },
  {
    id: "tm-5",
    name: "Meera Krishnan",
    designation: "Wellness Therapist (Head & Reflexology)",
    department: "Wellness Therapy",
    bio: "Trained in therapeutic scalp relaxation and lower-limb reflexology routines.",
    initials: "MK",
  },
  {
    id: "tm-6",
    name: "Arjun Malhotra",
    designation: "Wellness Therapist (Home & Corporate Care)",
    department: "Wellness Therapy",
    bio: "Delivers punctual home visits across South Delhi and Gurugram with full portable hygiene kits.",
    initials: "AM",
  },
  {
    id: "tm-7",
    name: "Kavita Rawat",
    designation: "Wellness Therapist & Hygiene Lead",
    department: "Wellness Therapy",
    bio: "Leads equipment sterilization audits and linen quality assurance at our Connaught Place centre.",
    initials: "KR",
  },
  {
    id: "tm-8",
    name: "Siddharth Joshi",
    designation: "Centre Coordinator",
    department: "Operations & Support",
    bio: "Manages daily reception, client arrivals, and appointment scheduling across Delhi NCR.",
    initials: "SJ",
    linkedin: "https://www.linkedin.com",
  },
  {
    id: "tm-9",
    name: "Neha Kulkarni",
    designation: "Customer Support & Booking Specialist",
    department: "Operations & Support",
    bio: "Coordinates client enquiries, rescheduling requests, and corporate programme logistics.",
    initials: "NK",
    linkedin: "https://www.linkedin.com",
  },
  {
    id: "tm-10",
    name: "Devansh Gupta",
    designation: "Technology & Product Lead",
    department: "Technology & Growth",
    bio: "Leads web systems, digital operations tooling, and university engineering mentorship.",
    initials: "DG",
    linkedin: "https://www.linkedin.com",
  },
  {
    id: "tm-11",
    name: "Ishita Bansal",
    designation: "Brand & Analytics Coordinator",
    department: "Technology & Growth",
    bio: "Handles brand communications, campus outreach coordination, and service demand insights.",
    initials: "IB",
    linkedin: "https://www.linkedin.com",
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "gal-1",
    title: "Delhi NCR Sanctuary Lounge",
    category: "Premises & Reception",
    caption: "Warm ivory walls, dark forest green seating, and quiet natural light at our reception lounge.",
    image: "/images/hero-wellness.jpg",
  },
  {
    id: "gal-2",
    title: "Swedish & Full-Body Therapy Suite",
    category: "Service Rooms",
    caption: "Private treatment suite dressed in crisp organic cotton linens with ambient sconce lighting.",
    image: "/images/service-swedish.jpg",
  },
  {
    id: "gal-3",
    title: "Deep Tissue & Recovery Room",
    category: "Service Rooms",
    caption: "Acoustic-insulated room featuring ergonomic heated tables and warm oak storage.",
    image: "/images/service-deep-tissue.jpg",
  },
  {
    id: "gal-4",
    title: "Botanical Apothecary & Oils",
    category: "Equipment & Apothecary",
    caption: "Sealed amber glass essential oil blends prepared fresh before every aromatherapy session.",
    image: "/images/service-aromatherapy.jpg",
  },
  {
    id: "gal-5",
    title: "Ayurvedic Head Therapy Corner",
    category: "Equipment & Apothecary",
    caption: "Hammered brass bowls, herbal infusions, and calm lighting for 30-minute head massage sessions.",
    image: "/images/service-head.jpg",
  },
  {
    id: "gal-6",
    title: "Reflexology & Warm Towel Prep",
    category: "Equipment & Apothecary",
    caption: "Travertine foot basin and freshly steamed ivory towels maintained under strict hygiene standards.",
    image: "/images/service-foot.jpg",
  },
  {
    id: "gal-7",
    title: "Corporate Wellness Breakout Setup",
    category: "Premises & Reception",
    caption: "Calm workspace-ready lounge designed for Delhi NCR corporate wellness days.",
    image: "/images/service-corporate.jpg",
  },
  {
    id: "gal-8",
    title: "RSP Team Briefing & Training",
    category: "Team & Training",
    caption: "Regular hygiene walkthroughs, client hospitality briefings, and cross-team alignment.",
    image: "/images/team-rsp.jpg",
  },
];

export const INTERNSHIP_ROLES: JobRole[] = [
  {
    id: "sde-intern",
    title: "SDE Intern",
    department: "Engineering",
    type: "Internship",
    duration: "3 months",
    location: "Delhi NCR / Hybrid",
    summary:
      "Build responsive web experiences, internal booking workflows, and static/edge web tooling alongside our product lead.",
    skills: ["TypeScript", "Next.js", "Tailwind CSS", "Git"],
  },
  {
    id: "data-analyst-intern",
    title: "Data Analyst Intern",
    department: "Analytics",
    type: "Internship",
    duration: "3 months",
    location: "Delhi NCR / Hybrid",
    summary:
      "Analyze appointment demand patterns, neighbourhood utilization across Delhi NCR, and service feedback trends.",
    skills: ["SQL", "Excel / Sheets", "Python", "Data Visualization"],
  },
  {
    id: "ui-ux-intern",
    title: "UI/UX Intern",
    department: "Design",
    type: "Internship",
    duration: "3 months",
    location: "Delhi NCR / Hybrid",
    summary:
      "Refine booking flows, service discovery layouts, and digital brand collateral for customers and corporate clients.",
    skills: ["Figma", "Design Systems", "User Research", "Prototyping"],
  },
  {
    id: "digital-marketing-intern",
    title: "Digital Marketing Intern",
    department: "Marketing",
    type: "Internship",
    duration: "3 months",
    location: "Delhi NCR / Hybrid",
    summary:
      "Support local SEO, corporate outreach assets, Instagram editorial storytelling, and campaign analytics.",
    skills: ["Content Strategy", "SEO Basics", "Social Media", "Analytics"],
  },
];

export const FULLTIME_ROLES: JobRole[] = [
  {
    id: "wellness-therapist",
    title: "Certified Wellness Therapist",
    department: "Wellness Therapy",
    type: "Full-Time",
    duration: "Full-Time",
    location: "Delhi NCR (Centre & Home Visits)",
    summary:
      "Deliver Swedish, Deep Tissue, Head, Foot, and Aromatherapy treatments with strong professionalism and hygiene discipline.",
    skills: ["Massage Therapy Certification", "Client Hospitality", "Hygiene Standards"],
  },
  {
    id: "client-coordinator",
    title: "Client Operations Coordinator",
    department: "Operations & Support",
    type: "Full-Time",
    duration: "Full-Time",
    location: "Connaught Place, Delhi NCR",
    summary:
      "Manage client scheduling, therapist dispatch across Delhi NCR, and responsive support over phone and WhatsApp.",
    skills: ["Scheduling", "Customer Communication", "Operations"],
  },
];

export const SAMPLE_CERTIFICATES: Record<
  string,
  { holder: string; role: string; duration: string; issued: string; status: "Verified" }
> = {
  "RSP-CERT-2026-001": {
    holder: "Sample Verified Record",
    role: "SDE Intern — Engineering",
    duration: "3 Months (Pilot Cohort)",
    issued: "2026",
    status: "Verified",
  },
};

export const FAQS = [
  {
    category: "Bookings & Delivery",
    question: "Does RSP Wellness offer both home services and a wellness centre?",
    answer:
      "Yes. You can book appointments at our Connaught Place, Delhi NCR wellness centre or schedule a home visit across South Delhi, Central Delhi, Gurugram, and Noida.",
  },
  {
    category: "Bookings & Delivery",
    question: "What are your operating hours?",
    answer:
      "We operate seven days a week from 8:00 AM to 9:00 PM IST. Early morning and evening slots are available upon advance booking.",
  },
  {
    category: "Bookings & Delivery",
    question: "How does booking work on this website?",
    answer:
      "Choose your service, preferred mode (Home or Centre), date, and time on the Book Appointment page. You receive an instant booking reference and can send it directly via WhatsApp or email for immediate confirmation.",
  },
  {
    category: "Hygiene & Privacy",
    question: "What hygiene and safety standards do you follow?",
    answer:
      "Therapists carry sanitized tools, fresh laundered organic cotton linens, sealed single-use consumables, and cold-pressed botanical oils. Treatment suites at our centre are sanitized between every appointment.",
  },
  {
    category: "Hygiene & Privacy",
    question: "How is my privacy protected during home visits and bookings?",
    answer:
      "Client contact details and residential addresses are used strictly for coordinating the scheduled session and are never shared with third parties.",
  },
  {
    category: "Pricing & Corporate",
    question: "Are the listed service prices final and transparent?",
    answer:
      "Yes. Listed prices for Head Massage (₹399), Foot Massage (₹499), Swedish Massage (₹999), Aromatherapy (₹1,299), and Deep Tissue Massage (₹1,499) are clear upfront. Corporate Wellness packages are quoted based on headcount and frequency.",
  },
  {
    category: "Pricing & Corporate",
    question: "How can companies book Corporate Wellness sessions?",
    answer:
      "Select Corporate Wellness on our Booking or Contact page, share your office location in Delhi NCR and team size, and our operations lead will prepare a custom schedule.",
  },
  {
    category: "Careers & Internships",
    question: "Can university students apply for internships at RSP Wellness?",
    answer:
      "Yes. Our Careers page lists structured 3-month internships across Engineering, Analytics, Design, and Marketing, subject to active cohort openings and mentor availability.",
  },
];
