import Link from "next/link";
import {
  Baby,
  Briefcase,
  Cake,
  Flame,
  Gem,
  Heart,
  Send,
  Sparkles,
  Users,
} from "lucide-react";
import { Container } from "@/components/layout/Container";
import { EditorialReveal } from "@/components/motion/MotionPrimitives";
import { EditorialPhoto } from "@/components/shared/EditorialPhoto";
import { OCCASION_TILES, type OccasionTileItem } from "@/data/home-showcase";

function renderOccasionIcon(key: OccasionTileItem["iconKey"]) {
  switch (key) {
    case "ring":
      return <Gem className="size-5" aria-hidden="true" />;
    case "cake":
      return <Cake className="size-5" aria-hidden="true" />;
    case "anniversary":
      return <Heart className="size-5" aria-hidden="true" />;
    case "baby":
      return <Baby className="size-5" aria-hidden="true" />;
    case "farewell":
      return <Send className="size-5" aria-hidden="true" />;
    case "festival":
      return <Flame className="size-5" aria-hidden="true" />;
    case "reunion":
      return <Users className="size-5" aria-hidden="true" />;
    case "corporate":
      return <Briefcase className="size-5" aria-hidden="true" />;
    case "custom":
      return <Sparkles className="size-5" aria-hidden="true" />;
  }
}

export function OccasionsShowcaseSection() {
  return (
    <section
      id="occasions"
      aria-labelledby="occasions-heading"
      className="bg-background py-16 md:py-24"
    >
      <Container>
        <EditorialReveal>
          <div className="mb-9 grid gap-5 lg:grid-cols-12 lg:items-end lg:gap-10 md:mb-11">
            <div className="lg:col-span-7">
              <p className="jm-kicker text-brass-ink">
                Every celebration
              </p>
              <h2
                id="occasions-heading"
                className="jm-section-title mt-2.5 text-primary"
              >
                Leading with life&apos;s biggest days.{" "}
                <span className="sm:block">Built for every milestone.</span>
              </h2>
            </div>

            <div className="lg:col-span-5">
              <p className="max-w-[44ch] text-base leading-relaxed text-muted-foreground md:text-lg">
                Weddings, family milestones, and corporate gatherings all receive
                the same editorial care — crafted across digital invitations,
                event websites, and keepsakes.
              </p>
              <Link
                href="/occasions"
                className="mt-4 inline-flex min-h-11 items-center gap-2 rounded-full border border-border bg-paper-raised px-4 py-2 text-sm font-bold text-primary transition-colors hover:border-primary/40 hover:bg-primary hover:text-primary-foreground"
              >
                Explore all occasion guides →
              </Link>
            </div>
          </div>
        </EditorialReveal>

        {/* 2 Leading Category Hero Cards */}
        <EditorialReveal delay={0.05}>
          <div className="grid gap-6 md:grid-cols-2">
            <Link
              href="/occasions/weddings"
              className="group relative flex min-h-[320px] items-end overflow-hidden rounded-[28px] bg-plum p-6 text-paper shadow-[var(--shadow-paper)] transition-transform duration-500 hover:-translate-y-1 sm:p-7 md:min-h-[440px] md:p-9"
            >
              <div className="jm-img-hover absolute inset-0">
                <EditorialPhoto
                  mediaId="wedding-ceremony"
                  sizes="(min-width: 768px) 50vw, 100vw"
                  fallbackLabel="Weddings and engagements"
                />
              </div>
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-plum via-plum/55 to-transparent transition-opacity group-hover:opacity-95"
              />
              <span className="absolute top-5 left-5 z-10 rounded-full bg-paper px-3.5 py-1.5 text-[11px] font-bold tracking-[0.04em] text-plum">
                Leading category
              </span>

              <div className="relative z-10">
                <h3 className="font-display text-4xl text-paper md:text-5xl">
                  Weddings
                </h3>
                <p className="mt-2 max-w-[42ch] text-sm leading-relaxed text-paper/85 md:text-base">
                  Multi-function schedules, ceremony timings, arrival notes &amp;
                  family stories brought together in one calm link.
                </p>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {[
                    "Wedding websites",
                    "Digital invitations",
                    "Ceremony suites",
                    "Travel guides",
                  ].map((chip) => (
                    <li
                      key={chip}
                      className="rounded-full border border-paper/30 bg-plum/60 px-3 py-1 text-xs font-bold text-paper backdrop-blur-sm"
                    >
                      {chip}
                    </li>
                  ))}
                </ul>
              </div>
            </Link>

            <Link
              href="/occasions/corporate"
              className="group relative flex min-h-[320px] items-end overflow-hidden rounded-[28px] bg-plum p-6 text-paper shadow-[var(--shadow-paper)] transition-transform duration-500 hover:-translate-y-1 sm:p-7 md:min-h-[440px] md:p-9"
            >
              <div className="jm-img-hover absolute inset-0">
                <EditorialPhoto
                  mediaId="corporate-auditorium"
                  sizes="(min-width: 768px) 50vw, 100vw"
                  fallbackLabel="Corporate and milestone gatherings"
                />
              </div>
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-plum via-plum/55 to-transparent transition-opacity group-hover:opacity-95"
              />
              <span className="absolute top-5 left-5 z-10 rounded-full bg-sage px-3.5 py-1.5 text-[11px] font-bold tracking-[0.04em] text-plum">
                Leading category
              </span>

              <div className="relative z-10">
                <h3 className="font-display text-4xl text-paper md:text-5xl">
                  Corporate &amp; Milestones
                </h3>
                <p className="mt-2 max-w-[42ch] text-sm leading-relaxed text-paper/85 md:text-base">
                  Company anniversaries, leadership summits, founders&apos; dinners
                  and milestone tributes — composed on-brand.
                </p>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {[
                    "Summit schedules",
                    "On-brand invites",
                    "Venue access",
                    "Milestone keepsakes",
                  ].map((chip) => (
                    <li
                      key={chip}
                      className="rounded-full border border-paper/30 bg-plum/60 px-3 py-1 text-xs font-bold text-paper backdrop-blur-sm"
                    >
                      {chip}
                    </li>
                  ))}
                </ul>
              </div>
            </Link>
          </div>
        </EditorialReveal>

        {/* 9-tile 3x3 occasion grid */}
        <EditorialReveal delay={0.08}>
          <div className="mt-6 grid grid-cols-1 gap-px overflow-hidden rounded-[28px] border border-border bg-border shadow-[var(--shadow-soft)] md:grid-cols-2 lg:grid-cols-3">
            {OCCASION_TILES.map((tile) => (
              <Link
                key={tile.id}
                href={tile.href}
                className="group grid grid-cols-[46px_1fr] items-start gap-4 bg-background p-6 transition-colors hover:bg-paper-raised sm:p-7"
              >
                <span className="inline-flex size-[46px] items-center justify-center rounded-full border border-border bg-paper-raised text-primary transition-colors group-hover:bg-plum group-hover:text-paper">
                  {renderOccasionIcon(tile.iconKey)}
                </span>
                <div>
                  <h3 className="font-display text-[1.625rem] leading-[1.15] text-primary group-hover:underline group-hover:underline-offset-4">
                    {tile.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                    {tile.description}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </EditorialReveal>
      </Container>
    </section>
  );
}
