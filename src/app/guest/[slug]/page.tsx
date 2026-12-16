import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { cache } from "react";
import { isPublished } from "@/lib/customer/event";
import { EventCard } from "@/components/customer/EventCard";
import { customerConfig, readWorkspace } from "@/lib/customer/workspace";

export const dynamic = "force-dynamic";

const guestEvent = cache(async (slug: string) => {
  const config = customerConfig();
  if (!config) return null;
  const published = (await readWorkspace(config, slug))?.value?.published;
  return published && isPublished(published) ? published.event : null;
});

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const event = await guestEvent((await params).slug);
  return {
    title: event?.title ?? "Event invitation",
    robots: { index: false, follow: false },
    referrer: "no-referrer",
    openGraph: event ? { title: event.title, description: event.host || "Event details" } : undefined,
  };
}

export default async function GuestPage({ params }: { params: Promise<{ slug: string }> }) {
  const event = await guestEvent((await params).slug);
  if (!event) notFound();
  return <section data-guest-page className="mx-auto max-w-xl px-4 py-10 sm:py-16"><EventCard event={event} /></section>;
}
