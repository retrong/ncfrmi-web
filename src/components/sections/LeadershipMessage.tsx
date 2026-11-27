import Image from "next/image";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { leadershipMessage as m } from "@/data/home";

export function LeadershipMessage() {
  return (
    <section aria-labelledby="leader-title" className="bg-brand-800 text-white">
      <Container className="grid items-end gap-10 pt-12 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
        <Image
          src={m.image}
          alt={m.imageAlt}
          width={520}
          height={560}
          className="mx-auto h-auto w-full min-w-0 max-w-sm object-cover md:mx-0"
        />
        <figure className="pb-12 md:border-l-2 md:border-gold-500 md:pl-8">
          <p
            id="leader-title"
            className="mb-4 inline-block rounded bg-brand-900/60 px-2 py-1 text-[11px] font-semibold tracking-[0.12em] text-brand-100 uppercase"
          >
            {m.eyebrow}
          </p>
          <blockquote className="font-serif text-xl leading-relaxed md:text-2xl">
            <p>“{m.quote}”</p>
          </blockquote>
          <figcaption className="mt-5">
            <span className="block font-serif text-lg text-gold-500 italic">{m.name}</span>
            <span className="block text-sm text-brand-100">{m.role}</span>
          </figcaption>
          <ButtonLink href={m.cta.href} variant="secondary" size="sm" arrow className="mt-6">
            {m.cta.label}
          </ButtonLink>
        </figure>
      </Container>
    </section>
  );
}
