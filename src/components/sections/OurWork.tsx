import { WorkCard } from "@/components/cards/WorkCard";
import { Section } from "@/components/ui/Section";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { TextLink } from "@/components/ui/TextLink";
import { ourWork as w } from "@/data/home";

export function OurWork() {
  return (
    <Section tone="mint" labelledBy="work-title">
      <SectionHeader
        id="work-title"
        eyebrow={w.eyebrow}
        title={w.title}
        subtitle={w.subtitle}
        action={<TextLink href={w.cta.href}>{w.cta.label}</TextLink>}
      />
      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
        {w.areas.map((area) => (
          <WorkCard key={area.href} {...area} />
        ))}
      </div>
    </Section>
  );
}
