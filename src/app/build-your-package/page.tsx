import type { Metadata } from "next";
import { Container } from "@/components/layout/Container";
import { PackageBuilder } from "@/components/builder/PackageBuilder";
import { EVENT_CATEGORIES, type EventCategorySlug } from "@/data/event-categories";
import { PRICING_CONFIG, type PackageId } from "@/data/pricing";
import { getSiteConfig } from "@/data/site-config";

export const metadata: Metadata = {
  title: "Build Your Package — Instant Estimated Quotation",
  description:
    "Configure your digital event experience, compare Essential, Signature, Experience, and Bespoke packages, and generate an itemised INR estimate.",
};

export default async function BuildYourPackagePage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const resolved = await searchParams;
  const rawCategory = Array.isArray(resolved.category)
    ? resolved.category[0]
    : resolved.category;
  const rawPackage = Array.isArray(resolved.package)
    ? resolved.package[0]
    : resolved.package;

  const initialCategory = EVENT_CATEGORIES.some((c) => c.slug === rawCategory)
    ? (rawCategory as EventCategorySlug)
    : undefined;
  const initialPackage = PRICING_CONFIG.packages.some((p) => p.id === rawPackage)
    ? (rawPackage as PackageId)
    : undefined;

  const siteConfig = getSiteConfig();

  return (
    <section className="py-12 md:py-16 lg:py-20">
      <Container>
        <div className="mb-10 max-w-[64ch]">
          <p className="text-xs font-semibold tracking-[0.06em] text-muted-foreground">
            Interactive Package Configurator
          </p>
          <h1 className="mt-3 font-display text-[clamp(2.25rem,4.8vw,4rem)] leading-[1.06] tracking-[-0.025em] text-primary">
            Build your event package.
          </h1>
          <p className="mt-3 text-base leading-relaxed text-muted-foreground md:text-lg">
            Answer a few quick questions to get a recommended package, real-time
            itemised INR estimate, and printable quotation summary.
          </p>
        </div>

        <PackageBuilder
          initialCategory={initialCategory}
          initialPackage={initialPackage}
          whatsappNumber={siteConfig.contactChannels.whatsappNumber}
        />
      </Container>
    </section>
  );
}
