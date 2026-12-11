export interface VerifiedCaseStudy {
  slug: string;
  title: string;
  clientName: string;
  location: string;
  eventDate: string;
  category: string;
  status: "verified-live";
  liveUrl: string;
  overview: string;
  requirements: readonly string[];
  problem: string;
  solution: string;
  servicesDelivered: readonly string[];
  designApproach: string;
  journey: {
    before: string;
    during: string;
    after: string;
  };
  verifiedFacts: readonly string[];
  relatedServiceSlugs: readonly string[];
}

export interface PendingPortfolioItem {
  slug: string;
  title: string;
  category: string;
  status: "pending-verification";
  note: string;
}

export const VERIFIED_PORTFOLIO_PROJECTS: readonly VerifiedCaseStudy[] = [
  {
    slug: "sv-dichaon-kalan-annual-day",
    title: "Annual Day Digital Invitation — Bharat: A Story Still Being Written",
    clientName: "Government Co-ed Sarvodaya Vidyalaya, Dichaon Kalan",
    location: "Dichaon Kalan, New Delhi",
    eventDate: "5 December 2026, 10:00 AM",
    category: "Educational Events · School Annual Day",
    status: "verified-live",
    liveUrl: "https://sv-co-ed-dichaon-kalan.netlify.app/",
    overview:
      "A bespoke bilingual (Hindi & English) digital invitation website created for the Annual Day celebration at Government Co-ed Sarvodaya Vidyalaya, Dichaon Kalan.",
    requirements: [
      "Present the Annual Day theme ('Bharat: a cinematic journey from 1857 to the present') with dignity and cultural warmth.",
      "Support both Hindi (Devanagari) and English copy cleanly on mobile phones used by parents, faculty, and guests.",
      "Deliver fast first-load performance with responsive imagery and clear date, time, and venue details.",
    ],
    problem:
      "Traditional printed invitations and forwarded image flyers are difficult to read on small phone screens and fail to convey the thematic narrative of an institutional Annual Day.",
    solution:
      "Built a dedicated, lightweight digital invitation website with custom paper-cut inspired visual storytelling, bilingual Open Graph metadata for clean WhatsApp previews, and responsive mobile-first typography.",
    servicesDelivered: [
      "Bespoke digital invitation website",
      "Bilingual Hindi & English typography",
      "Custom WhatsApp / social Open Graph preview card",
      "Responsive mobile & desktop optimisation",
    ],
    designApproach:
      "Paired warm celebratory storytelling with restrained dark-slate contrast, Cormorant display typography, and separate mobile/desktop preloaded artwork so the invitation opens swiftly even on cellular connections.",
    journey: {
      before:
        "Shared as a clean WhatsApp-ready link with bilingual title and poster preview so parents and dignitaries had exact date and 10:00 AM timing.",
      during:
        "Served as an accessible digital programme reference for attending families and faculty.",
      after:
        "Remains a verified live reference demonstrating Jayant Moments' institutional digital craft.",
    },
    verifiedFacts: [
      "Live public URL verified at sv-co-ed-dichaon-kalan.netlify.app",
      "Bilingual Hindi (hi_IN) and English (en_IN) Open Graph sharing metadata",
      "Dedicated mobile and desktop responsive asset delivery",
    ],
    relatedServiceSlugs: [
      "school-annual-day-websites",
      "digital-invitation-websites",
      "event-itineraries-and-guides",
    ],
  },
] as const;

export const PENDING_PORTFOLIO_PROJECTS: readonly PendingPortfolioItem[] = [
  {
    slug: "golden-wedding-anniversary",
    title: "Golden Wedding Anniversary Digital Experience",
    category: "Personal Celebrations · 50th Anniversary",
    status: "pending-verification",
    note: "Project verification and explicit client media permission are currently in progress. Per Jayant Moments privacy standards, personal family photographs and client details are not published without signed permission.",
  },
] as const;
