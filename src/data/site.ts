import type { CTA, NavItem } from "@/types";

export const site = {
  shortName: "NCFRMI",
  name: "National Commission for Refugees, Migrants and Internally Displaced Persons",
  description:
    "The federal agency for refugees and asylum seekers, returnees, migrants, stateless people and internally displaced persons in Nigeria.",
  alertMessage: "All NCFRMI services are free. Report anyone asking for money.",
  helpline: {
    number: "0800 000 0000",
    hours: "Monday to Friday, 8am to 5pm",
    languages: "English, French and Hausa",
  },
  contact: {
    address: ["Federal Secretariat, Shehu Shagari Way,", "Maitama, Abuja, Nigeria"],
    phone: "+234 000 000 0000",
    email: "info@ncfrmi.gov.ng",
  },
  languages: ["English", "Français", "Hausa"],
} as const;

export const reportFraudCta: CTA = { label: "report gov", href: "/#" };
export const getHelpCta: CTA = { label: "Get help now", href: "/get-help", variant: "primary" };

export const mainNav: NavItem[] = [
  { label: "Home", href: "/" },
  {
    label: "About Us",
    href: "/about",
    children: [
      { label: "Who we are", href: "/about" },
      { label: "Leadership", href: "/about/leadership" },
      { label: "Our mandate", href: "/about/mandate" },
      { label: "Offices", href: "/about/offices" },
    ],
  },
  {
    label: "Get help",
    href: "/get-help",
    children: [
      { label: "Refugees and asylum seekers", href: "/get-help/refugees" },
      { label: "Returnees and migrants", href: "/get-help/returnees" },
      { label: "Internally displaced persons", href: "/get-help/idps" },
      { label: "Stateless persons", href: "/get-help/stateless" },
    ],
  },
  {
    label: "Our work",
    href: "/our-work",
    children: [
      { label: "Durable solutions", href: "/our-work/durable-solutions" },
      { label: "Migration coordination", href: "/our-work/migration" },
      { label: "Protection & assistance", href: "/our-work/protection" },
      { label: "Livelihoods & skills", href: "/our-work/livelihoods" },
    ],
  },
  {
    label: "Data & Publications",
    href: "/publications",
    children: [
      { label: "Key figures", href: "/publications/data" },
      { label: "Reports", href: "/publications/reports" },
      { label: "Laws and policies", href: "/publications/laws" },
    ],
  },
  {
    label: "Newsroom",
    href: "/news",
    children: [
      { label: "Press releases", href: "/news/press" },
      { label: "Stories", href: "/news/stories" },
      { label: "Media contacts", href: "/news/media" },
    ],
  },
  {
    label: "Transparency",
    href: "/transparency",
    children: [
      { label: "Procurement", href: "/transparency/procurement" },
      { label: "Budget and spending", href: "/transparency/budget" },
      { label: "Freedom of Information", href: "/transparency/foi" },
    ],
  },
  { label: "Contact Us", href: "/contact" },
];
