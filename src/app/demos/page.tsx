import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { DemosDirectoryClient } from "@/components/demos/DemosDirectoryClient";

export const metadata: Metadata = {
  title: "Live Demonstrations & Client Proposals (14 Interactive Examples)",
  description:
    "Experience all 14 Jayant Moments interactive demonstrations and complete client proposals—covering weddings, bilingual school annual days, corporate summits, QR galleries, keepsakes, and white-label partner portals.",
};

export default function DemosIndexPage() {
  return (
    <section className="py-12 md:py-16 lg:py-20">
      <Container>
        <div className="mb-12 grid gap-6 border-b border-border pb-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="jm-kicker text-brass-ink">
              Interactive studio demonstrations &amp; live proposals
            </p>
            <h1 className="mt-3 font-display text-[clamp(2.5rem,5vw,4.5rem)] leading-[1.06] tracking-[-0.03em] text-primary">
              Experience every detail before you commission.
            </h1>
          </div>
          <div className="space-y-3 lg:col-span-5">
            <p className="text-base leading-relaxed text-muted-foreground md:text-lg">
              Every example below pairs a live, interactive guest experience
              (desktop &amp; 390px phone view) with its complete Before / During /
              After client proposal dossier.
            </p>
            <p className="text-xs text-muted-foreground">
              Looking for verified delivered client work?{" "}
              <Link
                href="/portfolio"
                className="inline-flex items-center gap-1 font-bold text-primary underline underline-offset-4"
              >
                Visit the verified portfolio
                <ArrowUpRight className="size-3.5" aria-hidden="true" />
              </Link>
            </p>
          </div>
        </div>

        <Link href="/reels" className="mb-6 inline-flex min-h-11 items-center gap-2 font-semibold text-primary underline underline-offset-4">
          Watch the short walkthroughs
          <ArrowUpRight className="size-4" aria-hidden="true" />
        </Link>
        <DemosDirectoryClient />
      </Container>
    </section>
  );
}
