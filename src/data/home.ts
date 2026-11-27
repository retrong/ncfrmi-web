import { Footprints, House, IdCard, Tent } from "lucide-react";
import type {
  AudienceOption,
  CTA,
  FeaturedPublication,
  NewsArticle,
  Partner,
  Publication,
  Stat,
  WorkArea,
} from "@/types";

/* ---------- Hero ---------- */
export const hero = {
  title:
    "Protecting refugees, supporting the displaced, and helping Nigerians return home with dignity.",
  subtitle:
    "We are the federal agency for refugees and asylum seekers, returnees, migrants, stateless people and internally displaced persons in Nigeria. Our services are free.",
  image: "/images/hero.jpg",
  imageAlt: "Commission staff with members of a displaced community",
  ctas: [
    { label: "Ask for Help", href: "/get-help", variant: "primary" },
    { label: "Latest News", href: "/news", variant: "outline-light" },
  ] satisfies CTA[],
};

/* ---------- Get help ---------- */
export const audiences: AudienceOption[] = [
  {
    title: "Refugee or asylum seeker",
    description: "Apply for asylum, get your documents and know your rights.",
    href: "/get-help/refugees",
    icon: "/images/user.svg",
  },
  {
    title: "Returnee or migrant",
    description: "Get support to come home safely and settle back in.",
    href: "/get-help/returnees",
    icon: "/images/house.svg",
  },
  {
    title: "Internally displaced",
    description: "Find support where you are now and help to rebuild.",
    href: "/get-help/idps",
    icon: "/images/camp.svg",
  },
  {
    title: "Stateless person",
    description: "Get help if no country recognises you as a citizen.",
    href: "/get-help/stateless",
    icon: "/images/card.svg",
  },
];

/* ---------- Leadership message ---------- */
export const leadershipMessage = {
  eyebrow: "A message from the Federal Commissioner",
  quote:
    "Everyone who comes to us deserves to be treated with dignity and to know their rights. This website will help you find the right service quickly, in your language, at no cost.",
  name: "Aliyu Tijani Ahmed",
  role: "Federal Commissioner and Chief Executive Officer, NCFRMI",
  image: "/images/representative.png",
  imageAlt: "Portrait of the Federal Commissioner",
  cta: { label: "Meet our leadership", href: "/about/leadership" } satisfies CTA,
};

/* ---------- Key figures ---------- */
export const keyFigures = {
  eyebrow: "Key figures",
  title: "The people we serve",
  subtitle: "Under the NCFRMI Act 2022, we lead Nigeria's response for people forced from their homes.",
  asOf: "As of October 2025",
  stats: [
    { value: "142,000+", label: "Refugees and asylum seekers in Nigeria, from 42 countries" },
    { value: "6.7 million+", label: "Internally displaced persons (IDPs) across Nigeria" },
    { value: "50,000+", label: "Nigerian migrants returned home since 2023" },
    { value: "7", label: "Locations with resettlement cities for displaced families" },
  ] satisfies Stat[],
};

/* ---------- News ---------- */
export const latestNews: NewsArticle[] = [
  {
    slug: "new-documentation-desk-kano",
    title: "New documentation desk opens for asylum seekers in Kano",
    excerpt: "Asylum seekers can now register and receive documents closer to where they live.",
    category: "Press release",
    date: "2025-11-20",
    image: "/images/news1.jpg",
    imageAlt: "A crowd gathered at a registration point",
  },
  {
    slug: "from-returnee-to-employer",
    title: "From returnee to employer: a tailoring business in Benin City",
    excerpt: "How skills training and start-up support turned one returnee into the local jobs.",
    category: "Story",
    date: "2025-11-14",
    image: "/images/news2.jpg",
    imageAlt: "Group photo of programme participants",
  },
  {
    slug: "commissioner-meets-state-governments",
    title: "Federal Commissioner meets state governments on durable solutions",
    excerpt: "Agreement on next steps for resettlement and local integration in six states.",
    category: "Statement",
    date: "2025-11-05",
    image: "/images/news3.jpg",
    imageAlt: "Officials seated at a meeting table",
  },
];

