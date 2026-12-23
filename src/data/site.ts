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
  department:
    | "Leadership"
    | "Wellness Therapy"
    | "Operations & Support"
    | "Technology & Growth";
  bio: string;
  responsibility: string;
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
  jobId: string;
  slug?: string;
  title: string;
  department: string;
  type: "Internship" | "Full-Time";
  duration: string;
  mode: string;
  location: string;
  stipend: string;
  eligibility: string;
  workingHours: string;
  deadline: string;
  status: "Open" | "Upcoming Cohort";
  mentorDepartment: string;
  summary: string;
  responsibilities: string[];
  skills: string[];
  selectionProcess: string[];
}

export interface TechProject {
  name: string;
  purpose: string;
  status: "Live" | "In Development" | "Planned";
  summary: string;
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
  serviceAreas: ["South Delhi", "Central Delhi", "Gurugram", "Noida"],
  businessModel: "Home Services & Physical Wellness Centre",
  phone: "+91 98110 45200",
  whatsappNumber: "919811045200",
  email: "contact@rspwellness.in",
  hrEmail: "contact@rspwellness.in",
  domain: "rspwellness.in",
  operatingHours: "Mon – Sun: 8:00 AM – 9:00 PM IST",
  linkedin: "https://www.linkedin.com",
  instagram: "https://www.instagram.com",
};

export const COMPANY_HIGHLIGHTS = [
  { label: "Team Members", value: "10–12 Specialists" },
  { label: "Founded", value: "2026" },
  { label: "Headquarters", value: "Delhi NCR" },
  { label: "Services", value: "6 Core Offerings" },
  { label: "Operating Areas", value: "South/Central Delhi, Gurugram & Noida" },
  { label: "Business Hours", value: "8:00 AM – 9:00 PM IST" },
] as const;

export const CORE_VALUES = [
  {
    title: "Integrity",
    description: "Honest pricing, genuine claims, and zero hidden charges or inflated metrics.",
  },
  {
    title: "Customer Privacy",
    description: "Strict confidentiality for home visits, client contacts, and private centre sessions.",
  },
  {
    title: "Professionalism",
    description: "Punctual arrivals, respectful conduct, and consistent clinical hygiene standards.",
  },
  {
    title: "Accountability",
    description: "Clear ownership from initial appointment request through post-session follow-up.",
  },
  {
    title: "Innovation",
    description: "Thoughtful static web tools and structured analytics that support better service care.",
  },
  {
    title: "Respect",
    description: "Dignified treatment of every client, therapist, student intern, and campus partner.",
  },
  {
    title: "Continuous Learning",
    description: "Regular therapist hygiene refreshers alongside engineering and analytics mentorship.",
  },
] as const;

