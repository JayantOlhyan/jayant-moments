import { HomeExperienceProvider } from "@/components/home/HomeExperienceProvider";
import { HeroShowcase } from "@/components/home/HeroShowcase";
import { MarqueeStrip } from "@/components/home/MarqueeStrip";
import { StatementSection } from "@/components/home/StatementSection";
import { LifecycleSection } from "@/components/home/LifecycleSection";
import { ExperiencesShowcase } from "@/components/home/ExperiencesShowcase";
import { LiveDemoSection } from "@/components/home/LiveDemoSection";
import { VerifiedPortfolioSection } from "@/components/home/VerifiedPortfolioSection";
import { ProductEcosystemSection } from "@/components/home/ProductEcosystemSection";
import { WorkRailSection } from "@/components/home/WorkRailSection";
import { StyleSelectorSection } from "@/components/home/StyleSelectorSection";
import { FeaturesBentoSection } from "@/components/home/FeaturesBentoSection";
import { ComparisonSliderSection } from "@/components/home/ComparisonSliderSection";
import { ProcessTimelineSection } from "@/components/home/ProcessTimelineSection";
import { OccasionsShowcaseSection } from "@/components/home/OccasionsShowcaseSection";
import { EmotionalMomentSection } from "@/components/home/EmotionalMomentSection";
import { StudioPromiseSection } from "@/components/home/StudioPromiseSection";
import { PackagesSection } from "@/components/home/PackagesSection";
import { PartnerProgrammeSection } from "@/components/home/PartnerProgrammeSection";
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
        <LifecycleSection />
        <ExperiencesShowcase />
        <LiveDemoSection />
        <VerifiedPortfolioSection />
        <ProductEcosystemSection />
        <WorkRailSection />
        <StyleSelectorSection />
        <FeaturesBentoSection />
        <ComparisonSliderSection />
        <ProcessTimelineSection />
        <OccasionsShowcaseSection />
        <EmotionalMomentSection />
        <StudioPromiseSection />
        <PackagesSection />
        <PartnerProgrammeSection />
        <HomeFaqSection />
        <FinalCtaSection />
      </HomeExperienceProvider>
    </>
  );
}
