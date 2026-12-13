"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SERVICE_CATALOG } from "@/data/service-catalog";
import { PRODUCT_FAMILIES, type LifecycleStage } from "@/data/product-families";
import { formatInr } from "@/data/pricing";
import { cn } from "@/lib/utils";

const STAGE_FILTERS: { id: "all" | LifecycleStage; label: string }[] = [
  { id: "all", label: "All stages" },
  { id: "pre-event", label: "Before event" },
  { id: "during-event", label: "During event" },
  { id: "post-event", label: "After event" },
  { id: "advanced", label: "Roadmap / Advanced" },
];

export function FullServiceExplorer() {
  const [stage, setStage] = React.useState<"all" | LifecycleStage>("all");

  const filtered = React.useMemo(() => {
    if (stage === "all") return SERVICE_CATALOG;
    return SERVICE_CATALOG.filter((item) => item.lifecycleStage === stage);
  }, [stage]);

  return (
    <section
      id="catalog-explorer"
      aria-labelledby="explorer-heading"
      className="border-t border-border py-14 md:py-20"
    >
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold tracking-[0.06em] text-muted-foreground">
            Complete service directory
          </p>
          <h2
            id="explorer-heading"
            className="mt-2 font-display text-3xl text-primary md:text-4xl"
          >
            Browse all {SERVICE_CATALOG.length} services by lifecycle
          </h2>
        </div>

        <div
          role="tablist"
          aria-label="Filter services by event lifecycle stage"
          className="flex flex-wrap gap-2"
        >
          {STAGE_FILTERS.map((f) => {
            const active = f.id === stage;
            return (
              <button
                key={f.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setStage(f.id)}
                className={cn(
                  "min-h-11 rounded-full border px-4 py-2 text-xs font-bold transition-colors",
                  active
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border bg-paper-raised text-primary hover:border-primary",
                )}
              >
                {f.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((service) => {
          const family = PRODUCT_FAMILIES.find(
            (f) => f.id === service.productFamilyId,
          );
          return (
            <article
              key={service.id}
              className="flex flex-col justify-between rounded-[24px] border border-border bg-paper-raised p-6 shadow-[var(--shadow-soft)]"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-bold text-muted-foreground">
                    {family?.name ?? service.productFamilyId}
                  </span>
                  <span className="rounded-full border border-border bg-background px-2.5 py-0.5 text-[11px] font-semibold text-muted-foreground">
                    {service.availabilityStatus === "available"
                      ? "Available"
                      : service.availabilityStatus === "scoped-delivery"
                        ? "Scoped"
                        : "Roadmap"}
                  </span>
                </div>
                <h3 className="mt-3 font-display text-2xl text-primary">
                  {service.name}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {service.description}
                </p>
              </div>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4">
                <span className="text-sm font-bold text-primary">
                  {service.startingPriceInr
                    ? `From ${formatInr(service.startingPriceInr)}`
                    : "Custom scope"}
                </span>
                <div className="flex items-center gap-4">
                  {service.relatedDemoSlugs[0] ? (
                    <Link
                      href={`/demos/${service.relatedDemoSlugs[0]}`}
                      className="inline-flex min-h-11 items-center text-xs font-bold text-brass-ink underline underline-offset-4 hover:text-primary"
                    >
                      Live demo
                    </Link>
                  ) : null}
                  <Link
                    href={`/services/${service.slug}`}
                    className="inline-flex min-h-11 items-center gap-1.5 text-sm font-bold text-primary underline underline-offset-4 hover:text-plum-hover"
                  >
                    Inspect service
                    <ArrowUpRight className="size-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
