import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { EditorialReveal } from "@/components/motion/MotionPrimitives";
import { PRODUCT_FAMILIES } from "@/data/product-families";
import { formatInr } from "@/data/pricing";

export function ProductEcosystemSection() {
  return (
    <section
      id="ecosystem"
      aria-labelledby="ecosystem-heading"
      className="bg-background py-16 md:py-24"
    >
      <Container>
        <EditorialReveal className="mb-10 grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold tracking-[0.06em] text-muted-foreground">
              12-module product ecosystem
            </p>
            <h2
              id="ecosystem-heading"
              className="mt-3 font-display text-[clamp(2.25rem,4.5vw,3.75rem)] leading-[1.06] tracking-[-0.025em] text-primary"
            >
              One studio,{" "}
              <span className="italic text-muted-foreground">twelve connected capabilities.</span>
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-base leading-relaxed text-muted-foreground">
              Every capability belongs to Jayant Moments—allowing families,
              schools, corporates, and partners to start small and expand cleanly.
            </p>
            <Link
              href="/solutions"
              className="mt-4 inline-flex min-h-11 items-center gap-2 text-sm font-bold text-primary underline underline-offset-4"
            >
              Browse all 12 solutions →
            </Link>
          </div>
        </EditorialReveal>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {PRODUCT_FAMILIES.map((family) => (
            <Link
              key={family.id}
              href={`/solutions/${family.slug}`}
              className="group flex flex-col justify-between rounded-[22px] border border-border bg-paper-raised p-5 transition-colors duration-200 hover:border-primary"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-bold text-muted-foreground">
                    {family.availability === "available"
                      ? "Available"
                      : family.availability === "scoped-delivery"
                        ? "Scoped delivery"
                        : "Roadmap"}
                  </span>
                  <ArrowUpRight
                    className="size-4 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-primary"
                    aria-hidden="true"
                  />
                </div>
                <h3 className="mt-2 font-display text-xl text-primary">
                  {family.name}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {family.tagline}
                </p>
              </div>

              <div className="mt-4 border-t border-border/70 pt-3 text-xs font-bold text-primary">
                {family.startingPriceInr
                  ? `From ${formatInr(family.startingPriceInr)}`
                  : "Custom scope"}
              </div>
            </Link>
          ))}
        </div>
      </Container>
    </section>
  );
}
