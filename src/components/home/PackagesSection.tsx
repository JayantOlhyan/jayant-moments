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
      className="border-y border-border bg-parchment/65 py-16 md:py-24"
    >
      <Container>
        <EditorialReveal>
          <div className="mb-9 grid gap-5 lg:grid-cols-12 lg:items-end lg:gap-10 md:mb-11">
            <div className="lg:col-span-7">
              <p className="jm-kicker text-muted-foreground">
                Transparent launch pricing
              </p>
              <h2
                id="packages-heading"
                className="jm-section-title mt-2.5 text-primary"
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
                  className="jm-btn-interactive inline-flex min-h-11 items-center gap-2 rounded-full border border-border bg-paper-raised px-4 py-2 text-sm font-bold text-primary hover:bg-primary hover:text-primary-foreground"
                >
                  Full pricing &amp; add-ons →
                </Link>
                <Link
                  href="/build-your-package"
                  className="jm-btn-interactive inline-flex min-h-11 items-center gap-2 rounded-full bg-primary px-4 py-2 text-sm font-bold text-primary-foreground hover:bg-plum-hover"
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
                    : "border-border/75 bg-paper-raised text-foreground shadow-[var(--shadow-soft)]",
                )}
              >
                <div className="relative z-10 flex min-h-7 items-center">
                  {tier.badge ? (
                    <span className="rounded-full bg-rose px-3 py-1 text-[11px] font-bold tracking-[0.04em] text-plum">
                      {tier.badge}
                    </span>
                  ) : null}
                </div>

                <div className="relative z-10 xl:min-h-[108px]">
                  <h3
                    className={cn(
                      "font-display text-[2.125rem] leading-none",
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
                      "font-display text-[2.25rem] font-medium leading-none tracking-[-0.015em] tabular-nums",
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
                    "jm-btn-interactive group relative z-10 mt-auto inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-bold",
                    tier.featured
                      ? "bg-paper text-plum hover:bg-rose"
                      : "bg-primary text-primary-foreground hover:bg-plum-hover",
                  )}
                >
                  Select {tier.name}
                  <ArrowUpRight
                    className="size-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transform-none"
                    aria-hidden="true"
                  />
                </Link>
              </div>
            </EditorialReveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
