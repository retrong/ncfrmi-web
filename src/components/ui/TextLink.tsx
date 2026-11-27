import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/cn";

interface TextLinkProps {
  href: string;
  children: React.ReactNode;
  tone?: "dark" | "light";
  className?: string;
}

/** Inline "Learn more →" style link. */
export function TextLink({ href, children, tone = "dark", className }: TextLinkProps) {
  return (
    <Link
      href={href}
      className={cn(
        "group inline-flex items-center gap-1.5 text-sm font-semibold",
        tone === "dark" ? "text-brand-700 hover:text-brand-900" : "text-white hover:text-gold-200",
        className,
      )}
    >
      {children}
      <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-0.5" />
    </Link>
  );
}
