"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { EditorialReveal } from "@/components/motion/MotionPrimitives";
import { useHomeExperience } from "@/components/home/HomeExperienceProvider";
import { SCOPE_TIERS } from "@/data/home-showcase";
import { cn } from "@/lib/utils";

export function PackagesSection() {
  const { openBuilder } = useHomeExperience();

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
              <p className="text-xs font-medium tracking-[0.06em] text-brass">Scope tiers</p>
              <h2
                id="packages-heading"
                className="mt-3 font-display text-[clamp(2.25rem,4.6vw,4.25rem)] leading-[1.04] tracking-[-0.025em] text-primary"
              >
                Choose your celebration.
              </h2>
            </div>

            <div className="lg:col-span-5">
              <p className="max-w-[44ch] text-base leading-relaxed text-muted-foreground md:text-lg">
                Every project is scoped individually after your brief — these three
                starting shapes show how we structure digital invitations, event
                sites, and keepsakes.
              </p>
              <Link
                href="/services"
                className="mt-4 inline-flex min-h-11 items-center gap-2 rounded-full border border-border bg-paper-raised px-4 py-2 text-sm font-bold text-primary transition-colors hover:bg-primary hover:text-primary-foreground"
              >
                View detailed service scope →
              </Link>
            </div>
          </div>
        </EditorialReveal>

        <div className="grid items-stretch gap-5 lg:grid-cols-3">
          {SCOPE_TIERS.map((tier, idx) => (
            <EditorialReveal key={tier.id} delay={0.05 * idx}>
              <div
                data-surface={tier.featured ? "plum" : undefined}
                className={cn(
                  "relative flex h-full flex-col gap-5 rounded-[28px] border p-7 transition-transform duration-300 hover:-translate-y-1 sm:p-9",
                  tier.featured
                    ? "jm-grain overflow-hidden border-brass/40 bg-plum text-paper shadow-[var(--shadow-paper)]"
                    : "border-border bg-paper-raised text-foreground shadow-[var(--shadow-soft)]",
                )}
              >
                {tier.badge ? (
                  <span className="absolute top-5 right-5 z-10 rounded-full bg-rose px-3 py-1 text-[11px] font-bold tracking-[0.04em] text-plum">
                    {tier.badge}
                  </span>
                ) : null}

                <div className="relative z-10">
                  <h3
                    className={cn(
                      "font-display text-4xl leading-none",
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
                    {tier.subtitle}
                  </p>
                </div>

                <div
                  className={cn(
                    "relative z-10 border-y py-4 font-display text-xl",
                    tier.featured
                      ? "border-paper/20 text-paper"
                      : "border-border text-primary",
                  )}
                >
                  {tier.scopeLabel}
                </div>

                <ul className="relative z-10 space-y-3 text-sm">
                  {tier.deliverables.map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <span
                        aria-hidden="true"
                        className={cn(
                          "mt-2 size-2 shrink-0 rounded-full",
                          tier.featured ? "bg-rose" : "bg-brass",
                        )}
                      />
                      <span className={tier.featured ? "text-paper/90" : "text-foreground"}>
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>

                <button
                  type="button"
                  onClick={() =>
                    openBuilder({
                      creating: tier.presetCreating,
                      tier: tier.name,
                    })
                  }
                  className={cn(
                    "relative z-10 mt-auto inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-bold transition-colors",
                    tier.featured
                      ? "bg-paper text-plum hover:bg-rose"
                      : "bg-primary text-primary-foreground hover:bg-plum-hover",
                  )}
                >
                  {tier.ctaLabel}
                  <ArrowUpRight className="size-4" aria-hidden="true" />
                </button>
              </div>
            </EditorialReveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
