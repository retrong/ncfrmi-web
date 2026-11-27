import { DocumentListItem } from "@/components/cards/DocumentListItem";
import { FeaturedPublicationCard } from "@/components/cards/FeaturedPublicationCard";
import { Section } from "@/components/ui/Section";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { TextLink } from "@/components/ui/TextLink";
import { publications as p } from "@/data/home";

export function Publications() {
  return (
    <Section tone="surface" labelledBy="pubs-title">
      <SectionHeader
        id="pubs-title"
        eyebrow={p.eyebrow}
        title={p.title}
        action={<TextLink href={p.cta.href}>{p.cta.label}</TextLink>}
      />
      <div className="grid gap-6 lg:grid-cols-2">
        <FeaturedPublicationCard {...p.featured} />
        <ul className="flex flex-col gap-3">
          {p.items.map((doc) => (
            <DocumentListItem key={doc.href} {...doc} />
          ))}
        </ul>
      </div>
    </Section>
  );
}
