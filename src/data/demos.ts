import type { MediaId } from "@/data/media";
import type { EventCategorySlug } from "@/data/event-categories";
import type { PackageId } from "@/data/pricing";

export type DemoInteractiveKind =
  | "wedding-qr"
  | "school-bilingual"
  | "corporate-conference"
  | "qr-gallery-sandbox"
  | "editorial-story";

export interface DemoExperience {
  slug: string;
  title: string;
  categoryLabel: string;
  eventCategorySlug: EventCategorySlug;
  isFlagship: boolean;
  interactiveKind: DemoInteractiveKind;
  headline: string;
  subheadline: string;
  dateLabel: string;
  locationLabel: string;
  summary: string;
  demoNotice: string;
  highlights: readonly string[];
  mediaId?: MediaId;
  surface: "rose" | "plum" | "sage" | "paper";
  recommendedPackageId: PackageId;
  schedule: readonly {
    time: string;
    title: string;
    location: string;
    note: string;
  }[];
  relatedServiceSlugs: readonly string[];
}

export const DEMO_EXPERIENCES: readonly DemoExperience[] = [
  {
    slug: "luxury-indian-wedding",
    title: "Luxury Indian Wedding & Live QR Gallery",
    categoryLabel: "Flagship Demo · Weddings",
    eventCategorySlug: "weddings",
    isFlagship: true,
    interactiveKind: "wedding-qr",
    headline: "Aarav & Meera — Jaipur",
    subheadline:
      "Multi-ceremony wedding guide, interactive local RSVP, and live QR photo upload & moderation sandbox.",
    dateLabel: "14–16 December 2026 (Fictional Demo)",
    locationLabel: "Jaipur Heritage Courtyard",
    summary:
      "Experience how couples and planners unite three days of ceremonies, guest RSVPs, and a browser-based QR photo wall in one cohesive mobile experience.",
    demoNotice:
      "Studio Concept Demonstration — fictional couple, venue, and browser-only QR upload sandbox. No data or photos leave your browser.",
    highlights: [
      "3-day ceremony schedule",
      "Interactive local RSVP",
      "Live QR upload & moderation sandbox",
      "Dress & arrival notes",
    ],
    mediaId: "wedding-ceremony",
    surface: "rose",
    recommendedPackageId: "experience",
    schedule: [
      {
        time: "Day 1 · 16:00",
        title: "Mehendi & Courtyard Tea",
        location: "Fountain Lawn",
        note: "Festive greens & florals; shaded seating available.",
      },
      {
        time: "Day 2 · 19:30",
        title: "Sangeet Evening",
        location: "Darbar Pavilion",
        note: "Live QR photo wall active at the entrance.",
      },
      {
        time: "Day 3 · 10:30",
        title: "Wedding Ceremony & Lunch",
        location: "Central Mandap",
        note: "Step-free access from North Gate drop-off.",
      },
    ],
    relatedServiceSlugs: [
      "wedding-couple-storytelling-websites",
      "rsvp-systems",
      "qr-guest-photo-sharing",
      "moderated-live-photo-walls",
    ],
  },
  {
    slug: "school-annual-day",
    title: "School Annual Day (Bilingual EN / HI)",
    categoryLabel: "Flagship Demo · Educational Events",
    eventCategorySlug: "educational-events",
    isFlagship: true,
    interactiveKind: "school-bilingual",
    headline: "Vidya Mandir Annual Day",
    subheadline:
      "Bilingual English/Hindi invitation switcher, programme order, digital parent pass, and privacy-first institutional framing.",
    dateLabel: "18 December 2026 · 10:00 AM (Fictional Demo)",
    locationLabel: "School Auditorium, New Delhi",
    summary:
      "Built for principals and school coordinators to replace lost paper circulars with a dignified, bilingual mobile invitation.",
    demoNotice:
      "Studio Concept Demonstration — fictional school name and schedule. See our Portfolio page for the verified Sarvodaya Vidyalaya case study.",
    highlights: [
      "English / Hindi toggle",
      "Programme sequence",
      "Digital parent entry pass",
      "Child-privacy defaults",
    ],
    surface: "plum",
    recommendedPackageId: "signature",
    schedule: [
      {
        time: "10:00",
        title: "Lamp Lighting & Welcome Address",
        location: "Main Auditorium",
        note: "Parents seated by 09:45 AM.",
      },
      {
        time: "10:45",
        title: "Cultural & Academic Showcase",
        location: "Auditorium Stage",
        note: "Student choir, theatre, and annual awards.",
      },
      {
        time: "12:30",
        title: "Vote of Thanks & Refreshments",
        location: "East Courtyard",
        note: "Private parent gallery link shared post-event.",
      },
    ],
    relatedServiceSlugs: [
      "school-annual-day-websites",
      "digital-invitation-websites",
      "private-event-galleries",
    ],
  },
  {
    slug: "corporate-conference",
    title: "Corporate Summit & Live Poll",
    categoryLabel: "Flagship Demo · Corporate Events",
    eventCategorySlug: "corporate-events",
    isFlagship: true,
    interactiveKind: "corporate-conference",
    headline: "Meridian Leadership Summit",
    subheadline:
      "Track-filtered conference agenda, speaker profiles, scannable QR attendee pass, and live audience poll.",
    dateLabel: "24 January 2027 (Fictional Demo)",
    locationLabel: "Convention Hall B, Gurugram",
    summary:
      "Demonstrates how corporate HR, marketing, and agency teams deliver a brand-aligned conference experience without enterprise bloat.",
    demoNotice:
      "Studio Concept Demonstration — fictional company and agenda. Poll votes stay local in your browser.",
    highlights: [
      "Track-filtered agenda",
      "Live audience poll",
      "QR attendee badge",
      "Speaker & venue guide",
    ],
    mediaId: "corporate-auditorium",
    surface: "sage",
    recommendedPackageId: "bespoke",
    schedule: [
      {
        time: "09:30",
        title: "Check-In & Morning Coffee",
        location: "Atrium Desk",
        note: "Present your mobile QR pass at Gate 2.",
      },
      {
        time: "10:30",
        title: "Keynote: Connected Operations",
        location: "Plenary Hall",
        note: "Includes live audience poll.",
      },
      {
        time: "14:00",
        title: "Product & Partner Breakouts",
        location: "Tracks A & B",
        note: "Filterable by track inside the demo.",
      },
    ],
    relatedServiceSlugs: [
      "corporate-event-microsites",
      "qr-check-in-verification",
      "live-polls-and-qa",
      "event-analytics-reports",
    ],
  },
  {
    slug: "live-qr-gallery",
    title: "Live QR Photo Wall & Moderation Sandbox",
    categoryLabel: "Interactive Tool · Moments Live",
    eventCategorySlug: "weddings",
    isFlagship: false,
    interactiveKind: "qr-gallery-sandbox",
    headline: "Scan. Upload. Moderate. Display.",
    subheadline:
      "Test the complete guest QR upload and moderator approval flow directly in your browser.",
    dateLabel: "Interactive Sandbox (Resets on reload)",
    locationLabel: "Browser-only Simulation",
    summary:
      "Upload permitted sample images, review them in the Moderation Queue, and watch approved photos appear in the Live Photo Wall.",
    demoNotice:
      "Browser-only sandbox — images are never sent to a server or stored permanently.",
    highlights: [
      "SVG event QR code",
      "MIME & 5 MB file check",
      "Moderation queue",
      "Live wall preview",
    ],
    mediaId: "outdoor-gathering",
    surface: "plum",
    recommendedPackageId: "experience",
    schedule: [
      {
        time: "Step 1",
        title: "Guest scans table QR",
        location: "Mobile browser",
        note: "No app download required.",
      },
      {
        time: "Step 2",
        title: "Moderator approves uploads",
        location: "Moderation queue",
        note: "Prevents unwanted photos on venue screens.",
      },
      {
        time: "Step 3",
        title: "Live wall & private album",
        location: "Venue screen / post-event",
        note: "Preserved for the agreed hosting window.",
      },
    ],
    relatedServiceSlugs: [
      "qr-guest-photo-sharing",
      "moderated-live-photo-walls",
      "private-event-galleries",
    ],
  },
  {
    slug: "golden-wedding-anniversary",
    title: "Golden Wedding Anniversary Memory Book",
    categoryLabel: "Concept Demo · Personal Celebrations",
    eventCategorySlug: "personal-celebrations",
    isFlagship: false,
    interactiveKind: "editorial-story",
    headline: "Fifty Years Together",
    subheadline:
      "Cross-generational anniversary invitation, timeline chapters, and curated family tribute notes.",
    dateLabel: "11 February 2027 (Fictional Demo)",
    locationLabel: "New Delhi Family Residence",
    summary:
      "Designed with generous 18px typography and high contrast so elders and younger relatives read every chapter comfortably.",
    demoNotice:
      "Studio Concept Demonstration — fictional couple and timeline. Not a published client project.",
    highlights: [
      "Decade-by-decade chapters",
      "Elder-friendly typography",
      "Family dinner guide",
      "Tribute notes",
    ],
    mediaId: "anniversary-couple",
    surface: "rose",
    recommendedPackageId: "signature",
    schedule: [
      {
        time: "18:00",
        title: "Family Tea & Memory Wall",
        location: "Garden Verandah",
        note: "Step-free seating & quiet conversation lounge.",
      },
      {
        time: "19:30",
        title: "Toasts & Anniversary Dinner",
        location: "Dining Hall",
        note: "Curated family favourites menu.",
      },
    ],
    relatedServiceSlugs: [
      "anniversary-storytelling-websites",
      "digital-guestbooks",
      "cinematic-event-memory-websites",
    ],
  },
  {
    slug: "birthday-celebration",
    title: "Milestone Birthday Evening",
    categoryLabel: "Concept Demo · Personal Celebrations",
    eventCategorySlug: "personal-celebrations",
    isFlagship: false,
    interactiveKind: "editorial-story",
    headline: "Thirty & Grateful",
    subheadline:
      "Crisp single-screen birthday invitation with arrival window, dress note, and local RSVP.",
    dateLabel: "06 March 2027 (Fictional Demo)",
    locationLabel: "Hauz Khas Courtyard, New Delhi",
    summary:
      "Shows how an adult milestone birthday feels warm and editorial without bloated templates.",
    demoNotice: "Studio Concept Demonstration — fictional host and venue.",
    highlights: ["Single-tap invite", "Evening timings", "Local RSVP demo", "Map link"],
    mediaId: "birthday-cake",
    surface: "paper",
    recommendedPackageId: "essential",
    schedule: [
      {
        time: "19:30",
        title: "Welcome Drinks & Acoustic Set",
        location: "Rooftop Terrace",
        note: "Smart casual evening wear.",
      },
      {
        time: "21:00",
        title: "Dinner & Cake Cutting",
        location: "Main Table",
        note: "Valet parking at main gate.",
      },
    ],
    relatedServiceSlugs: ["digital-invitation-websites", "rsvp-systems"],
  },
  {
    slug: "college-festival",
    title: "College Cultural & Tech Fest Portal",
    categoryLabel: "Concept Demo · Educational Events",
    eventCategorySlug: "educational-events",
    isFlagship: false,
    interactiveKind: "editorial-story",
    headline: "Aarohan Fest 2027",
    subheadline:
      "Multi-stage campus festival schedule, competition rules, sponsor strip, and student QR pass.",
    dateLabel: "12–14 February 2027 (Fictional Demo)",
    locationLabel: "University Campus Grounds",
    summary:
      "Built for student committees needing fast mobile schedules and registration clarity.",
    demoNotice: "Studio Concept Demonstration — fictional college festival.",
    highlights: ["Multi-day schedule", "Event categories", "QR student pass", "Sponsor section"],
    surface: "sage",
    recommendedPackageId: "signature",
    schedule: [
      {
        time: "Day 1 · 10:00",
        title: "Inauguration & Hackathon Kickoff",
        location: "Innovation Block",
        note: "Team check-in with QR pass.",
      },
      {
        time: "Day 2 · 18:00",
        title: "Cultural Night",
        location: "Open Amphitheatre",
        note: "Student ID + digital pass required.",
      },
    ],
    relatedServiceSlugs: ["college-festival-websites", "qr-entry-passes"],
  },
  {
    slug: "convocation",
    title: "University Convocation & Certificate Portal",
    categoryLabel: "Concept Demo · Educational Events",
    eventCategorySlug: "educational-events",
    isFlagship: false,
    interactiveKind: "editorial-story",
    headline: "Class of 2026 Convocation",
    subheadline:
      "Ceremony itinerary, academic robe & reporting guide, parent seating notes, and certificate verification.",
    dateLabel: "20 February 2027 (Fictional Demo)",
    locationLabel: "Convocation Hall",
    summary:
      "Helps graduating cohorts and visiting parents navigate reporting times, seating zones, and digital certificates.",
    demoNotice: "Studio Concept Demonstration — fictional academic institution.",
    highlights: ["Reporting instructions", "Parent seating guide", "Certificate ID check", "Archive link"],
    surface: "plum",
    recommendedPackageId: "experience",
    schedule: [
      {
        time: "08:30",
        title: "Graduand Robing & Verification",
        location: "Academic Block",
        note: "QR pass check at counter 1–4.",
      },
      {
        time: "10:00",
        title: "Academic Procession & Conferral",
        location: "Main Auditorium",
        note: "Live stream & parent gallery link.",
      },
    ],
    relatedServiceSlugs: [
      "certificate-generation-verification",
      "event-itineraries-and-guides",
      "qr-entry-passes",
    ],
  },
  {
    slug: "premium-product-launch",
    title: "Editorial Product Launch Microsite",
    categoryLabel: "Concept Demo · Corporate Events",
    eventCategorySlug: "corporate-events",
    isFlagship: false,
    interactiveKind: "editorial-story",
    headline: "Aura Studio — Launch Evening",
    subheadline:
      "High-contrast launch countdown, VIP & media RSVP, keynote timings, and press kit access.",
    dateLabel: "04 April 2027 (Fictional Demo)",
    locationLabel: "Design District Gallery, Mumbai",
    summary:
      "Showcases how D2C and technology brands frame an intimate press and partner launch.",
    demoNotice: "Studio Concept Demonstration — fictional brand and product.",
    highlights: ["Launch countdown", "VIP & press RSVP", "Media kit section", "Brand-aligned tokens"],
    mediaId: "family-gathering",
    surface: "plum",
    recommendedPackageId: "bespoke",
    schedule: [
      {
        time: "18:30",
        title: "Press Preview & Hands-On",
        location: "Gallery Floor",
        note: "Media badge pickup at reception.",
      },
      {
        time: "19:30",
        title: "Founder Keynote & Reveal",
        location: "Main Stage",
        note: "Followed by dinner.",
      },
    ],
    relatedServiceSlugs: ["product-launch-websites", "corporate-event-microsites"],
  },
  {
    slug: "marathon-event",
    title: "City Marathon & Runner Guide",
    categoryLabel: "Concept Demo · Sports & Entertainment",
    eventCategorySlug: "sports-entertainment",
    isFlagship: false,
    interactiveKind: "editorial-story",
    headline: "NCR Dawn Run 10K / 21K",
    subheadline:
      "Bib & kit pickup schedule, route hydration points, start-corral timings, and runner QR pass.",
    dateLabel: "14 March 2027 · 05:30 AM (Fictional Demo)",
    locationLabel: "Central Park Start Gate",
    summary:
      "Gives thousands of runners one fast mobile page for bib pickup, gate timings, and post-race photo sharing.",
    demoNotice: "Studio Concept Demonstration — fictional marathon event.",
    highlights: ["Corral start times", "Bib pickup guide", "Runner QR pass", "Post-race gallery"],
    surface: "sage",
    recommendedPackageId: "experience",
    schedule: [
      {
        time: "05:00",
        title: "Gates & Baggage Drop Open",
        location: "North Gate",
        note: "Present runner QR pass.",
      },
      {
        time: "05:45",
        title: "21K Half Marathon Flag-Off",
        location: "Corral A",
        note: "Hydration stations every 2.5 km.",
      },
    ],
    relatedServiceSlugs: [
      "event-itineraries-and-guides",
      "qr-entry-passes",
      "qr-guest-photo-sharing",
    ],
  },
] as const;

export function getDemoBySlug(slug: string): DemoExperience | undefined {
  return DEMO_EXPERIENCES.find((demo) => demo.slug === slug);
}
