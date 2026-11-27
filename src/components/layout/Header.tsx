import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { getHelpCta, mainNav } from "@/data/site";
import { DesktopNav } from "./DesktopNav";
import { LanguageSelect } from "./LanguageSelect";
import { Logo } from "./Logo";
import { MobileNav } from "./MobileNav";
import { SearchBox } from "./SearchBox";
import { TopBar } from "./TopBar";

export function Header() {
  return (
    <header className="sticky top-0 z-40 bg-white shadow-[0_1px_0_var(--color-line)]">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-50 focus:rounded focus:bg-white focus:px-3 focus:py-2"
      >
        Skip to main content
      </a>
      <TopBar />
      <Container className="flex h-20 items-center justify-between gap-6">
        <Logo />
        <div className="hidden items-center gap-5 lg:flex">
          <SearchBox className="w-56" />
          <LanguageSelect />
          <ButtonLink href={getHelpCta.href} size="sm" arrow>
            {getHelpCta.label}
          </ButtonLink>
        </div>
        <MobileNav items={mainNav} />
      </Container>
      <div className="hidden border-t border-line lg:block">
        <Container>
          <DesktopNav items={mainNav} />
        </Container>
      </div>
    </header>
  );
}
