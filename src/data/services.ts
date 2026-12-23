export interface ServiceItem {
  slug: string;
  name: string;
  duration: string;
  price: string;
  image: string;
  imageAlt: string;
  shortDescription: string;
  fullDescription: string;
  benefits: string[];
  deliveryModes: ("Home Service" | "Wellness Centre" | "Corporate On-Site")[];
  idealFor: string;
}

export const SERVICES: ServiceItem[] = [
  {
    slug: "head-massage",
    name: "Head Massage",
    duration: "30 min",
    price: "₹399 (Indicative)",
    image: "/images/services/head-massage.webp",
    imageAlt: "Illustrative calm head massage preparation setup with warm linen and herbal oil bowl",
    shortDescription:
      "Focused scalp, neck, and temple relaxation designed to ease screen fatigue and everyday mental tension.",
    fullDescription:
      "Tailored for working professionals and individuals experiencing headaches, upper-neck stiffness, or prolonged screen time. Sessions use rhythmic cranial and shoulder techniques with optional warmed herbal oils.",
    benefits: [
      "Eases forehead, temple, and neck tension",
      "Encourages mental calm and restful focus",
      "Available for home visits and centre appointments",
    ],
    deliveryModes: ["Home Service", "Wellness Centre"],
    idealFor: "Working professionals, students, and daily tension relief",
  },
  {
    slug: "foot-massage",
    name: "Foot Massage",
    duration: "30 min",
    price: "₹499 (Indicative)",
    image: "/images/services/foot-massage.webp",
    imageAlt: "Illustrative foot massage setup with warm organic towels and stone foot basin",
    shortDescription:
      "Restorative lower-leg and foot relaxation with warm towel preparation to relieve tired feet.",
    fullDescription:
      "Starting with warm towel cleansing, this 30-minute session focuses on the arches, heels, ankles, and calves to comfort fatigued muscles after commuting, standing, or travel.",
    benefits: [
      "Comforts sore arches, heels, and calves",
      "Supports post-commute and post-travel relaxation",
      "Prepared with fresh linens and hygienic single-use kits",
    ],
    deliveryModes: ["Home Service", "Wellness Centre"],
    idealFor: "Commuters, travellers, and end-of-day recovery",
  },
  {
    slug: "swedish-massage",
    name: "Swedish Massage",
    duration: "60 min",
    price: "₹999 (Indicative)",
    image: "/images/services/swedish-massage.webp",
    imageAlt: "Illustrative tranquil Swedish massage treatment table in ivory and forest green linen",
    shortDescription:
      "Classic full-body relaxation massage using flowing, gentle-to-moderate strokes to calm muscle stiffness.",
    fullDescription:
      "A unhurried 60-minute relaxation experience combining long gliding strokes and rhythmic kneading in a calm environment—delivered either at our centre or set up comfortably at your residence.",
    benefits: [
      "Helps ease everyday muscular tension",
      "Customizable light to moderate pressure",
      "Includes clean carrier oil preparation",
    ],
    deliveryModes: ["Home Service", "Wellness Centre"],
    idealFor: "Full-body relaxation and stress recovery",
  },
  {
    slug: "deep-tissue-massage",
    name: "Deep Tissue Massage",
    duration: "60 min",
    price: "₹1,499 (Indicative)",
    image: "/images/services/deep-tissue-massage.webp",
    imageAlt: "Illustrative minimalist therapy suite prepared for deep tissue massage",
    shortDescription:
      "Targeted muscular therapy concentrating on stubborn knots, back tightness, and postural strain.",
    fullDescription:
      "Designed for deeper muscular tension from desk posture or physical training. Slow, deliberate pressure is applied across shoulders, upper back, and lower back with regular comfort check-ins.",
    benefits: [
      "Addresses persistent knots in shoulders and lumbar regions",
      "Supports mobility and postural ease",
      "Pace adjusted continuously to client comfort",
    ],
    deliveryModes: ["Home Service", "Wellness Centre"],
    idealFor: "Desk-posture strain and active recovery",
  },
  {
    slug: "aromatherapy",
    name: "Aromatherapy",
    duration: "60 min",
    price: "₹1,299 (Indicative)",
    image: "/images/services/aromatherapy.webp",
    imageAlt: "Illustrative botanical essential oil bottles, eucalyptus, and lavender on ivory stone tray",
    shortDescription:
      "Sensory full-body massage pairing curated botanical oil blends with soothing rhythmic touch.",
    fullDescription:
      "A 60-minute restorative ritual combining gentle inhalation calm with unhurried full-body strokes using carefully selected botanical oil infusions.",
    benefits: [
      "Botanical oil blends selected for relaxation",
      "Gentle pressure suited to sensory unwind",
      "Calming pace ideal for evening recovery",
    ],
    deliveryModes: ["Home Service", "Wellness Centre"],
    idealFor: "Deep relaxation and evening unwind",
  },
  {
    slug: "corporate-wellness",
    name: "Corporate Wellness",
    duration: "Custom",
    price: "Enquire",
    image: "/images/services/corporate-wellness.webp",
    imageAlt: "Illustrative modern corporate wellness breakout lounge with warm wood and green seating",
    shortDescription:
      "Tailored workplace wellness sessions and team relaxation programmes for organizations in Delhi NCR.",
    fullDescription:
      "Coordinate structured on-site desk-relief sessions or corporate wellness days for teams across Delhi NCR, scoped around headcount, session duration, and workplace schedule.",
    benefits: [
      "Custom half-day, full-day, or recurring schedules",
      "Dedicated coordination with minimal workplace disruption",
      "Custom scope and pricing provided on enquiry",
    ],
    deliveryModes: ["Corporate On-Site", "Wellness Centre"],
    idealFor: "Corporate HR teams, offices, and leadership retreats",
  },
];

export function getServiceBySlug(slug: string): ServiceItem | undefined {
  return SERVICES.find((s) => s.slug === slug);
}
