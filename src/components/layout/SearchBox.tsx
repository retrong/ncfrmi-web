import { Search } from "lucide-react";
import { cn } from "@/lib/cn";

interface SearchBoxProps {
  className?: string;
  id?: string;
}

/** GET form to /search — works without JavaScript. */
export function SearchBox({ className, id = "site-search" }: SearchBoxProps) {
  return (
    <form action="/search" role="search" className={cn("relative", className)}>
      <label htmlFor={id} className="sr-only">
        Search the site
      </label>
      <input
        id={id}
        name="q"
        type="search"
        placeholder="Search"
        className="h-9 w-full rounded-md border border-line bg-white pr-9 pl-3 text-sm placeholder:text-muted focus:border-brand-500 focus:outline-none"
      />
      <button type="submit" className="absolute inset-y-0 right-0 px-2.5 text-muted hover:text-brand-700">
        <Search aria-hidden className="size-4" />
        <span className="sr-only">Search</span>
      </button>
    </form>
  );
}
