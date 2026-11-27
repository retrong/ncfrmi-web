import Image from "next/image";
import type { WorkArea } from "@/types";
import { TextLink } from "@/components/ui/TextLink";

export function WorkCard({ title, description, href, image, imageAlt }: WorkArea) {
  return (
    <article className="flex min-w-0 flex-col">
      <Image
        src={image}
        alt={imageAlt}
        width={480}
        height={360}
        className="aspect-[4/3] h-auto w-full rounded-md object-cover"
      />
      <h3 className="mt-4 text-lg">{title}</h3>
      <p className="mt-2 flex-1 text-sm text-muted">{description}</p>
      <TextLink href={href} className="mt-3">
        Learn more<span className="sr-only"> about {title.toLowerCase()}</span>
      </TextLink>
    </article>
  );
}
