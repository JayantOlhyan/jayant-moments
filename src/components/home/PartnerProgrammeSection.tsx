import Link from "next/link";
import { ArrowRight, Handshake } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { EditorialReveal } from "@/components/motion/MotionPrimitives";
import { PARTNER_VERTICALS } from "@/data/partners";

export function PartnerProgrammeSection() {
  return (
    <section
      id="partners"
      data-surface="plum"
      aria-labelledby="partners-heading"
      className="jm-grain bg-plum py-16 text-paper md:py-24"
    >
      <Container className="relative z-10">
        <EditorialReveal className="grid gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-6">
            <span className="inline-flex items-center gap-2 rounded-full border border-paper/25 px-3.5 py-1.5 text-xs font-bold text-rose">
              <Handshake className="size-4" aria-hidden="true" />
              B2B Partner Programme
            </span>
            <h2
              id="partners-heading"
              className="jm-section-title mt-4 text-paper"
            >
              Built to complement planners, photographers, and venues.
            </h2>
            <p className="mt-4 max-w-[48ch] text-base leading-relaxed text-paper/85 md:text-lg">
              Offer connected digital invitations, RSVPs, QR photo sharing, and
              private galleries to your clients—via 15%–20% referral commissions,
              wholesale reseller rates (from ₹2,199), or white-label agreements.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                href="/partners"
                className="jm-btn-interactive group inline-flex min-h-12 items-center gap-2 rounded-full bg-paper px-6 py-3 text-sm font-bold text-plum hover:bg-rose"
              >
                Explore partnership opportunities
                <ArrowRight
                  className="size-4 transition-transform duration-200 group-hover:translate-x-0.5 motion-reduce:transform-none"
                  aria-hidden="true"
                />
              </Link>
              <Link
                href="/partners#apply"
                className="jm-btn-interactive inline-flex min-h-12 items-center rounded-full border border-paper/35 px-6 py-3 text-sm font-bold text-paper hover:border-paper hover:bg-paper/10"
              >
                Apply as a partner
              </Link>
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 lg:col-span-6">
            {PARTNER_VERTICALS.map((vertical) => (
              <Link
                key={vertical.slug}
                href={`/partners/${vertical.slug}`}
                className="rounded-[22px] border border-paper/14 bg-plum-surface/70 p-5 ring-1 ring-inset ring-paper/8 transition-[border-color,transform] duration-200 hover:-translate-y-0.5 hover:border-rose/60 sm:p-6"
              >
                <p className="text-xs font-bold text-rose">
                  {vertical.audienceLabel}
                </p>
                <h3 className="mt-1.5 font-display text-xl text-paper">
                  {vertical.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-paper/80">
                  {vertical.subheadline}
                </p>
              </Link>
            ))}
          </div>
        </EditorialReveal>
      </Container>
    </section>
  );
}
