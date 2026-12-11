import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, CheckCircle2, Clock } from "lucide-react";
import { Container } from "@/components/layout/Container";
import {
  PENDING_PORTFOLIO_PROJECTS,
  VERIFIED_PORTFOLIO_PROJECTS,
} from "@/data/portfolio";
import { DEMO_EXPERIENCES } from "@/data/demos";

export const metadata: Metadata = {
  title: "Portfolio & Verified Case Studies",
  description:
    "Inspect Jayant Moments' verified completed work—including Government Co-ed Sarvodaya Vidyalaya, Dichaon Kalan Annual Day—kept strictly separate from studio concept demos.",
};

export default function PortfolioPage() {
  return (
    <section className="py-12 md:py-16 lg:py-20">
      <Container>
        <div className="max-w-[66ch] border-b border-border pb-10">
          <p className="text-xs font-semibold tracking-[0.06em] text-muted-foreground">
            Verified work &amp; transparency
          </p>
          <h1 className="mt-3 font-display text-[clamp(2.5rem,5vw,4.5rem)] leading-[1.06] tracking-[-0.03em] text-primary">
            Delivered projects, honestly documented.
          </h1>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground md:text-lg">
            We separate genuine completed client work from studio concept
            demonstrations and never publish personal client photography without
            written permission.
          </p>
        </div>

        {/* Verified Case Studies */}
        <div className="mt-12 space-y-8">
          {VERIFIED_PORTFOLIO_PROJECTS.map((project) => (
            <article
              key={project.slug}
              className="rounded-[28px] border border-border bg-paper-raised p-7 shadow-[var(--shadow-soft)] sm:p-10"
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-sage px-3.5 py-1 text-xs font-bold text-plum">
                  <CheckCircle2 className="size-3.5" aria-hidden="true" />
                  Verified Live Case Study
                </span>
                <span className="text-xs font-semibold text-muted-foreground">
                  {project.category} · {project.location}
                </span>
              </div>

              <h2 className="mt-4 font-display text-3xl text-primary sm:text-4xl">
                {project.clientName}
              </h2>
              <p className="mt-1 text-sm font-bold text-muted-foreground">
                {project.title} · {project.eventDate}
              </p>
              <p className="mt-4 max-w-[70ch] text-base leading-relaxed text-foreground">
                {project.overview}
              </p>

              <div className="mt-8 grid gap-6 md:grid-cols-2">
                <div className="rounded-[20px] border border-border bg-background p-5">
                  <h3 className="font-display text-xl text-primary">Problem</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {project.problem}
                  </p>
                </div>
                <div className="rounded-[20px] border border-border bg-background p-5">
                  <h3 className="font-display text-xl text-primary">Solution</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {project.solution}
                  </p>
                </div>
              </div>

              <div className="mt-6 grid gap-4 md:grid-cols-3">
                <div className="rounded-[18px] border border-border bg-background p-4">
                  <p className="text-xs font-bold text-muted-foreground">Before</p>
                  <p className="mt-1.5 text-xs leading-relaxed text-foreground">
                    {project.journey.before}
                  </p>
                </div>
                <div className="rounded-[18px] border border-border bg-background p-4">
                  <p className="text-xs font-bold text-muted-foreground">During</p>
                  <p className="mt-1.5 text-xs leading-relaxed text-foreground">
                    {project.journey.during}
                  </p>
                </div>
                <div className="rounded-[18px] border border-border bg-background p-4">
                  <p className="text-xs font-bold text-muted-foreground">After</p>
                  <p className="mt-1.5 text-xs leading-relaxed text-foreground">
                    {project.journey.after}
                  </p>
                </div>
              </div>

              <div className="mt-6 grid gap-6 border-t border-border pt-6 md:grid-cols-2">
                <div>
                  <h3 className="text-sm font-bold text-primary">Services delivered</h3>
                  <ul className="mt-2 space-y-1.5 text-sm text-muted-foreground">
                    {project.servicesDelivered.map((item) => (
                      <li key={item}>• {item}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h3 className="text-sm font-bold text-primary">Verified details</h3>
                  <ul className="mt-2 space-y-1.5 text-sm text-muted-foreground">
                    {project.verifiedFacts.map((fact) => (
                      <li key={fact}>• {fact}</li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-7 flex flex-wrap gap-3 border-t border-border pt-6">
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-12 items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-bold text-primary-foreground hover:bg-plum-hover"
                >
                  Open live website
                  <ArrowUpRight className="size-4" aria-hidden="true" />
                </a>
                <Link
                  href="/build-your-package?category=educational-events"
                  className="inline-flex min-h-12 items-center rounded-full border border-primary px-6 py-3 text-sm font-bold text-primary hover:bg-rose-soft/40"
                >
                  Request institutional quote
                </Link>
              </div>
            </article>
          ))}
        </div>

        {/* Pending Verification */}
        <div className="mt-12">
          <h2 className="font-display text-2xl text-primary">
            Pending verification &amp; permissions
          </h2>
          <div className="mt-4 grid gap-4 md:grid-cols-2">
            {PENDING_PORTFOLIO_PROJECTS.map((item) => (
              <div
                key={item.slug}
                className="rounded-[22px] border border-border bg-rose-soft/35 p-6"
              >
                <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-background px-3 py-1 text-xs font-bold text-muted-foreground">
                  <Clock className="size-3.5" aria-hidden="true" />
                  Awaiting verification / client permission
                </span>
                <h3 className="mt-3 font-display text-xl text-primary">{item.title}</h3>
                <p className="mt-1 text-xs font-semibold text-muted-foreground">{item.category}</p>
                <p className="mt-2 text-sm text-muted-foreground">{item.note}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Link to Studio Concept Demos */}
        <div className="mt-12 rounded-[28px] border border-border bg-plum p-8 text-paper">
          <p className="text-xs font-bold text-rose">Interactive concept library</p>
          <h2 className="mt-2 font-display text-3xl">
            Explore {DEMO_EXPERIENCES.length} Studio Concept Demonstrations
          </h2>
          <p className="mt-2 max-w-[54ch] text-sm text-paper/80">
            Test our QR photo upload &amp; moderation sandbox, bilingual school
            invitations, and corporate conference workflows with fictional sample
            content.
          </p>
          <Link
            href="/demos"
            className="mt-5 inline-flex min-h-11 items-center gap-2 rounded-full bg-paper px-6 py-2.5 text-sm font-bold text-plum hover:bg-rose"
          >
            Open Interactive Demos →
          </Link>
        </div>
      </Container>
    </section>
  );
}