export const COMPANY_MILESTONES = [
  {
    phase: "Phase 1 • Concept",
    title: "Business Idea & Service Standards Defined",
    detail: "Mapped hygiene checklists, pricing clarity, and dual home/centre delivery for Delhi NCR.",
  },
  {
    phase: "Phase 2 • Team",
    title: "Founding 10–12 Member Team Formed",
    detail: "Brought together certified wellness therapists, operations coordinators, and product leads.",
  },
  {
    phase: "Phase 3 • Digital",
    title: "Static Web Architecture Built",
    detail: "Launched fast, low-footprint Next.js static platform for service discovery and outreach.",
  },
  {
    phase: "Phase 4 • Operations",
    title: "Service Operations & Internship Readiness",
    detail: "Preparing structured Delhi NCR sessions alongside documented student internship tracks.",
  },
] as const;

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
    title: "Professional Service Delivery",
    description:
      "Every therapist is vetted for technique, conduct, and clear client communication before joining our active roster.",
    icon: "ShieldCheck",
  },
  {
    title: "Transparent Pricing",
    description:
      "Clear upfront rates with no surprise surcharges—you know the exact duration and price before requesting a slot.",
    icon: "BadgeIndianRupee",
  },
  {
    title: "Convenient Appointments",
    description:
      "Select your treatment, choose home or centre, pick a preferred slot, and send your request via WhatsApp or email.",
    icon: "CalendarCheck",
  },
  {
    title: "Hygiene and Cleanliness",
    description:
      "Sanitized equipment, fresh laundered cotton linens, sealed botanical oils, and strict single-use consumables.",
    icon: "Sparkles",
  },
  {
    title: "Customer Privacy",
    description:
      "Discreet home visits, private treatment suites, and respectful data handling across every interaction.",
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
    title: "Explore Services",
    description:
      "Choose from our curated therapies or corporate packages based on duration and comfort preference.",
  },
  {
    step: "02",
    title: "Request Appointment",
    description:
      "Pick a preferred date and slot between 8:00 AM and 9:00 PM for home service or our Delhi NCR centre.",
  },
  {
    step: "03",
    title: "Confirm with Our Desk",
    description:
      "Send your request via WhatsApp or email so our coordinator confirms therapist and suite availability.",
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
    responsibility: "Operations strategy, quality compliance, and campus partnership oversight.",
    initials: "RS",
    linkedin: "https://www.linkedin.com",
  },
  {
    id: "tm-2",
    name: "Priya Nair",
    designation: "Co-Founder & Client Experience Head",
    department: "Leadership",
    bio: "Designs customer care protocols, therapist onboarding, and hygiene compliance checklists.",
    responsibility: "Client hospitality standards and therapist training audits.",
    initials: "PN",
    linkedin: "https://www.linkedin.com",
  },
  {
    id: "tm-3",
    name: "Ananya Verma",
    designation: "Lead Wellness Therapist",
    department: "Wellness Therapy",
    bio: "Specializes in Swedish relaxation therapy, essential oil blending, and gentle postural release.",
    responsibility: "Full-body relaxation sessions and aromatherapy blend preparation.",
    initials: "AV",
    linkedin: "https://www.linkedin.com",
  },
  {
    id: "tm-4",
    name: "Vikram Chauhan",
    designation: "Senior Deep Tissue Specialist",
    department: "Wellness Therapy",
    bio: "Focuses on myofascial release, upper-back stiffness, and athletic muscle recovery.",
    responsibility: "Deep tissue therapy and ergonomic posture recovery sessions.",
    initials: "VC",
    linkedin: "https://www.linkedin.com",
  },
  {
    id: "tm-5",
    name: "Meera Krishnan",
    designation: "Wellness Therapist",
    department: "Wellness Therapy",
    bio: "Trained in therapeutic scalp relaxation and lower-limb reflexology routines.",
    responsibility: "30-minute head massage and foot reflexology delivery.",
    initials: "MK",
  },
  {
    id: "tm-6",
    name: "Arjun Malhotra",
    designation: "Wellness Therapist (Home & Corporate)",
    department: "Wellness Therapy",
    bio: "Delivers punctual home visits across South Delhi and Gurugram with full portable hygiene kits.",
    responsibility: "Residential appointments and corporate on-site wellness days.",
    initials: "AM",
  },
  {
    id: "tm-7",
    name: "Kavita Rawat",
    designation: "Wellness Therapist & Hygiene Lead",
    department: "Wellness Therapy",
    bio: "Leads equipment sterilization audits and linen quality assurance at our Connaught Place centre.",
    responsibility: "Suite sanitization protocols and therapist hygiene checks.",
    initials: "KR",
  },
  {
    id: "tm-8",
    name: "Siddharth Joshi",
    designation: "Centre Operations Coordinator",
    department: "Operations & Support",
    bio: "Manages daily reception, client arrivals, and appointment scheduling across Delhi NCR.",
    responsibility: "Centre scheduling, dispatch coordination, and reception hospitality.",
    initials: "SJ",
    linkedin: "https://www.linkedin.com",
  },
  {
    id: "tm-9",
    name: "Neha Kulkarni",
    designation: "Customer Support & HR Coordinator",
    department: "Operations & Support",
    bio: "Coordinates client enquiries, rescheduling requests, and applicant communications.",
    responsibility: "Client support desk and HR interview scheduling.",
    initials: "NK",
    linkedin: "https://www.linkedin.com",
  },
  {
    id: "tm-10",
    name: "Devansh Gupta",
    designation: "Software Development Lead",
    department: "Technology & Growth",
    bio: "Leads static web systems, internal operations tooling, and engineering student mentorship.",
    responsibility: "Frontend architecture, static security hardening, and SDE mentorship.",
    initials: "DG",
    linkedin: "https://www.linkedin.com",
  },
  {
    id: "tm-11",
    name: "Ishita Bansal",
    designation: "Data Analytics & Brand Coordinator",
    department: "Technology & Growth",
    bio: "Handles brand communications, campus outreach coordination, and operational demand insights.",
    responsibility: "Service analytics reporting and university placement outreach.",
    initials: "IB",
    linkedin: "https://www.linkedin.com",
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "gal-1",
    title: "Delhi NCR Sanctuary Lounge",
    category: "Premises & Reception",
    caption:
      "Warm ivory walls, dark forest green seating, and quiet natural light at our reception lounge.",
    image: "/images/hero-wellness.jpg",
  },
  {
    id: "gal-2",
    title: "Swedish & Full-Body Therapy Suite",
    category: "Service Rooms",
    caption:
      "Private treatment suite dressed in crisp organic cotton linens with ambient sconce lighting.",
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
    caption:
      "Sealed amber glass essential oil blends prepared fresh before every aromatherapy session.",
    image: "/images/service-aromatherapy.jpg",
  },
  {
    id: "gal-5",
    title: "Ayurvedic Head Therapy Corner",
    category: "Equipment & Apothecary",
    caption:
      "Hammered brass bowls, herbal infusions, and calm lighting for 30-minute head massage sessions.",
    image: "/images/service-head.jpg",
  },
  {
    id: "gal-6",
    title: "Reflexology & Warm Towel Prep",
    category: "Equipment & Apothecary",
    caption:
      "Travertine foot basin and freshly steamed ivory towels maintained under strict hygiene standards.",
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
    caption:
      "Regular hygiene walkthroughs, client hospitality briefings, and cross-team alignment.",
    image: "/images/team-rsp.jpg",
  },
];

