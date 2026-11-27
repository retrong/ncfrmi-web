import Image from "next/image";
import { Section } from "@/components/ui/Section";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { partners as p } from "@/data/home";

export function Partners() {
  return (
    <Section labelledBy="partners-title">
      <SectionHeader id="partners-title" align="center" title={p.title} subtitle={p.subtitle} />
      <ul className="grid grid-cols-2 items-center gap-6 md:grid-cols-4">
        {p.items.map((partner) => (
          <li key={partner.name} className="flex justify-center">
            <a
              href={partner.href}
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-20 w-full max-w-52 items-center justify-center grayscale transition hover:grayscale-0"
            >
              {partner.logo ? (
                <Image src={partner.logo} alt={partner.name} width={180} height={64} className="h-auto max-h-32 w-auto" />
              ) : (
                <span className="text-center font-serif text-lg font-semibold text-muted">{partner.name}</span>
              )}
            </a>
          </li>
        ))}
      </ul>
    </Section>
  );
}
