import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { EditorialReveal } from "@/components/motion/MotionPrimitives";
import { PRODUCT_FAMILIES } from "@/data/product-families";
import { formatInr } from "@/data/pricing";

export const metadata: Metadata = {
  title: "Solutions Ecosystem — 12 Product Families",
  description:
    "Explore Jayant Moments' 12 connected product families: Moments Invite, RSVP, Live, Gallery, Story, Access, Engage, Connect, Business, Campus, Partner, and Legacy.",
};

export default function SolutionsPage() {
  return (
    <section className="py-12 md:py-16 lg:py-20">
      <Container>
        <EditorialReveal className="grid gap-6 border-b border-border pb-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold tracking-[0.06em] text-muted-foreground">
              Jayant Moments ecosystem
            </p>
            <h1 className="mt-3 font-display text-[clamp(2.5rem,5vw,4.5rem)] leading-[1.06] tracking-[-0.03em] text-primary">
              Twelve connected solutions under one studio.
            </h1>
          </div>
          <p className="max-w-[48ch] text-base leading-relaxed text-muted-foreground lg:col-span-5 md:text-lg">
            Every product family is designed to work together—from your first
            digital invitation to live QR photo sharing and long-term memory
            archives.
          </p>
        </EditorialReveal>

        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {PRODUCT_FAMILIES.map((family) => (
            <article
              key={family.id}
              className="flex flex-col justify-between rounded-[24px] border border-border bg-paper-raised p-6 shadow-[var(--shadow-soft)]"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-full border border-border bg-background px-3 py-1 text-xs font-bold text-muted-foreground">
                    {family.lifecycleStages.join(" · ")}
                  </span>
                  <span className="text-xs font-semibold text-muted-foreground">
                    {family.availability === "available"
                      ? "Available"
                      : family.availability === "scoped-delivery"
                        ? "Scoped delivery"
                        : "Roadmap"}
                  </span>
                </div>

                <h2 className="mt-4 font-display text-2xl text-primary">
                  {family.name}
                </h2>
                <p className="mt-1 text-sm font-semibold text-muted-foreground">
                  {family.tagline}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {family.summary}
                </p>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-border pt-4">
                <span className="text-sm font-bold text-primary">
                  {family.startingPriceInr
                    ? `From ${formatInr(family.startingPriceInr)}`
                    : "Custom scope"}
                </span>
                <Link
                  href={`/solutions/${family.slug}`}
                  className="inline-flex min-h-11 items-center gap-1.5 rounded-full bg-primary px-4 py-2 text-xs font-bold text-primary-foreground transition-colors hover:bg-plum-hover"
                >
                  Explore
                  <ArrowUpRight className="size-3.5" aria-hidden="true" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
