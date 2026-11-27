import { AudienceCard } from "@/components/cards/AudienceCard";
import { Section } from "@/components/ui/Section";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { audiences } from "@/data/home";
import { HelplineBanner } from "./HelplineBanner";

export function GetHelp() {
  return (
    <Section labelledBy="get-help-title">
      <SectionHeader
        id="get-help-title"
        eyebrow="Get help"
        title="How can we help you?"
        subtitle="Choose the one that describes you. Each guide explains what to do, step by step."
      />
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {audiences.map((a) => (
          <li key={a.href}>
            <AudienceCard {...a} />
          </li>
        ))}
      </ul>
      <HelplineBanner />
    </Section>
  );
}
