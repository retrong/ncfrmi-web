# NCFRMI — Landing page

Next.js 15 (App Router) · React 19 · TypeScript · Tailwind CSS v4 · lucide-react

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build
npm run typecheck
```

## Folder structure

```
src/
├── app/
│   ├── layout.tsx          # <html>, Header, Footer, metadata
│   ├── page.tsx            # Home page — composes the sections
│   └── globals.css         # Tailwind + design tokens (@theme: colours, fonts, container)
├── components/
│   ├── ui/                 # Primitive building blocks (no content)
│   │   ├── Button.tsx      #   Button / ButtonLink / buttonClasses, 5 variants × 2 sizes
│   │   ├── Container.tsx   #   Max-width wrapper
│   │   ├── Section.tsx     #   Page band with tone (white | surface | mint | brand)
│   │   ├── SectionHeader.tsx # Eyebrow + title + subtitle + right-side action slot
│   │   ├── Eyebrow.tsx, Badge.tsx, TextLink.tsx
│   │   └── index.ts
│   ├── cards/              # Reusable content cards, typed by src/types
│   │   ├── AudienceCard, NewsCard, WorkCard, StatItem,
│   │   └── FeaturedPublicationCard, DocumentListItem
│   ├── layout/             # Site chrome
│   │   ├── Header.tsx      #   TopBar + Logo + Search + Language + CTA + nav
│   │   ├── DesktopNav.tsx  #   (client) dropdowns, active state, Esc/outside-click close
│   │   ├── MobileNav.tsx   #   (client) hamburger panel with accordions
│   │   ├── Footer.tsx, NewsletterForm.tsx (client), TopBar, Logo, SearchBox, LanguageSelect
│   ├── sections/           # One component per homepage band
│   │   └── Hero, GetHelp, HelplineBanner, LeadershipMessage, KeyFigures,
│   │       LatestNews, OurWork, FeaturedStory, Publications, Partners
│   └── icons/SocialIcon.tsx
├── data/                   # ALL copy lives here — edit text without touching JSX
│   ├── site.ts             #   name, helpline, contact, main navigation
│   ├── home.ts             #   hero, audiences, stats, news, work, publications, partners
│   └── footer.ts           #   footer columns, legal + social links
├── lib/                    # cn() class helper, formatDate()
└── types/index.ts          # Shared interfaces (NavItem, NewsArticle, Stat, …)
```

## Things to swap in

- **Photos** — `public/images/*.jpg` are generated placeholders (filename and size are printed on each). Replace with real photos using the same names.
- **Crest/logo** — `components/layout/Logo.tsx` uses a placeholder emblem; swap for `<Image>` with the official crest.
- **Partner logos** — put files in `public/logos/` and set `logo: "/logos/unhcr.svg"` on each partner in `data/home.ts`. Until then they render as text wordmarks.
- **Newsletter** — `NewsletterForm.tsx` has a `TODO` for your API route.
- **Content** — figures, phone numbers, emails and dates in `data/` are taken from the design mock; check them before launch.
- **CMS** — `LatestNews` accepts an `articles` prop, so you can fetch from a CMS in `page.tsx` and pass it in.

Fonts (Inter + Source Serif 4) are self-hosted via `@fontsource-variable`, so builds don't need network access to Google Fonts.
