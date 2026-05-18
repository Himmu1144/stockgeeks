import { AmbientBg } from "@/components/ambient-bg";
import { Cursor } from "@/components/cursor";
import { ScrollProgress } from "@/components/scroll-progress";
import { Nav } from "@/components/nav";
import { TickerBar } from "@/components/ticker-bar";
import { Hero } from "@/components/hero";
import { BullWalk } from "@/components/bull-walk";
import { PinnedPreview } from "@/components/pinned-preview";
import { StatsStrip } from "@/components/stats-strip";
import { FeatureRows } from "@/components/feature-rows";
import { SocialProof } from "@/components/social-proof";
import { Pricing } from "@/components/pricing";
import { Courses } from "@/components/courses";
import { Newsletter } from "@/components/newsletter";
import { Footer } from "@/components/footer";

export default function Home() {
  return (
    <>
      <AmbientBg />
      <Cursor />
      <ScrollProgress />
      <div className="relative z-10">
        <Nav />
        <TickerBar />
        <Hero />
        <BullWalk />
        <PinnedPreview />
        <StatsStrip />
        <FeatureRows />
        <SocialProof />
        <Pricing />
        <Courses />
        <Newsletter />
        <Footer />
      </div>
    </>
  );
}
