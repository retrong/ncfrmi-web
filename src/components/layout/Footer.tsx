import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { SocialIcon } from "@/components/icons/SocialIcon";
import { footerColumns, legalLinks, socialLinks } from "@/data/footer";
import { site } from "@/data/site";
import { NewsletterForm } from "./NewsletterForm";

function FooterHeading({ children }: { children: React.ReactNode }) {
  return <h3 className="mb-4 font-sans text-xs font-semibold tracking-[0.12em] text-white uppercase">{children}</h3>;
}

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-brand-900 text-brand-100">
      {/* Newsletter */}
      <div className="border-b border-white/15">
      <Container className="flex flex-col gap-8 py-12 md:flex-row md:items-start md:justify-between">
        <div className="max-w-md">
          <Eyebrow tone="light" className="mb-2">
            Newsletter
          </Eyebrow>
          <h2 className="text-3xl text-white">Get our news by email</h2>
          <p className="mt-2 text-sm">
            One email a month: new services, reports and stories from the field. You can unsubscribe at any time.
          </p>
        </div>
        <div className="flex flex-col gap-4 md:items-end">
          <NewsletterForm />
          <div className="flex items-center gap-3">
            <span className="text-xs font-semibold tracking-[0.12em] text-white uppercase">Follow {site.shortName}</span>
            <ul className="flex gap-3">
              {socialLinks.map((s) => (
                <li key={s.network}>
                  <a href={s.href} aria-label={s.label} className="hover:text-white">
                    <SocialIcon network={s.network} className="size-4" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Container>
      </div>

      {/* Link columns */}
      <Container className="grid gap-10 py-12 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <FooterHeading>Headquarters</FooterHeading>
          <address className="space-y-3 text-sm not-italic">
            <p className="flex gap-2">
              <MapPin aria-hidden className="mt-0.5 size-4 shrink-0" />
              <span>
                {site.contact.address.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </span>
            </p>
            <p className="flex gap-2">
              <Phone aria-hidden className="size-4 shrink-0" />
              <a href={`tel:${site.contact.phone.replace(/\s/g, "")}`} className="hover:text-white">
                {site.contact.phone}
              </a>
            </p>
            <p className="flex gap-2">
              <Mail aria-hidden className="size-4 shrink-0" />
              <a href={`mailto:${site.contact.email}`} className="hover:text-white">
                {site.contact.email}
              </a>
            </p>
            <p>
              <Link href="/about/offices" className="underline underline-offset-2 hover:text-white">
                Find an office near you
              </Link>
            </p>
          </address>
        </div>

        {footerColumns.map((col) => (
          <nav key={col.title} aria-label={col.title}>
            <FooterHeading>{col.title}</FooterHeading>
            <ul className="space-y-2 text-sm">
              {col.links.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="hover:text-white hover:underline">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </Container>

      {/* Legal bar */}
      <div className="border-t border-white/15">
        <Container className="flex flex-col gap-3 py-6 text-xs sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {site.shortName}. An agency of the Federal Ministry of Humanitarian Affairs and Poverty Reduction.
          </p>
          <ul className="flex gap-5">
            {legalLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="hover:text-white">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </div>
    </footer>
  );
}
