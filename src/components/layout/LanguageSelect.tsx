import { Globe } from "lucide-react";
import { site } from "@/data/site";

/** Language picker. Wire `onChange`/routing up to your i18n solution. */
export function LanguageSelect() {
  return (
    <label className="relative flex items-center gap-1.5 text-sm text-ink">
      <Globe aria-hidden className="size-4 text-muted" />
      <span className="sr-only">Language</span>
      <select
        defaultValue={site.languages[0]}
        className="cursor-pointer appearance-none bg-transparent pr-1 focus:outline-none"
      >
        {site.languages.map((lang) => (
          <option key={lang}>{lang}</option>
        ))}
      </select>
    </label>
  );
}
