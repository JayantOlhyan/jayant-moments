"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, FileText, Sparkles } from "lucide-react";
import { motion } from "motion/react";
import { EditorialPhoto } from "@/components/shared/EditorialPhoto";
import { BrandLogo } from "@/components/shared/BrandLogo";
import { DEMO_EXPERIENCES, getDemosByFamilyId } from "@/data/demos";
import { PRODUCT_FAMILIES } from "@/data/product-families";
import { SERVICE_CATALOG } from "@/data/service-catalog";
import { formatInr, getPackageById } from "@/data/pricing";
import { SPRING_SMOOTH } from "@/components/motion/MotionPrimitives";
import { cn } from "@/lib/utils";

type FilterId =
  | "all"
  | "weddings"
  | "personal-celebrations"
  | "educational-events"
  | "corporate-events"
  | "sports-entertainment"
  | "community-cultural"
  | "partner-legacy";

const FILTER_TABS: { id: FilterId; label: string }[] = [
  { id: "all", label: "All 14 Proposals" },
  { id: "weddings", label: "Weddings" },
  { id: "personal-celebrations", label: "Personal Celebrations" },
  { id: "educational-events", label: "Educational" },
  { id: "corporate-events", label: "Corporate" },
  { id: "sports-entertainment", label: "Sports" },
  { id: "community-cultural", label: "Community" },
  { id: "partner-legacy", label: "Partner & Legacy" },
];

