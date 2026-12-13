export type PartnerVerticalSlug =
  | "wedding-planners"
  | "photographers"
  | "venues"
  | "event-agencies"
  | "white-label";

export interface PartnerModel {
  id: "referral" | "active_sales" | "reseller" | "white_label";
  name: string;
  rateLabel: string;
  summary: string;
  rules: string;
}

export interface PartnerVertical {
  slug: PartnerVerticalSlug;
  title: string;
  audienceLabel: string;
  headline: string;
  subheadline: string;
  businessProblem: string;
  howWeComplement: string;
  revenueOpportunity: string;
  operationalSplit: {
    partnerOwns: readonly string[];
    jayantMomentsOwns: readonly string[];
  };
  relevantDemoSlugs: readonly string[];
  faqs: readonly { question: string; answer: string }[];
  seo: {
    title: string;
    description: string;
  };
}

export const PARTNER_MODELS: readonly PartnerModel[] = [
  {
    id: "referral",
    name: "Referral Partner",
    rateLabel: "Proposed 15% commission",
    summary:
      "Introduce your client to Jayant Moments. We handle scoping, design, delivery, and support.",
    rules: "Calculated on eligible collected revenue only.",
  },
  {
    id: "active_sales",
    name: "Active Sales Partner",
    rateLabel: "Proposed 20% commission",
    summary:
      "Co-present Jayant Moments in your client proposals and coordinate brief collection.",
    rules: "Calculated on eligible collected revenue; does not stack with wholesale pricing.",
  },
  {
    id: "reseller",
    name: "Reseller (Wholesale)",
    rateLabel: "₹2,199 – ₹31,999+ wholesale",
    summary:
      "Purchase packages at proposed wholesale rates and bill your client directly at agreed retail pricing.",
    rules: "Margins are built into wholesale rates; referral commissions do not stack.",
  },
  {
    id: "white_label",
    name: "White-Label Partner",
    rateLabel: "Negotiated commercial terms",
    summary:
      "Deliver invitations, event sites, and private galleries under your own agency or studio brand.",
    rules: "Custom commercial agreement & onboarding.",
  },
] as const;

