import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { Container } from "./Container";

const tones = {
  white: "bg-white",
  surface: "bg-surface",
  mint: "bg-brand-50",
  brand: "bg-brand-800 text-white",
} as const;

interface SectionProps {
  tone?: keyof typeof tones;
  labelledBy?: string;
  className?: string;
  containerClassName?: string;
  children: ReactNode;
}

/** Full-width page band with vertical rhythm and an inner Container. */
export function Section({ tone = "white", labelledBy, className, containerClassName, children }: SectionProps) {
  return (
    <section aria-labelledby={labelledBy} className={cn("py-16 md:py-20", tones[tone], className)}>
      <Container className={containerClassName}>{children}</Container>
    </section>
  );
}
