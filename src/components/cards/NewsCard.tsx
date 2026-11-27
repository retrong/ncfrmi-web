import Image from "next/image";
import Link from "next/link";
import type { NewsArticle, NewsCategory } from "@/types";
import { Badge, type BadgeTone } from "@/components/ui/Badge";
import { formatDate } from "@/lib/format";

const categoryTone: Record<NewsCategory, BadgeTone> = {
  "Press release": "green",
  Story: "gold",
  Statement: "neutral",
};

export function NewsCard({ slug, title, excerpt, category, date, image, imageAlt }: NewsArticle) {
  return (
    <article className="group flex min-w-0 flex-col">
      <Link href={`/news/${slug}`} className="block overflow-hidden rounded-md">
        <Image
          src={image}
          alt={imageAlt}
          width={640}
          height={400}
          className="aspect-[16/10] h-auto w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
        />
      </Link>
      <div className="mt-4 flex items-center gap-3 text-xs text-muted">
        <Badge tone={categoryTone[category]}>{category}</Badge>
        <time dateTime={date}>{formatDate(date)}</time>
      </div>
      <h3 className="mt-2 text-lg leading-snug">
        <Link href={`/news/${slug}`} className="hover:text-brand-700 hover:underline">
          {title}
        </Link>
      </h3>
      <p className="mt-2 text-sm text-muted">{excerpt}</p>
    </article>
  );
}
