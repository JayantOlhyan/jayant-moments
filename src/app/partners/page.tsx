import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { PARTNER_MODELS, PARTNER_VERTICALS } from "@/data/partners";
import { PRICING_CONFIG, formatInr } from "@/data/pricing";
import { PartnerApplicationForm } from "@/components/partners/PartnerApplicationForm";

export const metadata: Metadata = {
  title: "B2B Partner Programme — Planners, Photographers & Venues",
  description:
    "Partner with Jayant Moments: referral commissions (15%–20%), wholesale reseller pricing (₹2,199–₹31,999+), and white-label digital event infrastructure.",
};

export default function PartnersPage() {
  return (
    <section className="py-12 md:py-16 lg:py-20">
      <Container>
        <div className="grid gap-8 border-b border-border pb-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold tracking-[0.06em] text-muted-foreground">
              B2B Partner Programme
            </p>
            <h1 className="mt-3 font-display text-[clamp(2.5rem,5vw,4.5rem)] leading-[1.06] tracking-[-0.03em] text-primary">
              We build the digital infrastructure. You own the event.
            </h1>
          </div>
          <p className="max-w-[48ch] text-base leading-relaxed text-muted-foreground lg:col-span-5 md:text-lg">
            Jayant Moments never competes with wedding planners, photographers,
            venues, or event agencies. Partner with us to deliver cohesive
            digital experiences and earn recurring margins.
          </p>
        </div>

        {/* 5 Verticals */}
        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {PARTNER_VERTICALS.map((v) => (
            <Link
              key={v.slug}
              href={`/partners/${v.slug}`}
              className="flex flex-col justify-between rounded-[24px] border border-border bg-paper-raised p-6 transition-colors hover:border-primary"
            >
              <div>
                <p className="text-xs font-bold text-muted-foreground">{v.audienceLabel}</p>
                <h2 className="mt-2 font-display text-2xl text-primary">{v.title}</h2>
                <p className="mt-2 text-sm text-muted-foreground">{v.subheadline}</p>
              </div>
              <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-primary underline underline-offset-4">
                Explore {v.title} funnel <ArrowRight className="size-4" aria-hidden="true" />
              </span>
            </Link>
          ))}
        </div>

        {/* 4 Partnership Models */}
        <div className="mt-14">
          <h2 className="font-display text-3xl text-primary">
            Four partnership models
          </h2>
          <p className="mt-2 text-sm text-muted-foreground">
            Referral commissions and wholesale reseller margins do not stack.
          </p>
          <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {PARTNER_MODELS.map((model) => (
              <div
                key={model.id}
                className="rounded-[22px] border border-border bg-paper-raised p-5"
              >
                <p className="text-xs font-bold text-muted-foreground">{model.rateLabel}</p>
                <h3 className="mt-1.5 font-display text-xl text-primary">{model.name}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{model.summary}</p>
                <p className="mt-3 border-t border-border pt-3 text-xs text-foreground">
                  {model.rules}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Proposed Wholesale Table */}
        <div className="mt-14 rounded-[28px] border border-border bg-paper-raised p-6 sm:p-8">
          <h2 className="font-display text-2xl text-primary">
            Proposed wholesale pricing (Reseller model)
          </h2>
          <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {PRICING_CONFIG.packages.map((pkg) => (
              <div
                key={pkg.id}
                className="rounded-[18px] border border-border bg-background p-4"
              >
                <p className="font-display text-xl text-primary">{pkg.name}</p>
                <p className="mt-2 text-sm">
                  Wholesale:{" "}
                  <strong className="text-primary">
                    {pkg.isStartingAt ? "From " : ""}
                    {formatInr(pkg.wholesalePriceInr)}
                  </strong>
                </p>
                <p className="mt-1 text-xs text-muted-foreground">
                  Suggested retail: {pkg.isStartingAt ? "From " : ""}
                  {formatInr(pkg.suggestedRetailInr)}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Application Form */}
        <div className="mt-14">
          <PartnerApplicationForm />
        </div>
      </Container>
    </section>
  );
}
