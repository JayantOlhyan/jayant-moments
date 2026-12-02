import Image from "next/image";
import Link from "next/link";
import { SERVICE_CATALOGUE } from "@/data/catalogue";

interface ServiceCatalogueProps {
  compact?: boolean;
}

/** Service scope comes from the studio data; catalogue content adds a browsing layer. */
export function ServiceCatalogue({ compact = true }: ServiceCatalogueProps) {
  if (compact) {
    return (
      <div className="grid grid-cols-1 gap-x-7 gap-y-12 md:grid-cols-3">
        {SERVICE_CATALOGUE.map((service) => (
          <article key={service.id} className="min-w-0">
            <Link
              href={`/services#${service.id}`}
              className="group block text-primary"
            >
              <div className="catalogue-service-visual overflow-hidden rounded-[24px] border border-border/75 bg-paper-raised shadow-[var(--shadow-soft)]">
                <Image
                  src={service.image}
                  width={1000}
                  height={760}
                  unoptimized
                  loading="eager"
                  alt=""
                  className="aspect-[25/19] w-full object-contain transition-transform duration-500 group-hover:scale-[1.03] motion-reduce:transform-none motion-reduce:group-hover:scale-100"
                  sizes="(max-width: 767px) 100vw, 33vw"
                />
              </div>
              <div className="mt-5 flex min-h-11 items-start justify-between gap-4">
                <h3 className="font-display text-[clamp(1.5rem,2.2vw,1.875rem)] leading-tight tracking-[-0.02em] group-hover:underline group-hover:underline-offset-4">
                  {service.title}
                </h3>
                <span className="mt-1 shrink-0 text-xl" aria-hidden="true">
                  ↗
                </span>
              </div>
              <p className="mt-2 max-w-[42ch] text-base leading-relaxed text-muted-foreground">
                {service.description}
              </p>
              <span className="mt-4 inline-flex min-h-11 items-center text-sm underline underline-offset-4">
                Explore this service
              </span>
            </Link>
          </article>
        ))}
      </div>
    );
  }

  return (
    <div className="divide-y divide-border">
      {SERVICE_CATALOGUE.map((service, index) => (
        <section
          key={service.id}
          id={service.id}
          aria-labelledby={`${service.id}-heading`}
          className="scroll-mt-28 py-12 first:pt-0 md:py-20"
        >
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2 lg:gap-14">
            <div>
              <div className="catalogue-service-visual overflow-hidden rounded-[28px] border border-border/75 bg-paper-raised shadow-[var(--shadow-soft)]">
                <Image
                  src={service.image}
                  width={1000}
                  height={760}
                  unoptimized
                  loading={index === 0 ? "eager" : "lazy"}
                  fetchPriority={index === 0 ? "high" : undefined}
                  alt=""
                  className="aspect-[25/19] w-full object-contain"
                  sizes="(max-width: 1023px) 100vw, 50vw"
                />
              </div>
              <p className="mt-3 text-xs text-muted-foreground">
                Original service illustration. Explore the studio example below
                to see a sample experience.
              </p>
            </div>

            <div className="min-w-0">
              <h2
                id={`${service.id}-heading`}
                className="font-display text-[clamp(2rem,3.6vw,3.25rem)] leading-[1.12] tracking-[-0.025em] text-primary"
              >
                {service.title}
              </h2>
              <p className="mt-4 max-w-[48ch] text-lg leading-relaxed text-foreground">
                {service.description}
              </p>
              <p className="mt-4 max-w-[55ch] text-base leading-relaxed text-muted-foreground">
                {service.useCases}
              </p>

              <h3 className="mt-8 text-base font-bold text-primary">
                What we create
              </h3>
              <ul className="mt-3 space-y-3 text-base leading-relaxed text-foreground">
                {service.includes.map((item) => (
                  <li key={item} className="flex gap-3">
                    <span aria-hidden="true" className="shrink-0 text-primary">
                      —
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-7 border-t border-border pt-5">
                <h3 className="text-base font-bold text-primary">
                  What you bring
                </h3>
                <p className="mt-2 text-base leading-relaxed text-muted-foreground">
                  {service.hostProvides}
                </p>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <Link
                  href={service.exampleHref}
                  className="inline-flex min-h-11 items-center rounded-full bg-primary px-5 py-2 text-sm font-bold text-primary-foreground shadow-[var(--shadow-soft)] transition-colors hover:bg-plum-hover"
                >
                  Explore {service.exampleTitle}
                </Link>
                <Link
                  href="/inquire"
                  aria-label={`Discuss ${service.title.toLowerCase()}`}
                  className="inline-flex min-h-11 items-center rounded-full border border-border bg-paper-raised px-5 py-2 text-sm font-bold text-primary transition-colors hover:border-primary"
                >
                  Discuss this service
                </Link>
              </div>
              <p className="mt-1 text-xs text-muted-foreground">
                Studio example — fictional event.
              </p>

              <details className="mt-6 border-t border-border text-sm text-muted-foreground">
                <summary className="flex min-h-11 cursor-pointer items-center py-3 text-primary underline underline-offset-4">
                  Scope and delivery details
                </summary>
                <div className="space-y-3 pb-3 leading-relaxed">
                  <p>
                    Final formats, review rounds, timing and hosting are agreed in
                    your written proposal before design begins.
                  </p>
                  <p>
                    <strong className="font-bold text-foreground">
                      Scoped separately: {" "}
                    </strong>
                    {service.scopedSeparately}
                  </p>
                </div>
              </details>
            </div>
          </div>
        </section>
      ))}
    </div>
  );
}
