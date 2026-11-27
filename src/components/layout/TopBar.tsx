import Link from "next/link";
import { Info } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SocialIcon } from "@/components/icons/SocialIcon";
import { reportFraudCta, site } from "@/data/site";
import { socialLinks } from "@/data/footer";

/** Thin green alert strip above the header. */
export function TopBar() {
  return (
    <div className="bg-brand-800 text-white">
      <Container className="flex h-10 items-center justify-between gap-4 text-xs">
        <p className="flex items-center gap-2">
          <Info aria-hidden className="size-4 shrink-0" />
          <span className="line-clamp-1">{site.alertMessage}</span>
        </p>
        <div className="flex items-center gap-4">
          <Link
            href={reportFraudCta.href}
            className="rounded bg-alert-600 px-2.5 py-1 font-semibold whitespace-nowrap hover:bg-red-700"
          >
            {reportFraudCta.label}
            <span className="rounded bg-green-600 text-white p-0.5">.ng</span>
          </Link>
          <ul className="hidden items-center gap-3 sm:flex">
            {socialLinks.slice(0, 4).map((s) => (
              <li key={s.network}>
                <a href={s.href} aria-label={s.label} className="opacity-90 hover:opacity-100">
                  <SocialIcon network={s.network} className="size-3.5" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </div>
  );
}
