import { cn } from "@/lib/cn";

const tones = {
  green: "bg-brand-100 text-brand-800",
  gold: "bg-gold-200 text-ink",
  neutral: "bg-line text-ink",
  dark: "bg-brand-900/70 text-brand-100",
} as const;

export type BadgeTone = keyof typeof tones;

interface BadgeProps {
  children: React.ReactNode;
  tone?: BadgeTone;
  className?: string;
}

export function Badge({ children, tone = "green", className }: BadgeProps) {
  return (
    <span className={cn("inline-flex items-center rounded px-2 py-0.5 text-[11px] font-semibold", tones[tone], className)}>
      {children}
    </span>
  );
}