export const TECHNOLOGY_PROJECTS: TechProject[] = [
  {
    name: "Digital Service Platform",
    purpose: "Service discovery and customer information",
    status: "Live",
    summary:
      "Static Next.js web platform engineered for speed, accessibility, zero server attack surface, and transparent service discovery.",
  },
  {
    name: "Appointment Management System",
    purpose: "Scheduling and availability",
    status: "In Development",
    summary:
      "Internal workflow to track preferred client slots, home-visit zones across Delhi NCR, and centre room utilization.",
  },
  {
    name: "Business Analytics Dashboard",
    purpose: "Revenue and operational reporting",
    status: "In Development",
    summary:
      "Operational reporting model analyzing service popularity, peak slot hours, and corporate programme engagement.",
  },
  {
    name: "Customer Feedback Analytics",
    purpose: "Understanding service quality",
    status: "Planned",
    summary:
      "Structured post-session quality tracking to monitor hygiene ratings, therapist punctuality, and comfort scores.",
  },
  {
    name: "Resource Allocation System",
    purpose: "Staff scheduling",
    status: "Planned",
    summary:
      "Dispatch assistance matching therapist specialties and travel radius across South Delhi, Gurugram, and Noida.",
  },
  {
    name: "Demand Forecasting",
    purpose: "Understanding future service demand",
    status: "Planned",
    summary:
      "Time-series analysis to anticipate weekend, seasonal, and corporate wellness demand peaks.",
  },
  {
    name: "Recruitment Management",
    purpose: "Streamlining hiring",
    status: "In Development",
    summary:
      "Structured screening workflows connected with external application portals for campus and therapist hiring.",
  },
  {
    name: "Customer Support Automation",
    purpose: "Improving response times",
    status: "Planned",
    summary:
      "Guided pre-booking triage and FAQ assistance to help clients select suitable therapies quickly.",
  },
];

export const TECH_STACK = [
  "Next.js",
  "React.js",
  "TypeScript",
  "Tailwind CSS",
  "Python",
  "PostgreSQL (Internal)",
  "Power BI",
  "GitHub",
  "Cloudflare Pages",
] as const;

