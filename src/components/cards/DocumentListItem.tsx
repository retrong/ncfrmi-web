import Link from "next/link";
import { FileText } from "lucide-react";
import type { Publication } from "@/types";

/** Compact row linking to a law, policy or report. */
export function DocumentListItem({ title, type, format, href }: Publication) {
  return (
    <li>
      <Link
        href={href}
        className="group flex gap-4 rounded-md border border-line bg-white p-4 transition hover:border-brand-500"
      >
        <span className="inline-flex size-10 shrink-0 items-center justify-center rounded bg-brand-50 text-brand-700">
          <FileText aria-hidden className="size-5" />
        </span>
        <span>
          <span className="block font-serif text-sm leading-snug text-brand-800 underline-offset-2 group-hover:underline">
            {title}
          </span>
          <span className="mt-1 block text-xs text-muted">
            {type} · {format}
          </span>
        </span>
      </Link>
    </li>
  );
}
