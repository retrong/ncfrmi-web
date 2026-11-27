import Image from "next/image";
import Link from "next/link";
import { Play } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Section } from "@/components/ui/Section";
import { featuredStory as f } from "@/data/home";

export function FeaturedStory() {
  return (
    <Section labelledBy="story-title" containerClassName="grid items-center gap-10 md:grid-cols-2">
      <Link href={f.videoHref} className="group relative block min-w-0 overflow-hidden rounded-lg">
        <Image
          src={f.image}
          alt={f.imageAlt}
          width={720}
          height={480}
          className="aspect-[3/2] h-auto w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
        />
        <span className="absolute inset-0 bg-black/20" aria-hidden />
        <span className="absolute inset-0 flex items-center justify-center">
          <span className="inline-flex items-center gap-2 rounded-md bg-white px-4 py-2 text-sm font-semibold text-ink shadow">
            <Play aria-hidden className="size-4 fill-current" />
            {f.videoLabel}
          </span>
        </span>
      </Link>

      <div>
        <Eyebrow className="mb-3">{f.eyebrow}</Eyebrow>
        <h2 id="story-title" className="text-3xl leading-tight md:text-4xl">
          {f.title}
        </h2>
        <p className="mt-4 text-muted">{f.body}</p>
        <div className="mt-6 flex flex-wrap gap-3">
          {f.ctas.map((cta) => (
            <ButtonLink key={cta.href} href={cta.href} variant={cta.variant} size="sm">
              {cta.label}
            </ButtonLink>
          ))}
        </div>
      </div>
    </Section>
  );
}