export const INTERNSHIP_ROLES: JobRole[] = [
  {
    id: "sde-intern",
    jobId: "RSP-INT-SDE-2026",
    slug: "software-development-intern",
    title: "Software Development Intern (SDE Intern)",
    department: "Engineering",
    type: "Internship",
    duration: "3 months",
    mode: "Hybrid (Delhi NCR) / Remote",
    location: "Delhi NCR / Hybrid",
    stipend: "As per confirmed cohort budget",
    eligibility: "B.Tech / B.E. / BCA / MCA (2026, 2027, 2028 batches)",
    workingHours: "Flexible 20–30 hrs/week (Academic-friendly)",
    deadline: "Rolling cohort review",
    status: "Open",
    mentorDepartment: "Technology & Growth (Software Development Lead)",
    summary:
      "Build responsive web experiences, static frontend components, internal scheduling tools, and clean TypeScript interfaces.",
    responsibilities: [
      "Develop accessible, mobile-first Next.js and TypeScript UI components.",
      "Collaborate on internal appointment and operations workflow prototypes.",
      "Maintain static security best practices, Lighthouse performance, and clean Git workflows.",
      "Participate in weekly code reviews and sprint planning with the product lead.",
    ],
    skills: ["TypeScript", "React / Next.js", "Tailwind CSS", "Git & GitHub"],
    selectionProcess: [
      "External application & GitHub/portfolio screening",
      "15-minute introductory call",
      "Focused frontend/engineering assignment",
      "Final mentorship alignment & offer",
    ],
  },
  {
    id: "data-analyst-intern",
    jobId: "RSP-INT-DA-2026",
    slug: "data-analyst-intern",
    title: "Data Analyst Intern",
    department: "Analytics",
    type: "Internship",
    duration: "3 months",
    mode: "Hybrid (Delhi NCR) / Remote",
    location: "Delhi NCR / Hybrid",
    stipend: "As per confirmed cohort budget",
    eligibility: "B.Tech / B.Sc / BBA / MBA / Economics or Data Science students",
    workingHours: "Flexible 20–30 hrs/week (Academic-friendly)",
    deadline: "Rolling cohort review",
    status: "Open",
    mentorDepartment: "Technology & Growth (Data Analytics Lead)",
    summary:
      "Analyze appointment demand patterns, neighbourhood utilization across Delhi NCR, and service quality metrics.",
    responsibilities: [
      "Clean and structure operational datasets covering bookings, zones, and time slots.",
      "Build weekly KPI dashboards in SQL, Python, or Power BI for leadership review.",
      "Support demand forecasting models for weekend and corporate wellness scheduling.",
      "Document clear data definitions and reporting templates.",
    ],
    skills: ["SQL", "Python / Pandas", "Excel / Sheets", "Power BI or Visualization"],
    selectionProcess: [
      "External application & project screening",
      "15-minute introductory call",
      "Practical data cleaning & insight task",
      "Final mentorship alignment & offer",
    ],
  },
  {
    id: "ui-ux-intern",
    jobId: "RSP-INT-UX-2026",
    title: "UI/UX Intern",
    department: "Design",
    type: "Internship",
    duration: "3 months",
    mode: "Hybrid (Delhi NCR) / Remote",
    location: "Delhi NCR / Hybrid",
    stipend: "As per confirmed cohort budget",
    eligibility: "Design / Engineering / Visual Communication students",
    workingHours: "Flexible 20–25 hrs/week",
    deadline: "Cohort-based",
    status: "Upcoming Cohort",
    mentorDepartment: "Technology & Growth",
    summary:
      "Refine service discovery layouts, accessible appointment flows, and brand collateral for clients and corporates.",
    responsibilities: [
      "Design mobile-first Figma prototypes matching the RSP Wellness design system.",
      "Conduct usability walkthroughs across booking and careers journeys.",
    ],
    skills: ["Figma", "Design Systems", "User Research", "Accessibility"],
    selectionProcess: [
      "Portfolio review",
      "Introductory call",
      "Design critique exercise",
    ],
  },
  {
    id: "digital-marketing-intern",
    jobId: "RSP-INT-MKT-2026",
    title: "Digital Marketing Intern",
    department: "Marketing",
    type: "Internship",
    duration: "3 months",
    mode: "Hybrid (Delhi NCR)",
    location: "Delhi NCR / Hybrid",
    stipend: "As per confirmed cohort budget",
    eligibility: "BBA / MBA / Mass Communication / Marketing students",
    workingHours: "Flexible 20–25 hrs/week",
    deadline: "Cohort-based",
    status: "Upcoming Cohort",
    mentorDepartment: "Technology & Growth",
    summary:
      "Support local SEO, corporate outreach decks, editorial social storytelling, and campaign performance reporting.",
    responsibilities: [
      "Draft editorial copy for wellness education and Delhi NCR corporate outreach.",
      "Track organic search keywords and campaign referral metrics.",
    ],
    skills: ["Content Strategy", "SEO Basics", "Social Media", "Analytics"],
    selectionProcess: [
      "Application screening",
      "Introductory call",
      "Short content/SEO assignment",
    ],
  },
];

