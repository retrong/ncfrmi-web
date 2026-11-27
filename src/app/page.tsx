import {
  FeaturedStory,
  GetHelp,
  Hero,
  KeyFigures,
  LatestNews,
  LeadershipMessage,
  OurWork,
  Partners,
  Publications,
} from "@/components/sections";

export default function HomePage() {
  return (
    <>
      <Hero />
      <GetHelp />
      <LeadershipMessage />
      <KeyFigures />
      <LatestNews />
      <OurWork />
      <FeaturedStory />
      <Publications />
      <Partners />
    </>
  );
}
