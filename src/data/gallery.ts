export interface GalleryItem {
  id: string;
  title: string;
  category:
    | "Service Ambience (Illustrative)"
    | "Premises & Reception"
    | "Team & Activities";
  caption: string;
  image: string;
  isIllustrative: boolean;
}

/**
 * Illustrative wellness & service ambience imagery.
 * Real photographs of RSP Wellness premises, team, and training sessions should be
 * added under "Premises & Reception" or "Team & Activities" after removing EXIF metadata.
 */
export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "gal-1",
    title: "Calm Wellness Lounge Aesthetic",
    category: "Service Ambience (Illustrative)",
    caption:
      "Illustrative sanctuary palette combining warm ivory surfaces, deep forest green, and natural light.",
    image: "/images/hero/sanctuary.webp",
    isIllustrative: true,
  },
  {
    id: "gal-2",
    title: "Swedish Massage Linen Preparation",
    category: "Service Ambience (Illustrative)",
    caption:
      "Illustrative full-body relaxation suite aesthetic featuring crisp cotton linens.",
    image: "/images/services/swedish-massage.webp",
    isIllustrative: true,
  },
  {
    id: "gal-3",
    title: "Deep Tissue Treatment Suite",
    category: "Service Ambience (Illustrative)",
    caption:
      "Illustrative calm therapy room layout designed for unhurried muscular recovery.",
    image: "/images/services/deep-tissue-massage.webp",
    isIllustrative: true,
  },
  {
    id: "gal-4",
    title: "Botanical Aromatherapy Oils",
    category: "Service Ambience (Illustrative)",
    caption:
      "Illustrative botanical oil and eucalyptus preparation for sensory relaxation sessions.",
    image: "/images/services/aromatherapy.webp",
    isIllustrative: true,
  },
  {
    id: "gal-5",
    title: "Head Massage Preparation",
    category: "Service Ambience (Illustrative)",
    caption:
      "Illustrative quiet setup with brass vessel and warm linen for 30-minute head therapy.",
    image: "/images/services/head-massage.webp",
    isIllustrative: true,
  },
  {
    id: "gal-6",
    title: "Foot Reflexology & Warm Towels",
    category: "Service Ambience (Illustrative)",
    caption:
      "Illustrative natural stone basin and freshly rolled warm cotton towels.",
    image: "/images/services/foot-massage.webp",
    isIllustrative: true,
  },
  {
    id: "gal-7",
    title: "Corporate Wellness Breakout Concept",
    category: "Service Ambience (Illustrative)",
    caption:
      "Illustrative workplace wellness lounge concept for corporate teams in Delhi NCR.",
    image: "/images/services/corporate-wellness.webp",
    isIllustrative: true,
  },
];
