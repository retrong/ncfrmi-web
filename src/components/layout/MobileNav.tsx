"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ChevronDown, Menu, X } from "lucide-react";
import type { NavItem } from "@/types";
import { ButtonLink } from "@/components/ui/Button";
import { getHelpCta } from "@/data/site";
import { SearchBox } from "./SearchBox";

/** Hamburger + slide-down panel shown below lg. */
export function MobileNav({ items }: { items: NavItem[] }) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <div className="lg:hidden">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-controls="mobile-nav"
        className="inline-flex size-10 items-center justify-center rounded-md border border-line text-ink"
      >
        {open ? <X className="size-5" aria-hidden /> : <Menu className="size-5" aria-hidden />}
        <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
      </button>

      <div
        id="mobile-nav"
        hidden={!open}
        className="fixed inset-x-0 top-[var(--header-offset,7.5rem)] bottom-0 z-50 overflow-y-auto border-t border-line bg-white px-4 pt-4 pb-10"
      >
        <SearchBox id="mobile-search" className="mb-4" />
        <nav aria-label="Mobile">
          <ul className="divide-y divide-line">
            {items.map((item) =>
              item.children?.length ? (
                <li key={item.href}>
                  <details className="group">
                    <summary className="flex cursor-pointer list-none items-center justify-between py-3 font-medium">
                      {item.label}
                      <ChevronDown aria-hidden className="size-4 transition-transform group-open:rotate-180" />
                    </summary>
                    <ul className="pb-3 pl-3">
                      {item.children.map((child) => (
                        <li key={child.href}>
                          <Link href={child.href} className="block py-2 text-sm text-muted hover:text-brand-700">
                            {child.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </details>
                </li>
              ) : (
                <li key={item.href}>
                  <Link href={item.href} className="block py-3 font-medium">
                    {item.label}
                  </Link>
                </li>
              ),
            )}
          </ul>
        </nav>
        <ButtonLink href={getHelpCta.href} arrow className="mt-6 w-full">
          {getHelpCta.label}
        </ButtonLink>
      </div>
    </div>
  );
}
