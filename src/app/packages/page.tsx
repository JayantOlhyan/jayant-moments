import type { Metadata } from "next";
import { FixedPackages } from "@/components/FixedPackages";
import { Container } from "@/components/layout/Container";

export const metadata: Metadata = {
  title: "Digital Event Packages",
  description: "Compare fixed-scope digital invitations and event guides from ₹1,000.",
};

export default async function PackagesPage({ searchParams }: {
  searchParams: Promise<{ event?: string }>;
}) {
  const { event } = await searchParams;
  return <div className="py-12 md:py-16"><Container><FixedPackages categoryId={event} /></Container></div>;
}