/* ---------- Our work ---------- */
export const ourWork = {
  eyebrow: "Our work",
  title: "What the Commission does",
  subtitle:
    "We lead Nigeria's response for people forced from their homes, from first arrival to a permanent future.",
  cta: { label: "All our work", href: "/our-work" } satisfies CTA,
  areas: [
    {
      title: "Durable solutions",
      description:
        "Resettlement cities, safe return and local integration, so people can build a permanent future.",
      href: "/our-work/durable-solutions",
      image: "/images/work1.jpg",
      imageAlt: "Displaced families gathered outside",
    },
    {
      title: "Migration coordination",
      description: "Coordinating safe, orderly migration and the voluntary return of Nigerians from abroad.",
      href: "/our-work/migration",
      image: "/images/work2.jpg",
      imageAlt: "Returnees arriving at an airport",
    },
    {
      title: "Protection & assistance",
      description: "Registering asylum seekers, issuing refugee status and protecting people's rights.",
      href: "/our-work/protection",
      image: "/images/work3.jpg",
      imageAlt: "People queueing for assistance",
    },
    {
      title: "Livelihoods & skills",
      description: "Skills training, start-up support and jobs that help people stand on their own feet.",
      href: "/our-work/livelihoods",
      image: "/images/work4.jpg",
      imageAlt: "Participants at a skills training session",
    },
  ] satisfies WorkArea[],
};

/* ---------- Featured story ---------- */
export const featuredStory = {
  eyebrow: "Featured story · Durable solutions",
  title: "A permanent home, after years on the move",
  body: "Families who were displaced by conflict now have homes of their own in Bama, Borno State. They tell us what it means to plan for next year, not just next week.",
  image: "/images/news1.jpg",
  imageAlt: "Residents gathered in a new resettlement community",
  videoLabel: "Watch the short film",
  videoHref: "/news/stories/a-permanent-home#film",
  ctas: [
    { label: "Read the story", href: "/news/stories/a-permanent-home", variant: "primary" },
    { label: "About resettlement cities", href: "/our-work/durable-solutions", variant: "outline" },
  ] satisfies CTA[],
};

/* ---------- Publications ---------- */
export const publications = {
  eyebrow: "Data and publications",
  title: "Reports, laws and policies",
  cta: { label: "All publications", href: "/publications" } satisfies CTA,
  featured: {
    badge: "Latest report",
    title: "NCFRMI Annual Report 2025",
    description: "Our work, spending and results for the year, with figures for every state.",
    meta: "PDF · 4.2 MB · Published March 2026",
    coverLabel: "Annual Report 2025",
    type: "Report",
    format: "PDF · 4.2 MB",
    href: "/publications/annual-report-2025.pdf",
  } satisfies FeaturedPublication,
  items: [
    {
      title:
        "National Commission for Refugees, Migrants and Internally Displaced Persons (Establishment) Act 2022",
      type: "Law",
      format: "PDF · 1 MB",
      href: "/publications/ncfrmi-act-2022.pdf",
    },
    {
      title: "National Policy on Internally Displaced Persons",
      type: "Policy",
      format: "PDF · 2 MB",
      href: "/publications/idp-policy.pdf",
    },
    {
      title: "National Migration Policy",
      type: "Policy",
      format: "PDF · 2 MB",
      href: "/publications/migration-policy.pdf",
    },
  ] satisfies Publication[],
};

/* ---------- Partners ---------- */
export const partners = {
  title: "We lead Nigeria's response, together with our partners",
  subtitle:
    "UN agencies, NGOs, embassies and state governments work with the Commission on protection, return and resettlement.",
  items: [
    { name: "Federal Republic of Nigeria", href: "https://nigeria.gov.ng", logo: "/images/gov1.png" },
    { name: "UNHCR", href: "https://www.unhcr.org", logo: "/images/gov2.png" },
    { name: "IOM", href: "https://www.iom.int", logo: "/images/gov3.png" },
    { name: "ActionAid", href: "https://nigeria.actionaid.org", logo: "/images/gov4.png" },
  ] satisfies Partner[],
};
