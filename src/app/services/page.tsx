import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/layout/Container";
import { EditorialReveal } from "@/components/motion/MotionPrimitives";
import { ServiceCatalogue } from "@/components/catalogue/ServiceCatalogue";
import { FullServiceExplorer } from "@/components/catalogue/FullServiceExplorer";
import { SERVICE_CATALOGUE } from "@/data/catalogue";

export const metadata: Metadata = {
  title: "The Service Catalogue",
  description:
    "Explore bespoke digital invitations, event websites and digital stories by Jayant Moments. See what each service includes and inspect original studio examples.",
};

export default function ServicesPage() {
  return (
    <>
      <section className="py-12 md:py-16 lg:py-20">
        <Container>
          <EditorialReveal>
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-10">
              <div className="lg:col-span-7">
                <p className="text-xs font-medium tracking-[0.06em] text-brass">The service catalogue</p>
                <h1 className="mt-3 max-w-[17ch] font-display text-[clamp(2.5rem,5.3vw,5rem)] leading-[1.06] tracking-[-0.035em] text-primary">
                  Made around your occasion.
                </h1>
              </div>
              <p className="max-w-[48ch] self-end text-base leading-relaxed text-foreground md:text-lg lg:col-span-5 lg:pb-2">
                An invitation to begin with. A place for the details. A story to
                return to. Choose what your celebration needs, and we will shape
                the design around it.
              </p>
            </div>
          </EditorialReveal>
          <nav
            aria-label="Browse services"
            className="mt-10 flex flex-wrap gap-2.5 border-b border-border pb-6"
          >
            {SERVICE_CATALOGUE.map((service) => (
              <Link
                key={service.id}
                href={`#${service.id}`}
                className="inline-flex min-h-11 items-center rounded-full border border-border bg-paper-raised px-5 py-2 text-sm font-bold text-primary transition-colors hover:border-primary/40 hover:bg-primary hover:text-primary-foreground"
              >
                {service.title}
              </Link>
            ))}
          </nav>
        </Container>
      </section>

      <Container>
        <ServiceCatalogue compact={false} />
        <FullServiceExplorer />
      </Container>

      <section className="border-t border-border bg-paper-raised py-12 md:py-16">
        <Container>
          <div className="flex flex-col items-start justify-between gap-7 md:flex-row md:items-center">
            <div className="max-w-[55ch]">
              <h2 className="font-display text-3xl leading-tight text-primary md:text-4xl">
                Not sure where to begin?
              </h2>
              <p className="mt-3 text-base leading-relaxed text-muted-foreground">
                Tell us about the occasion and the people it is for. We can help
                you decide which digital experience fits.
              </p>
            </div>
            <Link
              href="/inquire"
              className="inline-flex min-h-12 shrink-0 items-center justify-center rounded-full bg-primary px-7 py-3 text-base font-bold text-primary-foreground shadow-[var(--shadow-paper)] transition-colors hover:bg-plum-hover"
            >
              Tell us about your occasion
            </Link>
          </div>
          <p className="mt-8 border-t border-border pt-5 text-sm text-muted-foreground">
            Jayant Moments is a digital design studio. Venue booking, catering,
            photography and on-site event management are outside our scope.
          </p>
        </Container>
      </section>
    </>
  );
}
