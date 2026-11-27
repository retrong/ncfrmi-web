import { CalendarDays } from "lucide-react";
import { StatItem } from "@/components/cards/StatItem";
import { Section } from "@/components/ui/Section";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { keyFigures as k } from "@/data/home";

export function KeyFigures() {
  return (
    <Section tone="brand" labelledBy="figures-title" className="border-t border-white/10">
      <SectionHeader
        id="figures-title"
        tone="light"
        eyebrow={k.eyebrow}
        title={k.title}
        subtitle={k.subtitle}
        action={
          <p className="flex items-center gap-2 text-xs text-brand-100">
            <CalendarDays aria-hidden className="size-4" />
            {k.asOf}
          </p>
        }
      />
      <dl className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
        {k.stats.map((s) => (
          <StatItem key={s.label} {...s} />
        ))}
      </dl>
    </Section>
  );
}
