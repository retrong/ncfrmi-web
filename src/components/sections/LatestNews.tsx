import { NewsCard } from "@/components/cards/NewsCard";
import { Section } from "@/components/ui/Section";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { TextLink } from "@/components/ui/TextLink";
import { latestNews } from "@/data/home";
import type { NewsArticle } from "@/types";

interface LatestNewsProps {
  /** Pass articles from your CMS/API; defaults to static data. */
  articles?: NewsArticle[];
}

export function LatestNews({ articles = latestNews }: LatestNewsProps) {
  return (
    <Section labelledBy="news-title">
      <SectionHeader
        id="news-title"
        eyebrow="Newsroom"
        title="Latest news"
        action={<TextLink href="/news">All news and press releases</TextLink>}
      />
      <div className="grid gap-8 md:grid-cols-3">
        {articles.slice(0, 3).map((a) => (
          <NewsCard key={a.slug} {...a} />
        ))}
      </div>
    </Section>
  );
}
