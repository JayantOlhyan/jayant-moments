import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/layout/Container";

export const metadata: Metadata = {
  title: "About Jayant Moments",
  description:
    "Founded by Jayant Olhyan (Powered by Jayant Systems) in Delhi NCR. An event technology and digital experience studio connecting celebrations before, during, and after.",
};

export default function AboutPage() {
  return (
    <section className="py-12 md:py-16 lg:py-20">
      <Container>
        <div className="max-w-[66ch] border-b border-border pb-10">
          <p className="text-xs font-semibold tracking-[0.06em] text-muted-foreground">
            Powered by Jayant Systems · Delhi NCR, India
          </p>
          <h1 className="mt-3 font-display text-[clamp(2.5rem,5vw,4.5rem)] leading-[1.06] tracking-[-0.03em] text-primary">
            Every moment. Beautifully connected.
          </h1>
          <p className="mt-4 text-base leading-relaxed text-foreground md:text-lg">
            Jayant Moments, founded by <strong>Jayant Olhyan</strong>, is an
            event technology and digital experience studio. We build the digital
            layer before, during, and after gatherings—serving families, couples,
            schools, corporates, and event partners across Delhi NCR and remote
            worldwide.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          <div className="rounded-[22px] border border-border bg-paper-raised p-6">
            <h2 className="font-display text-2xl text-primary">What we do</h2>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              Bespoke digital invitations, event websites, structured RSVPs, QR
              guest photo sharing, live photo walls, and lasting digital albums.
            </p>
          </div>
          <div className="rounded-[22px] border border-border bg-paper-raised p-6">
            <h2 className="font-display text-2xl text-primary">What we do not do</h2>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              We are not a physical wedding planner, photography studio, caterer,
              or venue manager. We partner with those businesses rather than
              competing with them.
            </p>
          </div>
          <div className="rounded-[22px] border border-border bg-paper-raised p-6">
            <h2 className="font-display text-2xl text-primary">Our standards</h2>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              Transparent INR pricing, privacy-first galleries, honest scope
              proposals, and zero fabricated claims or placeholder reviews.
            </p>
          </div>
        </div>

        <div className="mt-10 flex flex-wrap gap-4">
          <Link
            href="/portfolio"
            className="inline-flex min-h-12 items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-bold text-primary-foreground hover:bg-plum-hover"
          >
            View verified portfolio
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
          <Link
            href="/studio"
            className="inline-flex min-h-12 items-center rounded-full border border-primary px-6 py-3 text-sm font-bold text-primary hover:bg-rose-soft/40"
          >
            Inspect studio craft &amp; tokens
          </Link>
        </div>
      </Container>
    </section>
  );
}
