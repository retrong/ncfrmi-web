import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { Eyebrow } from "./Eyebrow";

interface SectionHeaderProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  /** Right-aligned slot, e.g. an "All news →" link. */
  action?: ReactNode;
  tone?: "dark" | "light";
  align?: "left" | "center";
  id?: string;
  className?: string;
}

/** Eyebrow + title + optional subtitle/action, used at the top of every section. */
export function SectionHeader({
  eyebrow,
  title,
  subtitle,
  action,
  tone = "dark",
  align = "left",
  id,
  className,
}: SectionHeaderProps) {
  const centered = align === "center";
  return (
    <div
      className={cn(
        "mb-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between",
        centered && "items-center text-center md:flex-col md:items-center",
        className,
      )}
    >
      <div className={cn("max-w-2xl", centered && "mx-auto")}>
        {eyebrow && (
          <Eyebrow tone={tone} className="mb-2">
            {eyebrow}
          </Eyebrow>
        )}
        <h2
          id={id}
          className={cn("text-3xl leading-tight md:text-4xl", tone === "dark" ? "text-ink" : "text-white")}
        >
          {title}
        </h2>
        {subtitle && (
          <p className={cn("mt-3 text-sm md:text-base", tone === "dark" ? "text-muted" : "text-brand-100")}>
            {subtitle}
          </p>
        )}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}
