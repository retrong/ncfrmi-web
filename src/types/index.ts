
export interface Link {
  label: string;
  href: string;
}

export interface NavItem extends Link {
  children?: Link[];
}

export interface CTA extends Link {
  variant?: "primary" | "secondary" | "outline" | "outline-light" | "gold";
}

export interface AudienceOption {
  title: string;
  description: string;
  href: string;
  icon: string;
  imageAlt?: string;
}

export interface Stat {
  value: string;
  label: string;
}

export type NewsCategory = "Press release" | "Story" | "Statement";

export interface NewsArticle {
  slug: string;
  title: string;
  excerpt: string;
  category: NewsCategory;
  date: string; // ISO yyyy-mm-dd
  image: string;
  imageAlt: string;
}

export interface WorkArea {
  title: string;
  description: string;
  href: string;
  image: string;
  imageAlt: string;
}

export interface Publication {
  title: string;
  type: "Law" | "Policy" | "Report" | "Strategy";
  format: string; // e.g. "PDF · 1 MB"
  href: string;
}

export interface FeaturedPublication extends Publication {
  badge: string;
  description: string;
  meta: string;
  coverLabel: string;
}

export interface Partner {
  name: string;
  href: string;
  /** Path to a logo in /public. Falls back to a text wordmark when omitted. */
  logo?: string;
}

export interface FooterColumn {
  title: string;
  links: Link[];
}
