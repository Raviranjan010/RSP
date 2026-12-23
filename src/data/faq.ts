export interface FaqItem {
  category: string;
  question: string;
  answer: string;
}

export const FAQS: FaqItem[] = [
  {
    category: "Services & Delivery",
    question: "Does RSP Wellness provide both home services and a wellness centre?",
    answer:
      "Yes. Our service model covers both residential appointments across Delhi NCR and our physical wellness centre.",
  },
  {
    category: "Appointments",
    question: "How do I enquire about an appointment?",
    answer:
      "Explore our Services page to pick a suitable treatment, then contact our team via official email (contact@rspwellness.in) with your preferred date, service, and Delhi NCR area so our desk can confirm availability.",
  },
  {
    category: "Hygiene & Privacy",
    question: "How do you maintain hygiene and client privacy?",
    answer:
      "We prioritize fresh linens, sanitized equipment, sealed oils, and respectful conduct. This public static website stores no personal database or user login accounts.",
  },
  {
    category: "Pricing & Corporate",
    question: "Are service prices transparent?",
    answer:
      "Indicative rates are shown upfront alongside each service duration. Corporate wellness programmes are scoped individually upon enquiry.",
  },
  {
    category: "Careers & Recruitment",
    question: "Does RSP Wellness charge any fee for internships or jobs?",
    answer:
      "No. RSP Wellness never charges candidates any application, registration, interview, or security deposit fees. Official hiring updates are shared exclusively through our verified channels.",
  },
  {
    category: "Careers & Recruitment",
    question: "Why does a wellness company work with software and analytics talent?",
    answer:
      "Technology supports service discovery, scheduling coordination, resource allocation, and operational reporting across our wellness business. Visit our Technology at RSP page to learn more.",
  },
];
