import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { PRICING_CONFIG, formatInr } from "@/data/pricing";
import { FixedPackages } from "@/components/FixedPackages";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Pricing & Packages (INR)",
  description:
    "Transparent proposed launch pricing for Jayant Moments digital invitations, event websites, QR photo sharing, and bespoke event technology.",
};

export default function PricingPage() {
  return (
    <section className="py-12 md:py-16 lg:py-20">
      <Container>
        <FixedPackages />
        <div className="grid gap-6 border-b border-border pb-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold tracking-[0.06em] text-muted-foreground">
              Transparent INR pricing
            </p>
            <h2 className="mt-3 font-display text-[clamp(2.5rem,5vw,4.5rem)] leading-[1.06] tracking-[-0.03em] text-primary">
              Custom project estimates
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-base leading-relaxed text-muted-foreground">
              {PRICING_CONFIG.pricingStatusNote} {PRICING_CONFIG.taxConfig.disclosure}
            </p>
            <Link
              href="/build-your-package"
              className="mt-4 inline-flex min-h-11 items-center gap-2 rounded-full bg-primary px-6 py-2.5 text-sm font-bold text-primary-foreground transition-colors hover:bg-plum-hover"
            >
              Open Interactive Package Builder
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
        </div>

        {/* 4 Core Retail Packages */}
        <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {PRICING_CONFIG.packages.map((pkg) => (
            <article
              key={pkg.id}
              data-surface={pkg.featured ? "plum" : undefined}
              className={cn(
                "flex flex-col rounded-[28px] border p-6 shadow-[var(--shadow-soft)]",
                pkg.featured
                  ? "border-brass/40 bg-plum text-paper"
                  : "border-border bg-paper-raised text-foreground",
              )}
            >
              <h2
                className={cn(
                  "font-display text-3xl",
                  pkg.featured ? "text-rose" : "text-primary",
                )}
              >
                {pkg.name}
              </h2>
              <p
                className={cn(
                  "mt-2 text-sm",
                  pkg.featured ? "text-paper/80" : "text-muted-foreground",
                )}
              >
                {pkg.tagline}
              </p>

              <div
                className={cn(
                  "my-5 border-y py-4",
                  pkg.featured ? "border-paper/20" : "border-border",
                )}
              >
                <p className="font-display text-3xl">
                  {pkg.isStartingAt ? "From " : ""}
                  {formatInr(pkg.retailPriceInr)}
                </p>
                <p className={cn("mt-1 text-xs", pkg.featured ? "text-rose" : "text-muted-foreground")}>
                  {pkg.hostingLabel}
                  {pkg.storageAllowanceGb && pkg.storageAllowanceGb > 0
                    ? ` · ${pkg.storageAllowanceGb} GB storage`
                    : ""}
                </p>
              </div>

              <ul className="space-y-2.5 text-sm">
                {pkg.features.map((feat) => (
                  <li key={feat} className="flex items-start gap-2.5">
                    <Check
                      className={cn(
                        "mt-0.5 size-4 shrink-0",
                        pkg.featured ? "text-rose" : "text-muted-foreground",
                      )}
                      aria-hidden="true"
                    />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>

              <Link
                href={`/build-your-package?package=${pkg.id}`}
                className={cn(
                  "mt-auto inline-flex min-h-12 w-full items-center justify-center rounded-full px-5 py-3 text-sm font-bold transition-colors",
                  pkg.featured
                    ? "mt-6 bg-paper text-plum hover:bg-rose"
                    : "mt-6 bg-primary text-primary-foreground hover:bg-plum-hover",
                )}
              >
                Configure {pkg.name}
              </Link>
            </article>
          ))}
        </div>

        {/* Event-Specific Starting Prices */}
        <div className="mt-16">
          <h2 className="font-display text-3xl text-primary">
            Event-specific starting prices
          </h2>
          <p className="mt-2 text-sm text-muted-foreground">
            Indicative starting investments per event type. Final scope is tailored
            in your written quotation.
          </p>
          <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {PRICING_CONFIG.eventStartingPrices.map((item) => (
              <div
                key={item.id}
                className="flex items-start justify-between gap-4 rounded-[18px] border border-border bg-paper-raised p-4"
              >
                <div>
                  <p className="font-bold text-primary">{item.label}</p>
                  {item.note ? (
                    <p className="mt-1 text-xs text-muted-foreground">{item.note}</p>
                  ) : null}
                </div>
                <span className="shrink-0 font-display text-xl text-primary">
                  {formatInr(item.startingPriceInr)}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Add-Ons */}
        <div id="add-ons" className="mt-16">
          <h2 className="font-display text-3xl text-primary">
            Optional add-ons &amp; extensions
          </h2>
          <p className="mt-2 text-sm text-muted-foreground">
            Our Package Builder automatically waives add-on charges for features
            already included in your chosen package.
          </p>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {PRICING_CONFIG.addOns.map((addOn) => (
              <div
                key={addOn.id}
                className="flex flex-col justify-between rounded-[20px] border border-border bg-paper-raised p-5"
              >
                <div>
                  <p className="text-xs font-bold text-muted-foreground">{addOn.lifecycleStage}</p>
                  <h3 className="mt-1 font-display text-xl text-primary">{addOn.name}</h3>
                  <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                    {addOn.description}
                  </p>
                </div>
                <div className="mt-4 border-t border-border pt-3 text-sm font-bold text-primary">
                  {addOn.customQuote || addOn.minPriceInr === null
                    ? "Custom quotation"
                    : addOn.maxPriceInr && addOn.maxPriceInr > addOn.minPriceInr
                      ? `${formatInr(addOn.minPriceInr)} – ${formatInr(addOn.maxPriceInr)}`
                      : `${addOn.isStartingAt ? "From " : ""}${formatInr(addOn.minPriceInr)}`}
                  <span className="ml-1 text-xs font-normal text-muted-foreground">
                    ({addOn.unitLabel})
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
