"use client";

import Link from "next/link";
import { ArrowRight, ArrowUpRight, Check, Printer } from "lucide-react";
import type { DemoExperience } from "@/data/demos";
import { PRODUCT_FAMILIES } from "@/data/product-families";
import { SERVICE_CATALOG } from "@/data/service-catalog";
import { formatInr, getAddOnById, getPackageById } from "@/data/pricing";

export function DemoProposalDossier({ demo }: { demo: DemoExperience }) {
  const pkg = getPackageById(demo.recommendedPackageId);
  const addOns = demo.proposal.optionalAddOnIds
    .map((id) => getAddOnById(id))
    .filter((a): a is NonNullable<typeof a> => Boolean(a));
  const connectedServices = SERVICE_CATALOG.filter((s) =>
    demo.relatedServiceSlugs.includes(s.slug),
  );
  const connectedFamilies = PRODUCT_FAMILIES.filter((f) =>
    demo.productFamilyIds.includes(f.id),
  );

  return (
    <div className="space-y-8">
      {/* Proposal Masthead */}
      <div
        data-surface="plum"
        className="jm-grain rounded-[28px] border border-brass/35 bg-plum p-7 text-paper shadow-[var(--shadow-paper)] sm:p-10"
      >
        <div className="relative z-10 flex flex-wrap items-start justify-between gap-6 border-b border-paper/15 pb-7">
          <div className="max-w-[58ch]">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-rose">
              Client Proposal Dossier · {demo.proposal.proposalCode}
            </p>
            <h2 className="mt-2 font-display text-3xl leading-tight text-paper sm:text-4xl">
              {demo.title}
            </h2>
            <p className="mt-2 text-sm text-paper/85">
              Prepared for: <strong className="text-paper">{demo.proposal.preparedFor}</strong>
            </p>
          </div>

          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex min-h-11 items-center gap-2 rounded-full border border-paper/30 bg-plum-surface px-5 py-2 text-xs font-bold text-paper transition-colors hover:border-paper hover:bg-paper hover:text-plum"
          >
            <Printer className="size-4" aria-hidden="true" />
            Print / Save Proposal
          </button>
        </div>

        <div className="relative z-10 mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-[18px] border border-paper/15 bg-plum-surface/70 p-4">
            <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-rose">
              Recommended Tier
            </p>
            <p className="mt-1 font-display text-2xl tabular-nums text-paper">
              {pkg?.name ?? "Experience"}{" "}
              {pkg ? (
                <span>
                  · {pkg.isStartingAt ? "From " : ""}
                  {formatInr(pkg.retailPriceInr)}
                </span>
              ) : null}
            </p>
          </div>

          <div className="rounded-[18px] border border-paper/15 bg-plum-surface/70 p-4">
            <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-rose">
              Studio Turnaround
            </p>
            <p className="mt-1 text-sm font-semibold text-paper">
              {demo.proposal.estimatedTurnaround}
            </p>
          </div>

          <div className="rounded-[18px] border border-paper/15 bg-plum-surface/70 p-4">
            <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-rose">
              Hosting &amp; Storage
            </p>
            <p className="mt-1 text-sm font-semibold text-paper">
              {demo.proposal.hostingAndStorage}
            </p>
          </div>

          <div className="rounded-[18px] border border-paper/15 bg-plum-surface/70 p-4">
            <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-rose">
              Review &amp; Revisions
            </p>
            <p className="mt-1 text-sm font-semibold text-paper">
              {demo.proposal.revisionPolicy}
            </p>
          </div>
        </div>
      </div>

      {/* Before / During / After Lifecycle Deliverables */}
      <div className="grid gap-5 lg:grid-cols-3">
        {[
          {
            eyebrow: "Chapter 01 · Before the occasion",
            title: "First Impression & Guest Clarity",
            items: demo.proposal.beforeDeliverables,
          },
          {
            eyebrow: "Chapter 02 · During the occasion",
            title: "Live Participation & Coordination",
            items: demo.proposal.duringDeliverables,
          },
          {
            eyebrow: "Chapter 03 · After the occasion",
            title: "Keepsakes, Archives & Continuity",
            items: demo.proposal.afterDeliverables,
          },
        ].map((col) => (
          <section
            key={col.title}
            className="rounded-[24px] border border-border bg-paper-raised p-6"
          >
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-brass-ink">
              {col.eyebrow}
            </p>
            <h3 className="mt-2 font-display text-2xl text-primary">
              {col.title}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-foreground">
              {col.items.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <Check
                    className="mt-1 size-4 shrink-0 text-primary"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>

      {/* Production Milestones & Host Inputs Split */}
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="rounded-[24px] border border-border bg-paper-raised p-6 sm:p-7 lg:col-span-7">
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-brass-ink">
            Studio workflow
          </p>
          <h3 className="mt-1 font-display text-2xl text-primary">
            How this commission comes together
          </h3>
          <div className="mt-5 space-y-4">
            {demo.proposal.milestones.map((m) => (
              <div
                key={m.title}
                className="flex gap-4 border-t border-border pt-4 first:border-t-0 first:pt-0"
              >
                <span className="min-w-20 shrink-0 text-xs font-bold uppercase tracking-[0.12em] text-brass-ink">
                  {m.phase}
                </span>
                <div>
                  <p className="font-display text-xl text-primary">{m.title}</p>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {m.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-[24px] border border-border bg-parchment p-6 sm:p-7 lg:col-span-5">
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-brass-ink">
            Simple preparation
          </p>
          <h3 className="mt-1 font-display text-2xl text-primary">
            What you provide
          </h3>
          <p className="mt-2 text-sm text-muted-foreground">
            No technical expertise required—share these essentials and Jayant
            handles every layout, responsive detail, and launch check.
          </p>
          <ul className="mt-4 space-y-2.5 text-sm text-foreground">
            {demo.proposal.hostProvides.map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                <span
                  aria-hidden="true"
                  className="mt-2 size-1.5 shrink-0 rounded-full bg-brass-ink"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Optional Add-Ons */}
      {addOns.length > 0 ? (
        <div className="rounded-[24px] border border-border bg-paper-raised p-6 sm:p-7">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-brass-ink">
                Tailored extensions
              </p>
              <h3 className="mt-1 font-display text-2xl text-primary">
                Optional add-ons for this experience
              </h3>
            </div>
            <Link
              href="/pricing#add-ons"
              className="jm-link-editorial text-xs font-bold text-primary"
            >
              View full pricing &amp; add-ons →
            </Link>
          </div>
          <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {addOns.map((addOn) => (
              <div
                key={addOn.id}
                className="rounded-[18px] border border-border bg-background p-4"
              >
                <p className="font-bold text-primary">{addOn.name}</p>
                <p className="mt-1 text-xs font-bold tabular-nums text-brass-ink">
                  {addOn.customQuote || addOn.minPriceInr === null
                    ? "Custom quotation"
                    : `${addOn.isStartingAt ? "From " : ""}${formatInr(addOn.minPriceInr)} ${addOn.unitLabel}`}
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
                  {addOn.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      ) : null}

      {/* Connected Product Families & Services */}
      <div className="rounded-[24px] border border-border bg-background p-6 sm:p-7">
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-brass-ink">
              Connected architecture
            </p>
            <h3 className="mt-1 font-display text-2xl text-primary">
              Product families in this proposal
            </h3>
            <div className="mt-4 flex flex-wrap gap-2">
              {connectedFamilies.map((family) => (
                <Link
                  key={family.id}
                  href={`/solutions/${family.slug}`}
                  className="inline-flex min-h-10 items-center gap-1.5 rounded-full border border-border bg-paper-raised px-3.5 py-1.5 text-xs font-bold text-primary transition-colors hover:border-primary"
                >
                  {family.name}
                  <ArrowUpRight className="size-3.5" aria-hidden="true" />
                </Link>
              ))}
            </div>
          </div>

          <div className="lg:col-span-7">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-brass-ink">
              Services demonstrated ({connectedServices.length})
            </p>
            <div className="mt-3 grid gap-3 sm:grid-cols-2">
              {connectedServices.map((service) => (
                <Link
                  key={service.id}
                  href={`/services/${service.slug}`}
                  className="flex items-center justify-between gap-3 rounded-[16px] border border-border bg-paper-raised p-3.5 transition-colors hover:border-primary"
                >
                  <div className="min-w-0">
                    <p className="truncate text-sm font-bold text-primary">
                      {service.name}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {service.startingPriceInr
                        ? `From ${formatInr(service.startingPriceInr)}`
                        : "Scoped"}
                    </p>
                  </div>
                  <ArrowUpRight
                    className="size-4 shrink-0 text-primary"
                    aria-hidden="true"
                  />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Scope, Privacy & Commission CTA */}
      <div className="flex flex-col items-start justify-between gap-6 rounded-[24px] border border-border bg-rose-soft/45 p-6 sm:flex-row sm:items-center sm:p-7">
        <div className="max-w-[60ch]">
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-primary">
            Privacy &amp; commercial clarity
          </p>
          <p className="mt-1.5 text-sm leading-relaxed text-foreground">
            {demo.proposal.privacyAndScopeNote}
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Link
            href={`/build-your-package?category=${demo.eventCategorySlug}&package=${demo.recommendedPackageId}`}
            className="jm-btn-interactive inline-flex min-h-12 items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-bold text-primary-foreground hover:bg-plum-hover"
          >
            Customise this quotation
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
          <Link
            href={`/inquire?occasion=${demo.legacyOccasionSlug}`}
            className="inline-flex min-h-12 items-center rounded-full border border-primary bg-background px-5 py-3 text-sm font-bold text-primary hover:bg-paper-raised"
          >
            Start personal consultation
          </Link>
        </div>
      </div>
    </div>
  );
}