export function DemosDirectoryClient() {
  const [filter, setFilter] = React.useState<FilterId>("all");

  const flagships = DEMO_EXPERIENCES.filter((d) => d.isFlagship);
  const filteredDemos =
    filter === "all"
      ? DEMO_EXPERIENCES
      : filter === "partner-legacy"
        ? DEMO_EXPERIENCES.filter(
            (d) =>
              d.slug === "white-label-partner-portal" ||
              d.slug === "post-event-keepsake-archive" ||
              d.slug === "live-qr-gallery",
          )
        : DEMO_EXPERIENCES.filter((d) => d.eventCategorySlug === filter);

  return (
    <div className="space-y-16">
      {/* 4 Flagship Proposals */}
      <div>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="jm-kicker text-brass-ink">
              Four flagship live proposals
            </p>
            <h2 className="mt-2 font-display text-3xl text-primary sm:text-4xl">
              Complete end-to-end demonstrations
            </h2>
          </div>
          <p className="max-w-[44ch] text-sm text-muted-foreground">
            Each flagship includes both the interactive guest experience (desktop &amp;
            mobile) and the complete Before / During / After client proposal dossier.
          </p>
        </div>

        <div className="mt-7 grid gap-6 md:grid-cols-2">
          {flagships.map((demo) => {
            const pkg = getPackageById(demo.recommendedPackageId);
            return (
              <article
                key={demo.slug}
                className="group flex flex-col justify-between overflow-hidden rounded-[28px] border border-primary/25 bg-paper-raised shadow-[var(--shadow-soft)]"
              >
                <div>
                  <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-border bg-plum">
                    {demo.mediaId ? (
                      <>
                        <EditorialPhoto
                          mediaId={demo.mediaId}
                          sizes="(min-width: 768px) 580px, 95vw"
                          fallbackLabel={demo.title}
                          className="jm-img-hover"
                        />
                        <div
                          aria-hidden="true"
                          className="absolute inset-0 bg-gradient-to-t from-plum/80 via-plum/20 to-transparent"
                        />
                      </>
                    ) : (
                      <div className="flex h-full flex-col items-center justify-center p-6 text-center text-paper">
                        <BrandLogo variant="monogram" tone="white" className="w-10" />
                        <p className="mt-3 font-display text-2xl text-rose">
                          {demo.headline}
                        </p>
                        <p className="mt-1 text-xs text-paper/80">
                          English &amp; हिन्दी Bilingual Edition
                        </p>
                      </div>
                    )}
                    <div className="absolute right-4 bottom-4 left-4 flex flex-wrap items-center justify-between gap-2">
                      <span className="rounded-full bg-paper/95 px-3 py-1 text-[11px] font-bold text-plum">
                        {demo.editionTag}
                      </span>
                      {pkg ? (
                        <span className="rounded-full bg-plum/90 px-3 py-1 text-[11px] font-bold tabular-nums text-paper">
                          {pkg.name} · {pkg.isStartingAt ? "From " : ""}
                          {formatInr(pkg.retailPriceInr)}
                        </span>
                      ) : null}
                    </div>
                  </div>

                  <div className="p-6 sm:p-7">
                    <h3 className="font-display text-2xl text-primary sm:text-3xl">
                      {demo.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                      {demo.summary}
                    </p>
                    <ul className="mt-4 flex flex-wrap gap-1.5">
                      {demo.highlights.map((h) => (
                        <li
                          key={h}
                          className="rounded-full border border-border bg-background px-3 py-1 text-[11px] font-semibold text-foreground"
                        >
                          {h}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="border-t border-border bg-background/60 px-6 py-4 sm:px-7">
                  <Link
                    href={`/demos/${demo.slug}`}
                    className="jm-btn-interactive inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-bold text-primary-foreground hover:bg-plum-hover"
                  >
                    <Sparkles className="size-4" aria-hidden="true" />
                    Launch Live Experience &amp; Proposal
                    <ArrowRight className="size-4" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Filterable Full Showcase Directory (All 14) */}
      <div className="border-t border-border pt-14">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="jm-kicker text-brass-ink">
              Complete 14-proposal collection
            </p>
            <h2 className="mt-2 font-display text-3xl text-primary">
              Browse every occasion &amp; capability
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter demonstrations by category"
            className="flex flex-wrap gap-2"
          >
            {FILTER_TABS.map((tab) => {
              const active = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(tab.id)}
                  className={cn(
                    "relative min-h-10 rounded-full border px-4 py-1.5 text-xs font-bold transition-colors",
                    active
                      ? "border-primary text-primary-foreground"
                      : "border-border bg-paper-raised text-primary hover:border-primary",
                  )}
                >
                  {active ? (
                    <motion.span
                      layoutId="demos-filter-pill"
                      transition={SPRING_SMOOTH}
                      className="absolute inset-0 rounded-full bg-primary"
                    />
                  ) : null}
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {filteredDemos.map((demo) => {
            const pkg = getPackageById(demo.recommendedPackageId);
            return (
              <Link
                key={demo.slug}
                href={`/demos/${demo.slug}`}
                className="group flex flex-col justify-between rounded-[24px] border border-border bg-paper-raised p-6 shadow-[var(--shadow-soft)] transition-colors hover:border-primary"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-bold text-brass-ink">
                      {demo.proposal.proposalCode}
                    </span>
                    {pkg ? (
                      <span className="text-[11px] font-bold tabular-nums text-muted-foreground">
                        {pkg.name} · {formatInr(pkg.retailPriceInr)}
                      </span>
                    ) : null}
                  </div>
                  <h3 className="mt-2.5 font-display text-2xl text-primary group-hover:underline group-hover:underline-offset-4">
                    {demo.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {demo.subheadline}
                  </p>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-border pt-4 text-xs font-bold text-primary">
                  <span className="inline-flex items-center gap-1.5">
                    <FileText className="size-3.5" aria-hidden="true" />
                    Live demo + proposal
                  </span>
                  <ArrowUpRight
                    className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </div>
              </Link>
            );
          })}
        </div>
      </div>

      {/* Complete Architecture Map: 12 Product Families -> Live Proposals */}
      <div className="rounded-[28px] border border-border bg-parchment p-6 sm:p-9">
        <div className="max-w-[62ch]">
          <p className="jm-kicker text-brass-ink">
            Architecture &amp; service coverage
          </p>
          <h2 className="mt-2 font-display text-3xl text-primary">
            Every product family &amp; service connected to a live example
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
            Select any of our 12 product families below to jump straight to its
            solution specification or its live interactive proposal.
          </p>
        </div>

        <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {PRODUCT_FAMILIES.map((family) => {
            const demos = getDemosByFamilyId(family.id);
            const leadDemo = demos[0];
            return (
              <div
                key={family.id}
                className="flex flex-col justify-between rounded-[20px] border border-border bg-background p-5"
              >
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-brass-ink">
                    {family.lifecycleStages.join(" · ")}
                  </p>
                  <h3 className="mt-1 font-display text-xl text-primary">
                    {family.name}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
                    {family.tagline}
                  </p>
                </div>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-border pt-3 text-xs font-bold">
                  <Link
                    href={`/solutions/${family.slug}`}
                    className="text-muted-foreground underline underline-offset-4 hover:text-primary"
                  >
                    Solution page
                  </Link>
                  {leadDemo ? (
                    <Link
                      href={`/demos/${leadDemo.slug}`}
                      className="inline-flex items-center gap-1 text-primary hover:underline hover:underline-offset-4"
                    >
                      Live demo
                      <ArrowUpRight className="size-3.5" aria-hidden="true" />
                    </Link>
                  ) : null}
                </div>
              </div>
            );
          })}
        </div>

        <p className="mt-6 text-xs text-muted-foreground">
          Covers all {PRODUCT_FAMILIES.length} product families and{" "}
          {SERVICE_CATALOG.length} individual services across{" "}
          <Link href="/services" className="font-bold text-primary underline underline-offset-4">
            /services
          </Link>
          ,{" "}
          <Link href="/solutions" className="font-bold text-primary underline underline-offset-4">
            /solutions
          </Link>
          ,{" "}
          <Link href="/events" className="font-bold text-primary underline underline-offset-4">
            /events
          </Link>
          ,{" "}
          <Link href="/partners" className="font-bold text-primary underline underline-offset-4">
            /partners
          </Link>
          , and{" "}
          <Link href="/build-your-package" className="font-bold text-primary underline underline-offset-4">
            /build-your-package
          </Link>
          .
        </p>
      </div>
    </div>
  );
}
