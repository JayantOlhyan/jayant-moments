import Link from "next/link";
import {
  ArrowUpRight,
  ArrowRight,
  CalendarDays,
  Compass,
  Clock,
  HeartHandshake,
  Images,
  Users,
} from "lucide-react";
import { Container } from "@/components/layout/Container";
import { ServiceCatalogue } from "@/components/catalogue/ServiceCatalogue";
import { HeroFoldComposition } from "@/components/home/HeroFoldComposition";
import { GuestJourneyShowcase } from "@/components/home/GuestJourneyShowcase";
import { WorkCard } from "@/components/shared/WorkCard";
import { FaqList } from "@/components/shared/FaqList";
import { OCCASIONS } from "@/data/occasions";
import { WORK_ITEMS } from "@/data/work";
import { HOME_FAQS, PROCESS_STEPS } from "@/data/studio";
import { getSiteConfig } from "@/data/site-config";
import { buildStructuredData } from "@/lib/structured-data";

const GUEST_CAPABILITIES = [
  {
    icon: Users,
    title: "Know who is coming",
    copy: "Clear attendance and meal or accessibility notes collected without chasing scattered messages.",
  },
  {
    icon: CalendarDays,
    title: "Every gathering in one place",
    copy: "Multi-day schedules, ceremony timings and dress notes arranged in one calm flow.",
  },
  {
    icon: Compass,
    title: "Never let a guest get lost",
    copy: "Venue links, arrival guidance and out-of-town travel notes kept one tap away.",
  },
  {
    icon: Images,
    title: "Tell your story visually",
    copy: "Editorial chapter layouts for milestones, tributes and owner-approved photography.",
  },
  {
    icon: Clock,
    title: "Build anticipation",
    copy: "Key dates and pre-event reminders that keep guests informed as the day approaches.",
  },
  {
    icon: HeartHandshake,
    title: "A keepsake after the day",
    copy: "When agreed in scope, the same link becomes a quiet archive worth revisiting later.",
  },
] as const;

const PRINCIPLES = [
  { title: "Made around your occasion", copy: "The words, the tone and the details begin with your brief. Your celebration sets the direction." },
  { title: "Clear before we begin", copy: "Deliverables, timing, reviews and hosting are set out in your proposal, so you know what to expect." },
  { title: "Reviewed before it is shared", copy: "You review the design and guest information before the final experience goes live." },
] as const;

