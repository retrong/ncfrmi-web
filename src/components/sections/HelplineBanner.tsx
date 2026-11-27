import { Phone } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { reportFraudCta, site } from "@/data/site";

/** Gold strip with the free helpline number and a fraud-report link. */
export function HelplineBanner() {
  const { number, hours, languages } = site.helpline;
  return (
    <div className="mt-8 flex flex-col gap-4 rounded-lg border border-gold-200 bg-gold-100 p-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
      <p className="flex items-start gap-3 text-sm">
        <Phone aria-hidden className="mt-0.5 size-4 shrink-0 text-brand-700" />
        <span>
          <strong className="font-semibold">Prefer to talk?</strong> Call our free helpline on{" "}
          <a href={`tel:${number.replace(/\s/g, "")}`} className="font-semibold text-brand-700 underline">
            {number}
          </a>
          . {hours}. {languages}.
        </span>
      </p>
      <ButtonLink href={reportFraudCta.href} variant="gold" size="sm" arrow className="self-start sm:self-auto">
        {reportFraudCta.label}
      </ButtonLink>
    </div>
  );
}
