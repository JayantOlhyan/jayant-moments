"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { EditorialReveal } from "@/components/motion/MotionPrimitives";
import { PRICING_CONFIG, formatInr } from "@/data/pricing";
import { cn } from "@/lib/utils";

export function PackagesSection() {
  return (
    <section
      id="packages"
      aria-labelledby="packages-heading"
      className="border-y border-border bg-rose/25 py-16 md:py-24"
    >
      <Container>
        <EditorialReveal>
          <div className="mb-12 grid gap-6 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p className="text-xs font-medium tracking-[0.06em] text-muted-foreground">
                Transparent launch pricing
              </p>
              <h2
                id="packages-heading"
                className="mt-3 font-display text-[clamp(2.25rem,4.6vw,4.25rem)] leading-[1.04] tracking-[-0.025em] text-primary"
              >
                Four clear packages.
              </h2>
            </div>

            <div className="lg:col-span-5">
              <p className="max-w-[46ch] text-base leading-relaxed text-muted-foreground md:text-lg">
                {PRICING_CONFIG.pricingStatusNote}
              </p>
              <div className="mt-4 flex flex-wrap gap-3">
                <Link
                  href="/pricing"
                  className="inline-flex min-h-11 items-center gap-2 rounded-full border border-border bg-paper-raised px-4 py-2 text-sm font-bold text-primary transition-colors hover:bg-primary hover:text-primary-foreground"
                >
                  Full pricing &amp; add-ons →
                </Link>
                <Link
                  href="/build-your-package"
                  className="inline-flex min-h-11 items-center gap-2 rounded-full bg-primary px-4 py-2 text-sm font-bold text-primary-foreground transition-colors hover:bg-plum-hover"
                >
                  Configure custom quote
                </Link>
              </div>
            </div>
          </div>
        </EditorialReveal>

        <div className="grid items-stretch gap-5 md:grid-cols-2 xl:grid-cols-4">
          {PRICING_CONFIG.packages.map((tier, idx) => (
            <EditorialReveal key={tier.id} delay={0.04 * idx}>
              <div
                data-surface={tier.featured ? "plum" : undefined}
                className={cn(
                  "relative flex h-full flex-col gap-5 rounded-[28px] border p-6 transition-transform duration-300 hover:-translate-y-1 sm:p-7",
                  tier.featured
                    ? "jm-grain overflow-hidden border-brass/40 bg-plum text-paper shadow-[var(--shadow-paper)]"
                    : "border-border bg-paper-raised text-foreground shadow-[var(--shadow-soft)]",
                )}
              >
                {tier.badge ? (
                  <span className="self-start rounded-full bg-rose px-3 py-1 text-[11px] font-bold tracking-[0.04em] text-plum">
                    {tier.badge}
                  </span>
                ) : null}

                <div className="relative z-10">
                  <h3
                    className={cn(
                      "font-display text-3xl leading-none",
                      tier.featured ? "italic text-rose" : "text-primary",
                    )}
                  >
                    {tier.name}
                  </h3>
                  <p
                    className={cn(
                      "mt-3 text-sm leading-relaxed",
                      tier.featured ? "text-paper/80" : "text-muted-foreground",
                    )}
                  >
                    {tier.tagline}
                  </p>
                </div>

                <div
                  className={cn(
                    "relative z-10 border-y py-4",
                    tier.featured ? "border-paper/20" : "border-border",
                  )}
                >
                  <p
                    className={cn(
                      "font-display text-3xl",
                      tier.featured ? "text-paper" : "text-primary",
                    )}
                  >
                    {tier.isStartingAt ? "From " : ""}
                    {formatInr(tier.retailPriceInr)}
                  </p>
                  <p
                    className={cn(
                      "mt-1 text-xs font-medium",
                      tier.featured ? "text-rose" : "text-muted-foreground",
                    )}
                  >
                    {tier.hostingLabel}
                    {tier.storageAllowanceGb && tier.storageAllowanceGb > 0
                      ? ` · ${tier.storageAllowanceGb} GB storage`
                      : ""}
                  </p>
                </div>

                <ul className="relative z-10 space-y-2.5 text-sm">
                  {tier.features.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span
                        aria-hidden="true"
                        className={cn(
                          "mt-2 size-1.5 shrink-0 rounded-full",
                          tier.featured ? "bg-rose" : "bg-brass",
                        )}
                      />
                      <span className={tier.featured ? "text-paper/90" : "text-foreground"}>
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>

                <Link
                  href={`/build-your-package?package=${tier.id}`}
                  className={cn(
                    "relative z-10 mt-auto inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-bold transition-colors",
                    tier.featured
                      ? "bg-paper text-plum hover:bg-rose"
                      : "bg-primary text-primary-foreground hover:bg-plum-hover",
                  )}
                >
                  Select {tier.name}
                  <ArrowUpRight className="size-4" aria-hidden="true" />
                </Link>
              </div>
            </EditorialReveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
