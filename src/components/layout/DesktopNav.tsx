"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ChevronDown } from "lucide-react";
import type { NavItem } from "@/types";
import { cn } from "@/lib/cn";

function isActive(pathname: string, href: string) {
  return href === "/" ? pathname === "/" : pathname.startsWith(href);
}

/** Horizontal nav with keyboard/click/hover dropdowns. Hidden below lg. */
export function DesktopNav({ items }: { items: NavItem[] }) {
  const pathname = usePathname();
  const [open, setOpen] = useState<string | null>(null);
  const navRef = useRef<HTMLElement>(null);

  // Close on outside click / Escape
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (!navRef.current?.contains(e.target as Node)) setOpen(null);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(null);
    document.addEventListener("click", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("click", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  useEffect(() => setOpen(null), [pathname]);

  return (
    <nav ref={navRef} aria-label="Main" className="hidden lg:block">
      <ul className="flex items-center justify-center gap-1">
        {items.map((item) => {
          const active = isActive(pathname, item.href);
          const linkClass = cn(
            "relative flex h-11 items-center gap-1 px-3 text-sm transition-colors hover:text-brand-700",
            active ? "font-semibold text-brand-700" : "text-ink",
            active && "after:absolute after:inset-x-3 after:bottom-0 after:h-0.5 after:bg-brand-700",
          );

          if (!item.children?.length) {
            return (
              <li key={item.href}>
                <Link href={item.href} className={linkClass} aria-current={active ? "page" : undefined}>
                  {item.label}
                </Link>
              </li>
            );
          }

          const isOpen = open === item.label;
          const menuId = `menu-${item.href.replace(/\W/g, "")}`;
          return (
            <li
              key={item.href}
              className="relative"
              onMouseEnter={() => setOpen(item.label)}
              onMouseLeave={() => setOpen(null)}
            >
              <button
                type="button"
                className={linkClass}
                aria-expanded={isOpen}
                aria-controls={menuId}
                onClick={() => setOpen(isOpen ? null : item.label)}
              >
                {item.label}
                <ChevronDown aria-hidden className={cn("size-3.5 transition-transform", isOpen && "rotate-180")} />
              </button>
              <ul
                id={menuId}
                hidden={!isOpen}
                className="absolute top-full left-0 z-40 min-w-60 rounded-md border border-line bg-white py-2 shadow-lg"
              >
                {item.children.map((child) => (
                  <li key={child.href}>
                    <Link href={child.href} className="block px-4 py-2 text-sm hover:bg-brand-50 hover:text-brand-700">
                      {child.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
