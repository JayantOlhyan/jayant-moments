import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { ProcessSteps } from "@/components/shared/ProcessSteps";
import { BrandLogo } from "@/components/shared/BrandLogo";
import { PROCESS_STEPS, SERVICES } from "@/data/studio";

export const metadata: Metadata = {
  title: "Studio & Process",
  description:
    "How Jayant Moments designs bespoke digital invitations, event websites, and keepsakes — purpose, scope boundaries, workflow, and craft language.",
};

const PALETTE_SWATCHES = [
  {
    name: "Warm Paper",
    role: "Primary ground & light type on plum",
    swatchClass: "bg-paper border border-border",
  },
  {
    name: "Deep Plum",
    role: "Display ink, primary actions & dark chapter",
    swatchClass: "bg-plum",
  },
  {
    name: "Soft Rose",
    role: "Celebratory folds & wedding surfaces",
    swatchClass: "bg-rose",
  },
  {
    name: "Calm Sage",
    role: "Corporate & executive event surfaces",
    swatchClass: "bg-sage",
  },
  {
    name: "Restrained Brass",
    role: "Decorative hairline & numeral detail only",
    swatchClass: "bg-brass",
  },
] as const;

export default function StudioPage() {
  return (
    <>
      <section className="border-b border-border py-12 md:py-16 lg:py-20">
        <Container>
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <p className="text-sm font-bold text-primary">The studio</p>
              <h1 className="mt-2 font-display text-[clamp(2.25rem,4.5vw,3.75rem)] leading-[1.1] tracking-[-0.02em] text-primary">
                Digital craft for life&apos;s meaningful gatherings.
              </h1>
              <p className="mt-5 max-w-[60ch] text-base leading-relaxed text-foreground md:text-lg">
                Jayant Moments is a service-led digital celebration studio.
                Rather than handing hosts a blank software builder, we design
                and assemble bespoke invitations, event websites, and keepsakes
                directly around your gathering.
              </p>
            </div>

            <div className="flex flex-col items-start rounded-[var(--radius-card)] border border-border bg-paper-raised p-8 lg:col-span-5">
              <BrandLogo
                variant="primary"
                tone="plum"
                className="w-[280px] max-w-full"
              />
              <p className="mt-5 text-base leading-relaxed text-foreground">
                Powered by Jayant Systems. Our primary launch focus is English
                for India-based and international hosts, with cultural and
                language needs discussed individually per project.
              </p>
            </div>
          </div>
        </Container>
      </section>

      <section className="py-12 md:py-16 lg:py-20">
        <Container>
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="rounded-[var(--radius-card)] border border-border bg-paper-raised p-6 md:p-8 lg:col-span-6">
              <h2 className="font-display text-3xl text-primary">
                What we create
              </h2>
              <ul className="mt-5 space-y-4">
                {SERVICES.map((service) => (
                  <li
                    key={service.id}
                    className="border-t border-border pt-4 first:border-t-0 first:pt-0"
                  >
                    <p className="font-display text-xl text-primary">
                      {service.title}
                    </p>
                    <p className="mt-1 text-base text-foreground">
                      {service.summary}
                    </p>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-[var(--radius-card)] border border-border bg-sage-soft/60 p-6 md:p-8 lg:col-span-6">
              <h2 className="font-display text-3xl text-primary">
                What sits outside studio scope
              </h2>
              <p className="mt-4 text-base leading-relaxed text-foreground">
                Clear boundaries help your celebration run smoothly without
                confusion:
              </p>
              <ul className="mt-4 space-y-3 text-base text-foreground">
                <li>
                  Physical event planning, venue booking, catering, photography,
                  florals, decor, and on-site coordination.
                </li>
                <li>
                  Self-serve design dashboards, customer login accounts, online
                  checkout, or preset package prices.
                </li>
                <li>
                  Bulk WhatsApp, SMS, or email broadcasts, guest databases, QR
                  check-in, ticketing, and seating software.
                </li>
              </ul>
            </div>
          </div>
        </Container>
      </section>

      {/* Craft & Material Language Specimen */}
      <section className="border-t border-border bg-paper-raised py-12 md:py-16 lg:py-20">
        <Container>
          <div className="max-w-[58ch]">
            <p className="text-sm font-bold text-primary">
              Craft &amp; material language
            </p>
            <h2 className="mt-2 font-display text-[clamp(2rem,4vw,3.25rem)] leading-[1.12] text-primary">
              Collected Moments — type and surface discipline.
            </h2>
            <p className="mt-3 text-base leading-relaxed text-foreground">
              Every project starts from warm paper, deep plum, and readable
              typography before a single photograph or ornament is added.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="flex flex-col justify-between rounded-[var(--radius-card)] border border-border bg-background p-6 md:p-8 lg:col-span-6">
              <div>
                <p className="text-xs font-bold text-muted-foreground">
                  Display &amp; editorial voice — Lora
                </p>
                <p className="mt-4 font-display text-4xl leading-[1.12] text-primary md:text-5xl">
                  Every occasion. Every memory.
                </p>
              </div>

              <div className="mt-8 border-t border-border pt-5">
                <p className="text-xs font-bold text-muted-foreground">
                  Practical guest details — Instrument Sans
                </p>
                <p className="mt-2 max-w-[52ch] text-base leading-relaxed text-foreground">
                  Measured line heights, 16px+ mobile body text, and clear link
                  contrast ensure schedules and directions remain legible for
                  every generation.
                </p>
              </div>
            </div>

            <div className="rounded-[var(--radius-card)] border border-border bg-background p-6 md:p-8 lg:col-span-6">
              <p className="text-xs font-bold text-muted-foreground">
                Surface &amp; tone system
              </p>
              <ul className="mt-4 divide-y divide-border">
                {PALETTE_SWATCHES.map((item) => (
                  <li
                    key={item.name}
                    className="flex items-center gap-4 py-3 first:pt-0 last:pb-0"
                  >
                    <span
                      aria-hidden="true"
                      className={`size-10 shrink-0 rounded-[var(--radius-control)] ${item.swatchClass}`}
                    />
                    <div>
                      <p className="font-bold text-primary">{item.name}</p>
                      <p className="text-sm text-muted-foreground">
                        {item.role}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Container>
      </section>

      <section className="border-t border-border py-12 md:py-16 lg:py-20">
        <Container>
          <div className="max-w-[58ch]">
            <p className="text-sm font-bold text-primary">Process</p>
            <h2 className="mt-2 font-display text-[clamp(2rem,4vw,3.25rem)] leading-[1.12] text-primary">
              Four steps from initial brief to launch.
            </h2>
          </div>

          <div className="mt-8">
            <ProcessSteps steps={PROCESS_STEPS} />
          </div>

          <div className="mt-10 flex flex-wrap gap-4">
            <Link
              href="/inquire"
              className="inline-flex min-h-12 items-center justify-center rounded-[var(--radius-control)] bg-primary px-6 py-3 text-base font-bold text-primary-foreground transition-colors hover:bg-plum-hover"
            >
              Tell us about your occasion
            </Link>
            <Link
              href="/work"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-[var(--radius-control)] border border-primary bg-background px-5 py-3 text-base font-bold text-primary transition-colors hover:bg-rose-soft"
            >
              <span>Inspect studio concepts</span>
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
        </Container>
      </section>
    </>
  );
}