export const FULLTIME_ROLES: JobRole[] = [
  {
    id: "wellness-therapist",
    jobId: "RSP-FT-WT-2026",
    title: "Certified Wellness Therapist",
    department: "Wellness Therapy",
    type: "Full-Time",
    duration: "Full-Time",
    mode: "On-Site (Delhi NCR Centre & Home Visits)",
    location: "Delhi NCR (Connaught Place & Home Visits)",
    stipend: "Competitive fixed + session incentives",
    eligibility: "Recognized spa/massage therapy certification & clean conduct record",
    workingHours: "Shift-based (8:00 AM – 9:00 PM window, 1 weekly off)",
    deadline: "Open",
    status: "Open",
    mentorDepartment: "Wellness Therapy (Hygiene & Client Experience Head)",
    summary:
      "Deliver Swedish, Deep Tissue, Head, Foot, and Aromatherapy treatments with strong professionalism and hygiene discipline.",
    responsibilities: [
      "Deliver calm, punctual therapy sessions at our centre or client residences.",
      "Follow RSP Wellness hygiene, sanitization, and fresh-linen protocols strictly.",
    ],
    skills: ["Massage Therapy Certification", "Client Hospitality", "Hygiene Standards"],
    selectionProcess: [
      "Credential & reference verification",
      "In-person practical assessment",
      "Hygiene onboarding",
    ],
  },
  {
    id: "client-coordinator",
    jobId: "RSP-FT-OPS-2026",
    title: "Client Operations Coordinator",
    department: "Operations & Support",
    type: "Full-Time",
    duration: "Full-Time",
    mode: "On-Site (Connaught Place, New Delhi)",
    location: "Connaught Place, Delhi NCR",
    stipend: "Competitive monthly compensation",
    eligibility: "Graduate with strong communication & scheduling skills",
    workingHours: "Full-Time shift within 8:00 AM – 9:00 PM IST",
    deadline: "Open",
    status: "Open",
    mentorDepartment: "Operations & Support",
    summary:
      "Manage client scheduling, therapist dispatch across Delhi NCR, and responsive support over phone and WhatsApp.",
    responsibilities: [
      "Confirm appointment requests and coordinate punctual therapist schedules.",
      "Maintain calm, responsive communication with individual and corporate clients.",
    ],
    skills: ["Scheduling", "Customer Communication", "Operations"],
    selectionProcess: [
      "Application review",
      "Operations & communication interview",
    ],
  },
];

export const FAQS = [
  {
    category: "Bookings & Delivery",
    question: "Does RSP Wellness offer both home services and a wellness centre?",
    answer:
      "Yes. You can request appointments at our Connaught Place, Delhi NCR wellness centre or schedule a home visit across South Delhi, Central Delhi, Gurugram, and Noida.",
  },
  {
    category: "Bookings & Delivery",
    question: "What are your operating hours?",
    answer:
      "We operate seven days a week from 8:00 AM to 9:00 PM IST. Early morning and evening slots are available upon advance request.",
  },
  {
    category: "Bookings & Delivery",
    question: "How does appointment requesting work on this static website?",
    answer:
      "Choose your service, preferred mode (Home or Centre), date, and time on the Book Appointment page. You generate a request reference and send it directly via WhatsApp or email so our coordinator confirms final availability.",
  },
  {
    category: "Hygiene & Privacy",
    question: "What hygiene and safety standards do you follow?",
    answer:
      "Therapists carry sanitized tools, fresh laundered organic cotton linens, sealed single-use consumables, and cold-pressed botanical oils. Treatment suites at our centre are sanitized between every appointment.",
  },
  {
    category: "Hygiene & Privacy",
    question: "How is my privacy protected during home visits and enquiries?",
    answer:
      "This static website stores no personal database online. Contact details and addresses shared via WhatsApp or email are used strictly to coordinate your scheduled session.",
  },
  {
    category: "Pricing & Corporate",
    question: "Are the listed service prices final and transparent?",
    answer:
      "Yes. Listed prices for Head Massage (₹399), Foot Massage (₹499), Swedish Massage (₹999), Aromatherapy (₹1,299), and Deep Tissue Massage (₹1,499) are clear upfront. Corporate Wellness packages are quoted based on headcount and frequency.",
  },
  {
    category: "Careers & Recruitment",
    question: "Does RSP Wellness charge any fee for internships or job applications?",
    answer:
      "No. RSP Wellness never charges any application, interview, registration, or security deposit fees. Always verify recruitment messages against our official email contact@rspwellness.in.",
  },
  {
    category: "Careers & Recruitment",
    question: "Why is a wellness company hiring SDE and Data Analyst interns?",
    answer:
      "We build internal digital workflows for service discovery, Delhi NCR scheduling, therapist dispatch, and demand analytics. See our Technology at RSP page for project details.",
  },
];
