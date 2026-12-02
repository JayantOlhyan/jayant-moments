import { HomeExperienceProvider } from "@/components/home/HomeExperienceProvider";
import { HeroShowcase } from "@/components/home/HeroShowcase";
import { MarqueeStrip } from "@/components/home/MarqueeStrip";
import { StatementSection } from "@/components/home/StatementSection";
import { ExperiencesShowcase } from "@/components/home/ExperiencesShowcase";
import { LiveDemoSection } from "@/components/home/LiveDemoSection";
import { WorkRailSection } from "@/components/home/WorkRailSection";
import { StyleSelectorSection } from "@/components/home/StyleSelectorSection";
import { FeaturesBentoSection } from "@/components/home/FeaturesBentoSection";
import { ComparisonSliderSection } from "@/components/home/ComparisonSliderSection";
import { ProcessTimelineSection } from "@/components/home/ProcessTimelineSection";
import { OccasionsShowcaseSection } from "@/components/home/OccasionsShowcaseSection";
import { EmotionalMomentSection } from "@/components/home/EmotionalMomentSection";
import { StudioPromiseSection } from "@/components/home/StudioPromiseSection";
import { PackagesSection } from "@/components/home/PackagesSection";
import { HomeFaqSection } from "@/components/home/HomeFaqSection";
import { FinalCtaSection } from "@/components/home/FinalCtaSection";
import { getSiteConfig } from "@/data/site-config";
import { buildStructuredData } from "@/lib/structured-data";

export default function HomePage() {
  const structuredData = buildStructuredData(getSiteConfig());

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <HomeExperienceProvider>
        <HeroShowcase />
        <MarqueeStrip />
        <StatementSection />
        <ExperiencesShowcase />
        <LiveDemoSection />
        <WorkRailSection />
        <StyleSelectorSection />
        <FeaturesBentoSection />
        <ComparisonSliderSection />
        <ProcessTimelineSection />
        <OccasionsShowcaseSection />
        <EmotionalMomentSection />
        <StudioPromiseSection />
        <PackagesSection />
        <HomeFaqSection />
        <FinalCtaSection />
      </HomeExperienceProvider>
    </>
  );
}
