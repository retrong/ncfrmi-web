import Link from "next/link";
import { cn } from "@/lib/cn";
import Image from "next/image";

interface LogoProps {
  tone?: "dark" | "light";
  className?: string;
}

/**
 * Crest + wordmark. The crest is a neutral placeholder emblem —
 * replace the <span> with <Image src="/logos/crest.png" … /> once you have the official artwork.
 */
export function Logo({ tone = "dark", className }: LogoProps) {
  return (
    <Link href="/" className={cn("flex items-center gap-3", className)} aria-label="NCFRMI home">
      
      <Image src={"/images/logo.png"} alt="logo" width={500} height={500} className="inline-flex size-11 shrink-0 items-center justify-center"  />
      <span
        className={cn(
          "max-w-[13rem] text-[11px] leading-tight font-semibold",
          tone === "dark" ? "text-[#0D944A]" : "text-white",
        )}
      >
        National Commission for Refugees, Migrants and Internally Displaced Persons
      </span>
    </Link>
  );
}
