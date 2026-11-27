import Link from "next/link";
import type { AudienceOption } from "@/types";

/** "I am a…" option card in the Get help section. */
export function AudienceCard({ title, description, href, icon: Icon }: AudienceOption) {
  return (
    <Link
      href={href}
      className="group flex h-full flex-col rounded-lg border border-line bg-white p-5 transition hover:-translate-y-0.5 hover:border-brand-500 hover:shadow-md"
    >
      <span className="mb-6 inline-flex size-11 items-center justify-center rounded-md bg-brand-50 text-brand-700">
        <img src={Icon} alt={title} className="h-10 w-10" />
      </span>
      <span className="text-xs text-muted">I am a…</span>
      <h3 className="mt-1 text-lg leading-snug text-ink">{title}</h3>
      <p className="mt-2 text-sm text-muted">{description}</p>
    </Link>
  );
}
