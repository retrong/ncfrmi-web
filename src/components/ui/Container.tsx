import type { ElementType, ReactNode } from "react";
import { cn } from "@/lib/cn";

interface ContainerProps {
  as?: ElementType;
  className?: string;
  children: ReactNode;
}

/** Centred, max-width wrapper with consistent horizontal padding. */
export function Container({ as: Tag = "div", className, children }: ContainerProps) {
  return (
    <Tag className={cn("mx-auto w-full max-w-(--container-site) px-4 sm:px-6 lg:px-8", className)}>
      {children}
    </Tag>
  );
}
