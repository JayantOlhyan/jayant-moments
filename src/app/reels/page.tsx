import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/layout/Container";
import { VERIFIED_PORTFOLIO_PROJECTS } from "@/data/portfolio";

export const metadata: Metadata = {
  title: "Reels",
  description: "Short tours of Jayant Moments wedding invitations and delivered event websites.",
};

const reels = [
  {
    id: "wedding-guest-link",
    title: "What the wedding guest sees",
    description: "Open a sample invitation and see where guests find the date, ceremony time, and venue.",
    label: "Studio demo",
    link: "/demos/luxury-indian-wedding",
    action: "Try the interactive wedding demo",
  },
  {
    id: "bilingual-school-invitation",
    title: "One annual-day invitation in two languages",
    description: "See the invitation page built for Sarvodaya Vidyalaya, with Hindi and English event information.",
    label: "Delivered work",
    link: VERIFIED_PORTFOLIO_PROJECTS[0].liveUrl,
    action: "Open the original annual-day invitation",
  },
];

export default function ReelsPage() {
  return (
    <section className="py-12 md:py-16">
      <Container>
        <header className="mb-8 max-w-2xl">
          <h1 className="font-display text-4xl text-primary md:text-6xl">See the guest experience</h1>
          <p className="mt-4 text-muted-foreground">Watch a short walkthrough, then open the page and try it yourself.</p>
        </header>
        <div className="grid gap-6 sm:grid-cols-2">
          {reels.map((reel) => (
            <article key={reel.id} className="min-w-0 rounded-2xl border border-border bg-paper-raised p-5">
              <video
                aria-label={reel.title}
                controls playsInline preload="none" width={1080} height={1920}
                poster={`/media/reels/${reel.id}.jpg`}
                className="mx-auto aspect-[9/16] w-full max-w-[19rem] rounded-lg bg-plum object-contain"
              >
                <source src={`/media/reels/${reel.id}.mp4`} type="video/mp4" />
                <a href={`/media/reels/${reel.id}.mp4`}>Download the video</a>
              </video>
              <p className="mt-5 text-xs font-semibold text-muted-foreground">{reel.label}</p>
              <h2 className="mt-1 font-display text-2xl text-primary">{reel.title}</h2>
              <p className="mt-2 text-sm text-muted-foreground">{reel.description}</p>
              <Link href={reel.link} className="mt-4 inline-flex min-h-11 items-center font-semibold text-primary underline underline-offset-4">
                {reel.action}
              </Link>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
