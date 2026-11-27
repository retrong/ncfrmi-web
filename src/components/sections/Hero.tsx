import Image from "next/image";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { hero } from "@/data/home";

export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="relative isolate overflow-hidden">
      <Image src={hero.image} alt={hero.imageAlt} fill priority sizes="100vw" className="-z-10 object-cover" />
      <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-b from-black/55 via-black/50 to-black/65" />
      <Container className="flex min-h-[28rem] flex-col items-center justify-center py-24 text-center md:min-h-[34rem]">
        <h1 id="hero-title" className="max-w-3xl text-3xl leading-tight text-white sm:text-4xl md:text-5xl">
          {hero.title}
        </h1>
        <p className="mt-5 max-w-2xl text-sm text-white/90 md:text-base">{hero.subtitle}</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          {hero.ctas.map((cta, i) => (
            <ButtonLink key={cta.href} href={cta.href} variant={cta.variant} arrow={i === 0}>
              {cta.label}
            </ButtonLink>
          ))}
        </div>
      </Container>
    </section>
  );
}
