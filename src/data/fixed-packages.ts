import { EVENT_CATEGORIES } from "@/data/event-categories";

export const FIXED_TIERS = [
  { id: "baseline", name: "Baseline", price: 1000 },
  { id: "plus", name: "Plus", price: 2000 },
  { id: "complete", name: "Complete", price: 5000 },
] as const;

export const PACKAGE_COMPARISON = [
  ["Deliverable", "Shareable invitation image", "Mobile invitation page + image", "Mobile event guide + image"],
  ["Schedule entries", "One", "One", "Up to three"],
  ["Venue directions", "Venue text", "Map link", "Map links per entry"],
  ["Content changes before approval", "One revision", "One revision", "Two revisions"],
  ["Hosting after publication", "Image download", "30 days", "90 days"],
  ["Response collection", "—", "—", "Link to your existing form"],
] as const;

const eventExamples = {
  weddings: ["Ceremony invitation", "Wedding invitation page", "Multi-function wedding guide"],
  "personal-celebrations": ["Milestone invitation", "Celebration invitation page", "Family celebration guide"],
  "educational-events": ["School event invitation", "Annual-day invitation page", "School programme guide"],
  "corporate-events": ["Corporate event invitation", "Conference invitation page", "Conference agenda guide"],
  "sports-entertainment": ["Fixture invitation", "Meet invitation page", "Match or meet programme"],
  "community-cultural": ["Community invitation", "Celebration invitation page", "Cultural programme guide"],
} as const;

export function getFixedPackage(categoryId: string, tierId: string) {
  const category = EVENT_CATEGORIES.find(({ slug }) => slug === categoryId);
  const tier = FIXED_TIERS.find(({ id }) => id === tierId);
  if (!category || !tier) return null;

  const column = FIXED_TIERS.indexOf(tier);
  return {
    category,
    tier,
    title: eventExamples[category.slug][column],
    features: PACKAGE_COMPARISON.map(([label, ...values]) => ({ label, value: values[column] })),
  };
}
