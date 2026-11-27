import type { FooterColumn, Link } from "@/types";

export const footerColumns: FooterColumn[] = [
  {
    title: "Get help",
    links: [
      { label: "Refugees and asylum seekers", href: "/get-help/refugees" },
      { label: "Returnees and migrants", href: "/get-help/returnees" },
      { label: "Internally displaced persons", href: "/get-help/idps" },
      { label: "Stateless persons", href: "/get-help/stateless" },
      { label: "FAQs", href: "/faqs" },
      { label: "Report fraud", href: "/report-fraud" },
    ],
  },
  {
    title: "The Commission",
    links: [
      { label: "Who we are", href: "/about" },
      { label: "Leadership", href: "/about/leadership" },
      { label: "Our work", href: "/our-work" },
      { label: "Key figures", href: "/publications/data" },
      { label: "Newsroom", href: "/news" },
      { label: "Careers", href: "/careers" },
    ],
  },
  {
    title: "Transparency",
    links: [
      { label: "Procurement and tenders", href: "/transparency/procurement" },
      { label: "Budget and spending", href: "/transparency/budget" },
      { label: "Freedom of Information requests", href: "/transparency/foi" },
      { label: "SERVICOM charter", href: "/transparency/servicom" },
    ],
  },
];

export const legalLinks: Link[] = [
  { label: "Privacy", href: "/privacy" },
  { label: "Accessibility", href: "/accessibility" },
  { label: "Terms of use", href: "/terms" },
];

export type SocialNetwork = "facebook" | "x" | "linkedin" | "instagram" | "youtube";

export const socialLinks: { network: SocialNetwork; label: string; href: string }[] = [
  { network: "linkedin", label: "LinkedIn", href: "#" },
  { network: "facebook", label: "Facebook", href: "#" },
  { network: "x", label: "X (Twitter)", href: "#" },
  { network: "instagram", label: "Instagram", href: "#" },
  { network: "youtube", label: "YouTube", href: "#" },
];
