import Link from "next/link";
import { ArrowUpRight, CheckCircle2, Clock } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { EditorialReveal } from "@/components/motion/MotionPrimitives";
import {
  PENDING_PORTFOLIO_PROJECTS,
  VERIFIED_PORTFOLIO_PROJECTS,
} from "@/data/portfolio";

export function VerifiedPortfolioSection() {
  const project = VERIFIED_PORTFOLIO_PROJECTS[0];
  const pending = PENDING_PORTFOLIO_PROJECTS[0];

  return (
    <section
      id="verified-portfolio"
      aria-labelledby="portfolio-heading"
      className="border-y border-border bg-paper-raised py-14 md:py-20"
    >
      <Container>
        <EditorialReveal className="mb-9 grid gap-5 lg:grid-cols-12 lg:items-end lg:gap-10 md:mb-11">
          <div className="lg:col-span-7">
            <p className="jm-kicker text-muted-foreground">
              Verified portfolio
            </p>
            <h2
              id="portfolio-heading"
              className="jm-section-title mt-2.5 text-primary"
            >
              Real delivered work,{" "}
              <span className="text-muted-foreground">clearly separated from demos.</span>
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-base leading-relaxed text-muted-foreground">
              We never present concept demonstrations as client commissions or
              publish client photography without explicit permission.
            </p>
            <Link
              href="/portfolio"
              className="jm-link-editorial mt-4 inline-flex min-h-11 items-center gap-2 text-sm font-bold text-primary transition-colors hover:text-plum-hover"
            >
              View full portfolio &amp; case study →
            </Link>
          </div>
        </EditorialReveal>

        <div className="grid gap-6 lg:grid-cols-12">
          <article className="flex flex-col justify-between rounded-[28px] border border-border/70 bg-background p-7 shadow-[var(--shadow-soft)] sm:p-9 lg:col-span-8">
            <div>
              {/* Authentic bilingual invitation masthead preview */}
              <div className="mb-6 rounded-[18px] border border-border/70 bg-plum px-6 py-5 text-paper">
                <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-medium text-rose">
                  <span>Bilingual Digital Invitation</span>
                  <span>5 December 2026 · 10:00 AM</span>
                </div>
                <p className="mt-1.5 font-display text-xl leading-snug text-paper sm:text-2xl">
                  भारत — एक कहानी जो लिखी जा रही है
                </p>
                <p className="mt-0.5 text-xs text-paper/80">
                  Bharat: A Story Still Being Written · Annual Day Celebration
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-sage px-3.5 py-1 text-xs font-bold text-plum">
                  <CheckCircle2 className="size-3.5" aria-hidden="true" />
                  Verified Live Project
                </span>
                <span className="text-xs font-medium text-muted-foreground">
                  {project.category}
                </span>
              </div>

              <h3 className="mt-4 font-display text-[1.5rem] leading-[1.15] text-primary sm:text-[2.125rem] sm:leading-[1.12]">
                {project.clientName}
              </h3>
              <p className="mt-1 text-sm font-medium text-muted-foreground">
                {project.title} · {project.eventDate}
              </p>
              <p className="mt-4 text-base leading-relaxed text-muted-foreground">
                {project.overview}
              </p>

              <ul className="mt-5 grid gap-2 text-sm text-foreground sm:grid-cols-2">
                {project.servicesDelivered.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span
                      aria-hidden="true"
                      className="mt-2 size-1.5 shrink-0 rounded-full bg-brass"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-4 border-t border-border pt-6">
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="jm-btn-interactive group inline-flex min-h-11 items-center gap-2 rounded-full bg-primary px-6 py-2.5 text-sm font-bold text-primary-foreground hover:bg-plum-hover"
              >
                Visit live invitation
                <ArrowUpRight
                  className="size-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transform-none"
                  aria-hidden="true"
                />
              </a>
              <Link
                href="/portfolio"
                className="jm-btn-interactive inline-flex min-h-11 items-center rounded-full border border-border px-5 py-2.5 text-sm font-bold text-primary hover:border-primary"
              >
                Read case study
              </Link>
            </div>
          </article>

          <aside className="flex flex-col justify-between rounded-[28px] border border-border/70 bg-rose-soft/45 p-7 lg:col-span-4">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-background px-3 py-1 text-xs font-bold text-muted-foreground">
                <Clock className="size-3.5" aria-hidden="true" />
                Pending verification
              </span>
              <h3 className="mt-4 font-display text-[1.75rem] leading-[1.14] text-primary">
                {pending.title}
              </h3>
              <p className="mt-1 text-xs font-semibold text-muted-foreground">
                {pending.category}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                {pending.note}
              </p>
            </div>

            <div className="mt-6 border-t border-border pt-5">
              <p className="text-xs text-muted-foreground">
                Want to explore interactive examples while client permissions are
                finalised?
              </p>
              <Link
                href="/demos"
                className="jm-link-editorial mt-3 inline-flex min-h-11 items-center gap-2 text-sm font-bold text-primary transition-colors hover:text-plum-hover"
              >
                Explore 14 live demos &amp; proposals →
              </Link>
            </div>
          </aside>
        </div>
      </Container>
    </section>
  );
}