export const PARTNER_VERTICALS: readonly PartnerVertical[] = [
  {
    slug: "wedding-planners",
    title: "Wedding Planners",
    audienceLabel: "Planners & Hospitality Coordinators",
    headline: "Turn every wedding itinerary into a cohesive digital guest experience.",
    subheadline:
      "Stop fielding repetitive venue, timing, and dress-code calls—while adding a high-margin digital layer to every wedding you plan.",
    businessProblem:
      "Planners spend weeks answering guest WhatsApp questions, managing messy RSVP spreadsheets, and sending static PDFs that look dated.",
    howWeComplement:
      "Jayant Moments builds the bespoke invitation, multi-ceremony website, RSVP flow, and QR guest photo wall—leaving you free to run physical hospitality.",
    revenueOpportunity:
      "Earn proposed 15%–20% referral commissions or resell Experience packages (wholesale ₹15,499 vs suggested retail ₹19,999).",
    operationalSplit: {
      partnerOwns: [
        "Client relationship & wedding schedule confirmation",
        "Brief handover & approval coordination",
      ],
      jayantMomentsOwns: [
        "Design, mobile build, RSVP & QR setup",
        "Pre-launch QA & scheduled remote event support",
      ],
    },
    relevantDemoSlugs: ["luxury-indian-wedding", "live-qr-gallery", "white-label-partner-portal"],
    faqs: [
      {
        question: "Do you handle physical decor or on-site vendor management?",
        answer: "No. We never compete with planners—we build only the digital experience.",
      },
      {
        question: "Can we combine referral commission with wholesale rates?",
        answer: "No. Referral commissions and wholesale margins do not stack.",
      },
    ],
    seo: {
      title: "Wedding Planner Partner Programme — Jayant Moments",
      description:
        "Partner with Jayant Moments to offer bespoke wedding websites, RSVPs, and QR photo walls with wholesale or commission margins.",
    },
  },
  {
    slug: "photographers",
    title: "Photographers & Videographers",
    audienceLabel: "Photography Studios & Cinematographers",
    headline: "Deliver private digital galleries and QR guest photo collection alongside your shoots.",
    subheadline:
      "Replace expiring drive links with branded digital albums, save-the-date sites, and candid QR guest uploads.",
    businessProblem:
      "Sending generic cloud folders undersells months of photography craft, and clients constantly ask how to collect candid guest phone shots.",
    howWeComplement:
      "Pair your edited stills with a curated Moments Gallery and let guests contribute candid phone shots via QR without touching your primary shoot.",
    revenueOpportunity:
      "Bundle Signature (wholesale ₹5,999) or Experience (wholesale ₹15,499) into your studio packages, or earn 15%–20% on referrals.",
    operationalSplit: {
      partnerOwns: [
        "Photography, editing, and final media export",
        "Client studio relationship",
      ],
      jayantMomentsOwns: [
        "Gallery presentation, QR standee artwork, and hosting management",
        "Privacy controls & renewal reminders",
      ],
    },
    relevantDemoSlugs: ["live-qr-gallery", "post-event-keepsake-archive", "white-label-partner-portal"],
    faqs: [
      {
        question: "Will our studio name be credited?",
        answer: "Yes—reseller and white-label options support studio-branded gallery delivery.",
      },
    ],
    seo: {
      title: "Photographer Digital Gallery Platform & Partner Programme",
      description:
        "Branded digital albums, QR guest photo collection, and wholesale packages for wedding photographers.",
    },
  },
  {
    slug: "venues",
    title: "Hotels, Resorts & Banquet Halls",
    audienceLabel: "Hospitality & Venue Partners",
    headline: "Give every booked event a branded digital guide and QR hospitality experience.",
    subheadline:
      "Help guests find your property, parking gates, room blocks, and banquet halls effortlessly.",
    businessProblem:
      "Guests arrive late or confused at large resorts and multi-hall banquet properties because static invites lack clear gate and room guidance.",
    howWeComplement:
      "Provide an optional digital invitation, QR table signage, and property directions add-on for every wedding or corporate booking.",
    revenueOpportunity:
      "Position as a value-added hospitality perk or earn 15%–20% referral commission per booked digital package.",
    operationalSplit: {
      partnerOwns: [
        "Property map pins, gate instructions, and booking introduction",
      ],
      jayantMomentsOwns: [
        "Custom digital guide, QR signage design, and hosting",
      ],
    },
    relevantDemoSlugs: ["luxury-indian-wedding", "corporate-conference"],
    faqs: [
      {
        question: "Does this work for corporate offsites as well as weddings?",
        answer: "Yes—our system adapts cleanly to both social celebrations and corporate conferences.",
      },
    ],
    seo: {
      title: "Hotel & Banquet Venue Partner Programme — Jayant Moments",
      description:
        "Offer branded digital event guides and QR photo sharing to wedding and corporate clients at your venue.",
    },
  },
  {
    slug: "event-agencies",
    title: "Event Management Agencies",
    audienceLabel: "Corporate & Experiential Agencies",
    headline: "A reliable digital experience team on call for conferences, launches, and summits.",
    subheadline:
      "Launch brand-compliant registration sites, QR entry passes, and live audience polls without pulling engineers off other work.",
    businessProblem:
      "Enterprise event platforms are rigid and expensive, while last-minute agency microsites strain internal bandwidth.",
    howWeComplement:
      "We act as your dedicated digital infrastructure partner from pre-event registration to post-event analytics.",
    revenueOpportunity:
      "Resell Bespoke packages (wholesale starting at ₹31,999 vs ₹39,999+ retail) or negotiate white-label retainers.",
    operationalSplit: {
      partnerOwns: ["Client account management & on-site production"],
      jayantMomentsOwns: ["Microsite, registration, QR passes, live polls & reporting"],
    },
    relevantDemoSlugs: ["corporate-conference", "premium-product-launch"],
    faqs: [
      {
        question: "Can microsites match our client's exact brand book?",
        answer: "Yes. Corporate builds adopt the client's approved colours, fonts, and logos.",
      },
    ],
    seo: {
      title: "Event Agency Digital Partner Programme — Jayant Moments",
      description:
        "Dedicated corporate event microsites, QR check-in, and live engagement for event management agencies.",
    },
  },
  {
    slug: "white-label",
    title: "White-Label Solutions",
    audienceLabel: "Invitation Designers, Decorators & Studios",
    headline: "Sell connected digital invitations and event galleries under your own brand.",
    subheadline:
      "Expand your creative studio's offerings from print or decor into full-lifecycle digital event technology.",
    businessProblem:
      "Invitation designers and creative studios get asked for matching event websites and QR photo sharing but lack development capacity.",
    howWeComplement:
      "You supply the visual direction or client brief; we engineer the mobile-first website, QR system, and hosting under negotiated white-label terms.",
    revenueOpportunity:
      "Negotiated commercial margins with wholesale pricing starting at ₹2,199 (Essential) to ₹31,999+ (Bespoke).",
    operationalSplit: {
      partnerOwns: ["Client branding, invoicing, and primary creative direction"],
      jayantMomentsOwns: ["Frontend engineering, hosting, QR infrastructure, and QA"],
    },
    relevantDemoSlugs: ["white-label-partner-portal", "luxury-indian-wedding", "live-qr-gallery"],
    faqs: [
      {
        question: "How are white-label commercial terms agreed?",
        answer: "Terms are negotiated directly based on expected annual event volume and support needs.",
      },
    ],
    seo: {
      title: "White-Label Digital Invitations & Event Portals",
      description:
        "Offer digital invitations, event websites, and QR galleries under your own studio brand.",
    },
  },
] as const;

export function getPartnerVerticalBySlug(slug: string): PartnerVertical | undefined {
  return PARTNER_VERTICALS.find((v) => v.slug === slug);
}
