import { cn } from "@/lib/cn";

interface EyebrowProps {
  children: React.ReactNode;
  tone?: "dark" | "light";
  className?: string;
}

/** Small uppercase label shown above section titles. */
export function Eyebrow({ children, tone = "dark", className }: EyebrowProps) {
  return (
    <p
      className={cn(
        "text-xs font-semibold tracking-[0.12em] uppercase",
        tone === "dark" ? "text-muted" : "text-brand-200",
        className,
      )}
    >
      {children}
    </p>
  );
}