export default function HomePage() {
  const structuredData = buildStructuredData(getSiteConfig());
  const questions = HOME_FAQS.filter((_, index) => [0, 2, 6, 7].includes(index));

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
      <section className="pb-16 pt-12 md:pb-24 md:pt-16" aria-labelledby="home-heading">
        <Container>
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-12">
            <div className="lg:col-span-6">
              <p className="mb-4 text-sm text-muted-foreground">A digital celebration studio</p>
              <h1 id="home-heading" className="max-w-[14ch] font-display text-[clamp(2.625rem,5.5vw,4.75rem)] leading-[1.07] tracking-[-0.035em] text-primary">
                Not just an invite. An experience.
              </h1>
              <p className="mt-6 max-w-[44ch] text-base leading-relaxed text-foreground md:text-lg">
                An invitation to open. A guide to gather around. A story to come back to. Thoughtfully designed for weddings, milestones and corporate occasions.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link
                  href="/inquire"
                  className="inline-flex min-h-11 items-center gap-3 rounded-[var(--radius-control)] bg-primary px-6 py-3 text-base font-bold text-primary-foreground transition-colors hover:bg-plum-hover"
                >
                  Tell us about your occasion <ArrowUpRight className="size-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/work"
                  className="inline-flex min-h-11 items-center gap-2 border-b border-primary px-1 py-2 text-base text-primary transition-colors hover:text-plum-hover"
                >
                  Explore the possibilities <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <HeroFoldComposition />
            </div>
          </div>

          <div id="service-catalogue" className="mt-16 scroll-mt-28 md:mt-24">
            <div className="mb-6 flex flex-wrap items-baseline justify-between gap-3 border-t border-border pt-6">
              <h2 className="font-display text-2xl leading-tight tracking-[-0.02em] text-primary md:text-3xl">Everything your celebration needs.</h2>
              <p className="text-sm text-muted-foreground">Three ways to make the moment yours.</p>
            </div>
            <ServiceCatalogue />
            <p className="mt-8 text-sm text-muted-foreground">Original studio studies. Each commission is designed around your content and occasion.</p>
          </div>
        </Container>
      </section>

      <section className="bg-plum py-16 text-paper md:py-24" data-surface="plum" aria-labelledby="guest-experience-heading">
        <Container>
          <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p className="text-xs font-bold uppercase tracking-[0.1em] text-rose">Guest experience</p>
              <h2 id="guest-experience-heading" className="mt-3 font-display text-[clamp(2rem,4vw,3.25rem)] leading-tight tracking-[-0.025em] text-paper">
                Everything your guests need, in one calm link.
              </h2>
            </div>
            <p className="max-w-[44ch] text-base leading-relaxed text-paper/85 lg:col-span-5">
              From the first tap on a phone to the final gathering, every detail stays clear, legible and easy to revisit.
            </p>
          </div>

          <GuestJourneyShowcase />

          <div className="mt-12 grid gap-x-8 gap-y-8 border-t border-paper/15 pt-10 sm:grid-cols-2 lg:grid-cols-3">
            {GUEST_CAPABILITIES.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="flex items-start gap-4">
                  <span className="mt-0.5 inline-flex size-10 shrink-0 items-center justify-center rounded-[var(--radius-control)] border border-paper/20 bg-plum-hover text-rose">
                    <Icon className="size-4" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="text-base font-bold text-paper">{item.title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-paper/80">{item.copy}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </Container>
      </section>

      <section className="border-b border-border bg-paper-raised py-12 md:py-16" aria-labelledby="approach-heading">
        <Container>
          <div className="mb-8 flex flex-wrap items-baseline justify-between gap-4">
            <h2 id="approach-heading" className="font-display text-3xl leading-tight tracking-[-0.02em] text-primary md:text-4xl">Personal in the details. Clear from the start.</h2>
            <Link href="/studio" className="inline-flex min-h-11 items-center text-sm text-primary underline underline-offset-4">Meet the studio</Link>
          </div>
          <div className="grid gap-8 md:grid-cols-3 md:gap-10">
            {PRINCIPLES.map((principle) => (
              <div key={principle.title}>
                <h3 className="text-base font-bold text-primary">{principle.title}</h3>
                <p className="mt-3 max-w-[42ch] text-base leading-relaxed text-muted-foreground">{principle.copy}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-16 md:py-24" aria-labelledby="examples-heading">
        <Container>
          <div className="mb-9 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div>
              <h2 id="examples-heading" className="font-display text-[clamp(2rem,4vw,3.25rem)] leading-tight tracking-[-0.03em] text-primary">A few possibilities.</h2>
              <p className="mt-3 max-w-[55ch] text-base leading-relaxed text-muted-foreground">Step inside a sample invitation, an event guide or a story. These are studio concepts, ready to explore.</p>
            </div>
            <Link href="/work" className="inline-flex min-h-11 shrink-0 items-center gap-3 text-sm text-primary underline underline-offset-4">All examples <ArrowRight className="size-4" aria-hidden="true" /></Link>
          </div>
          <div className="grid grid-cols-1 gap-x-7 gap-y-10 md:grid-cols-3">
            {WORK_ITEMS.map((item) => <WorkCard key={item.slug} work={item} />)}
          </div>
        </Container>
      </section>

      <section className="border-y border-border py-14 md:py-20" aria-labelledby="occasions-heading">
        <Container>
          <div className="grid gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-4">
              <h2 id="occasions-heading" className="font-display text-4xl leading-tight tracking-[-0.025em] text-primary md:text-5xl">For all your<br className="hidden lg:block" /> kinds of moments.</h2>
              <p className="mt-5 max-w-[35ch] text-base leading-relaxed text-muted-foreground">Family traditions, personal milestones and occasions that bring a team together.</p>
            </div>
            <nav aria-label="Browse by occasion" className="lg:col-span-8">
              <ul className="grid gap-x-8 sm:grid-cols-2">
                {OCCASIONS.map((occasion) => (
                  <li key={occasion.slug} className="border-b border-border">
                    <Link href={"/occasions/" + occasion.slug} className="group flex min-h-20 items-center justify-between gap-4 py-5 text-primary">
                      <span className="font-display text-[clamp(1.25rem,2.1vw,1.625rem)] leading-snug tracking-[-0.02em] group-hover:underline group-hover:underline-offset-4">{occasion.title}</span>
                      <ArrowUpRight className="size-4 shrink-0" aria-hidden="true" />
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </Container>
      </section>

      <section className="py-16 md:py-24" aria-labelledby="process-heading">
        <Container>
          <div className="mb-10 grid gap-5 lg:grid-cols-2 lg:gap-16">
            <h2 id="process-heading" className="font-display text-[clamp(2rem,4vw,3.25rem)] leading-tight tracking-[-0.03em] text-primary">A considered process.<br />A personal result.</h2>
            <p className="max-w-[51ch] text-base leading-relaxed text-muted-foreground lg:pt-2">You bring the occasion and the details that make it yours. We shape them into a digital experience, with a clear scope and time to review.</p>
          </div>
          <ol className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-7">
            {PROCESS_STEPS.map((step) => (
              <li key={step.stepNumber} className="border-t border-border pt-5">
                <span className="text-sm text-muted-foreground">{step.stepNumber}</span>
                <h3 className="mt-4 font-display text-2xl leading-tight tracking-[-0.02em] text-primary">{step.title}</h3>
                <p className="mt-3 text-base leading-relaxed text-muted-foreground">{step.description}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <section className="border-t border-border bg-paper-raised py-14 md:py-20" aria-labelledby="questions-heading">
        <Container>
          <div className="grid gap-8 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-4"><h2 id="questions-heading" className="font-display text-4xl leading-tight tracking-[-0.025em] text-primary">Before we begin.</h2><p className="mt-4 max-w-[30ch] text-base text-muted-foreground">A few practical details about working together.</p></div>
            <div className="lg:col-span-8"><FaqList items={questions} /></div>
          </div>
        </Container>
      </section>

      <section className="bg-plum py-16 text-paper md:py-20" data-surface="plum" aria-labelledby="inquiry-heading">
        <Container className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
          <div><h2 id="inquiry-heading" className="font-display text-[clamp(2.25rem,4.5vw,4rem)] leading-tight tracking-[-0.03em]">What are you celebrating?</h2><p className="mt-4 max-w-[49ch] text-base leading-relaxed text-paper">Tell us about the moment, the people and what you have in mind.</p></div>
          <Link href="/inquire" className="inline-flex min-h-12 shrink-0 items-center gap-4 border border-paper px-6 py-3 text-base text-paper transition-colors hover:bg-paper hover:text-plum">Discuss a project <ArrowUpRight className="size-4" aria-hidden="true" /></Link>
        </Container>
      </section>
    </>
  );
}
