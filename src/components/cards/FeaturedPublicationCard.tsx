import { BookOpen, Download } from "lucide-react";
import type { FeaturedPublication } from "@/types";
import { Badge } from "@/components/ui/Badge";
import { ButtonLink } from "@/components/ui/Button";

export function FeaturedPublicationCard({
  badge,
  title,
  description,
  meta,
  coverLabel,
  href,
}: FeaturedPublication) {
  return (
    <article className="grid overflow-hidden rounded-lg border border-line bg-white sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
      {/* Cover */}
      <div className="flex min-h-56 flex-col justify-between bg-brand-800 p-5 text-white">
        <span className="inline-flex size-10 items-center justify-center rounded border border-white/30">
          <BookOpen aria-hidden className="size-5" />
        </span>
        <p className="font-serif text-xl leading-tight">{coverLabel}</p>
      </div>

      {/* Details */}
      <div className="flex flex-col gap-3 p-6">
        <Badge tone="gold" className="self-start">
          {badge}
        </Badge>
        <h3 className="text-xl">{title}</h3>
        <p className="text-sm text-muted">{description}</p>
        <p className="text-xs tracking-wide text-muted uppercase">{meta}</p>
        <ButtonLink
          href={href}
          size="sm"
          className="mt-auto self-start"
          icon={<Download aria-hidden className="size-4" />}
        >
          Download report
        </ButtonLink>
      </div>
    </article>
  );
}
