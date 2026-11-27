import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/cn";

export type ButtonVariant = "primary" | "secondary" | "outline" | "outline-light" | "gold";
export type ButtonSize = "sm" | "md";

const base =
  "inline-flex items-center justify-center gap-2 rounded-md font-medium whitespace-nowrap transition-colors disabled:pointer-events-none disabled:opacity-50";

const variants: Record<ButtonVariant, string> = {
  primary: "bg-brand-700 text-white hover:bg-brand-800",
  secondary: "bg-white text-brand-800 hover:bg-brand-50",
  outline: "border border-brand-700 text-brand-700 hover:bg-brand-50",
  "outline-light": "border border-white/80 text-white hover:bg-white/10",
  gold: "bg-white text-ink border border-line hover:bg-gold-100",
};

const sizes: Record<ButtonSize, string> = {
  sm: "h-8 px-3 text-xs",
  md: "h-10 px-4 text-sm",
};

interface SharedProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  /** Show a trailing arrow icon. */
  arrow?: boolean;
  icon?: ReactNode;
  className?: string;
  children: ReactNode;
}

export function buttonClasses({
  variant = "primary",
  size = "md",
  className,
}: Pick<SharedProps, "variant" | "size" | "className">) {
  return cn(base, variants[variant], sizes[size], className);
}

function Content({ icon, arrow, children }: Pick<SharedProps, "icon" | "arrow" | "children">) {
  return (
    <>
      {icon}
      {children}
      {arrow && <ArrowRight aria-hidden className="size-4" />}
    </>
  );
}

type ButtonLinkProps = SharedProps & Omit<ComponentProps<typeof Link>, "className" | "children">;

/** A link styled as a button. */
export function ButtonLink({ variant, size, arrow, icon, className, children, ...props }: ButtonLinkProps) {
  return (
    <Link className={buttonClasses({ variant, size, className })} {...props}>
      <Content icon={icon} arrow={arrow}>
        {children}
      </Content>
    </Link>
  );
}

type ButtonProps = SharedProps & Omit<ComponentProps<"button">, "className" | "children">;

/** A native button. */
export function Button({ variant, size, arrow, icon, className, children, type = "button", ...props }: ButtonProps) {
  return (
    <button type={type} className={buttonClasses({ variant, size, className })} {...props}>
      <Content icon={icon} arrow={arrow}>
        {children}
      </Content>
    </button>
  );
}
