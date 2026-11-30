import type { FaqItem } from "@/data/studio";
import type { MediaId } from "@/data/media";

export const OCCASION_SLUGS = [
  "weddings",
  "birthdays",
  "anniversaries",
  "retirement-farewell",
  "corporate",
  "other-celebrations",
] as const;

export type OccasionSlug = (typeof OCCASION_SLUGS)[number];

export interface OccasionPossibility {
  title: string;
  description: string;
}

export interface Occasion {
  slug: OccasionSlug;
  title: string;
  shortTitle: string;
  summary: string;
  heroHeading: string;
  whoItServes: string;
  intro: string;
  mediaId?: MediaId;
  visualKind: "photo" | "keepsake-art";
  possibilities: OccasionPossibility[];
  contentChecklist: string[];
  scopeNote: string;
  exampleSlugs: string[];
  faq: FaqItem[];
  surfaceTone: "rose" | "sage" | "paper";
  crossLink?: {
    label: string;
    href: string;
    description: string;
  };
}

export const OCCASIONS: readonly Occasion[] = [
  {
    slug: "weddings",
    title: "Weddings",
    shortTitle: "Weddings",
    summary:
      "Multi-function schedules, travel notes, and warm storytelling shaped around your traditions and guest mix.",
    heroHeading: "Wedding invitations and event guides built for every guest.",
    whoItServes:
      "Couples, families, and planners coordinating multi-day celebrations across cities, generations, or cultural traditions.",
    intro:
      "A wedding invitation often has two jobs: sharing the spirit of two families coming together, and giving out-of-town guests clear timings, venues, and attire notes they can open quickly on a phone. We compose bespoke digital invitations and event sites without forcing one visual template, ritual structure, or naming convention.",
    mediaId: "wedding-ceremony",
    visualKind: "photo",
    possibilities: [
      {
        title: "Opening invitation & save-the-date",
        description:
          "A composed digital card sized for mobile sharing, pairing host names, family introductions, and date clarity without clutter.",
      },
      {
        title: "Multi-function schedule & venue guide",
        description:
          "Separate sections for welcome gatherings, ceremonies, and receptions with clear times, dress notes, and external map links.",
      },
      {
        title: "Post-event story & keepsake",
        description:
          "A quiet digital archive combining your story, ceremony notes, and owner-supplied photographs after the celebration.",
      },
    ],
    contentChecklist: [
      "Host names and preferred family framing",
      "Dates, approximate timings, and venue cities or links",
      "Function list with brief guest notes (attire, arrival, accessibility)",
      "Preferred language requirements to discuss during scoping",
      "Approved typography preferences or supplied photography",
    ],
    scopeNote:
      "Studio commissions focus on bespoke invitation design and event information architecture. Production guest-list administration, automated WhatsApp or SMS broadcasts, seating charts, and gift registries are not included automatically and require separate scoping.",
    exampleSlugs: ["the-beginning"],
    faq: [
      {
        question: "Can we adapt wording for interfaith or multi-family ceremonies?",
        answer:
          "Yes. Copy, naming order, and function labels are written around your families and traditions rather than locked into a fixed template.",
      },
      {
        question: "Can guests open the invitation easily on WhatsApp and older phones?",
        answer:
          "Yes. Layouts are designed mobile-first with readable 16px+ body text, direct links, and low transfer weight so pages load reliably on cellular connections.",
      },
      {
        question: "Do you handle live guest RSVPs and seating management?",
        answer:
          "Our studio websites focus on clear presentation and guest guidance. Any interactive response collection or guest database is scoped separately as an engineering requirement, not assumed by default.",
      },
    ],
    surfaceTone: "rose",
  },
  {
    slug: "birthdays",
    title: "Birthdays",
    shortTitle: "Birthdays",
    summary:
      "Warm, lively invitations and milestone pages for adult and family gatherings that read cleanly on every screen.",
    heroHeading: "Birthday invitations and milestone stories with warmth and clarity.",
    whoItServes:
      "Hosts planning milestone adult birthdays, intimate family dinners, or multi-generational gatherings.",
    intro:
      "A milestone birthday should feel personal and effortless for guests to answer, without looking like a generic e-card or an over-designed template. We shape crisp digital invitations and gathering pages with the right tone—playful, relaxed, or reflective—while keeping personal details thoughtfully bounded.",
    mediaId: "birthday-cake",
    visualKind: "photo",
    possibilities: [
      {
        title: "Milestone dinner or weekend invitation",
        description:
          "An understated digital card with venue arrival notes, timing, and a warm host introduction.",
      },
      {
        title: "Decades & chapter keepsake",
        description:
          "A short editorial story pairing supplied family milestones and photographs with gathering details.",
      },
      {
        title: "Surprise gathering coordination page",
        description:
          "Clear arrival windows, parking or transit guidance, and host contact details so guests arrive smoothly.",
      },
    ],
    contentChecklist: [
      "Honouree and host names as you would like them presented",
      "Date, start time, and venue or neighbourhood details",
      "Any theme, attire note, or dietary guidance for guests",
      "Optional curated notes or owner-cleared photographs",
    ],
    scopeNote:
      "For family and younger-guest privacy, our studio concepts and public examples never publish children's identifiable details or unnecessary age data. Guest messaging campaigns and photo-upload portals sit outside standard studio scope.",
    exampleSlugs: ["a-life-well-celebrated"],
    faq: [
      {
        question: "Do we need dozens of photographs to commission a birthday site?",
        answer:
          "No. Typographic and geometric paper compositions carry an invitation well on their own; approved photographs are optional.",
      },
      {
        question: "Can a birthday invitation stay private to invited guests?",
        answer:
          "Visibility, link sharing, and access expectations are discussed during scoping so the delivery setup matches your comfort level.",
      },
      {
        question: "Is a quick single-screen invitation possible instead of a full multi-page site?",
        answer:
          "Yes. Many birthday projects work best as a focused single-page digital invitation with essential details.",
      },
    ],
    surfaceTone: "paper",
  },
  {
    slug: "anniversaries",
    title: "Anniversaries",
    shortTitle: "Anniversaries",
    summary:
      "Measured storytelling, shared history timelines, and dinner details for personal milestones.",
    heroHeading: "Anniversary invitations and shared-history keepsakes.",
    whoItServes:
      "Couples and adult children organising silver, golden, or intimate anniversary gatherings.",
    intro:
      "Anniversary celebrations bring together people who already share history with the hosts. The digital experience should honour those years calmly—balancing a brief timeline or tribute with practical event logistics that older and younger relatives can both read without squinting.",
    mediaId: "anniversary-couple",
    visualKind: "photo",
    possibilities: [
      {
        title: "Anniversary dinner invitation",
        description:
          "Clear date, venue, and host greeting designed for immediate legibility across phones and tablets.",
      },
      {
        title: "Curated timeline keepsake",
        description:
          "A chronological story highlighting key places and chapters using only owner-supplied, permissioned media.",
      },
      {
        title: "Family gathering itinerary",
        description:
          "Weekend timings, accommodation suggestions, and simple map links for visiting relatives.",
      },
    ],
    contentChecklist: [
      "Couple or family names and the milestone being marked",
      "Date, venue address, and timing outline",
      "Short chapter notes or dates if including a timeline",
      "Permissioned family photographs (if used)",
    ],
    scopeNote:
      "We do not source third-party photographs or publish guest lists. Hosting duration, ongoing edits, and post-event archiving are confirmed in your project proposal.",
    exampleSlugs: ["a-life-well-celebrated"],
    crossLink: {
      label: "Planning a company anniversary instead?",
      href: "/occasions/corporate",
      description:
        "See how we design brand-aligned corporate milestone invitations and event programmes.",
    },
    faq: [
      {
        question: "Can family members across time zones easily check timings?",
        answer:
          "Yes. Schedules are laid out in plain text with explicit dates, local time zones where relevant, and direct venue links.",
      },
      {
        question: "What if we are celebrating a company or institutional anniversary?",
        answer:
          "Corporate and organisational milestones have their own workflow and brand alignment approach under our Corporate occasions page.",
      },
      {
        question: "Can an anniversary site double as a post-dinner digital memory book?",
        answer:
          "Yes, we can structure the page to serve as an invitation first and transition into a calm digital keepsake once agreed in scope.",
      },
    ],
    surfaceTone: "rose",
  },
  {
    slug: "retirement-farewell",
    title: "Retirement & Farewell",
    shortTitle: "Retirement & Farewell",
    summary:
      "Dignified tribute pages and farewell invitations designed for readability across colleagues and family.",
    heroHeading: "Dignified retirement tributes and farewell event guides.",
    whoItServes:
      "Adult children, colleagues, academic departments, and teams honouring a career chapter or departure.",
    intro:
      "A retirement or farewell marks decades of work and relationships. Rather than noisy party graphics, we craft quiet, editorial digital invitations and career-chapter keepsakes with generous type sizes, clear contrast, and straightforward navigation for every generation of guest.",
    visualKind: "keepsake-art",
    possibilities: [
      {
        title: "Career-chapter storytelling page",
        description:
          "Structured milestones celebrating roles, mentorship, and community impact in calm editorial prose.",
      },
      {
        title: "Farewell reception invitation",
        description:
          "A composed event page presenting programme timings, venue access, and host contacts clearly.",
      },
      {
        title: "Curated tribute keepsake",
        description:
          "Editorial layout showcasing pre-gathered, owner-approved notes from colleagues and family.",
      },
    ],
    contentChecklist: [
      "Honouree name, title or career context, and host details",
      "Key career dates or chapter highlights",
      "Farewell gathering date, venue, and accessibility notes",
      "Any pre-collected and approved messages or photographs",
    ],
    scopeNote:
      "Interactive guest message walls, live upload portals, and automated collection forms sit outside standard studio scope. Where tribute notes are included, hosts supply approved text for editorial typesetting, or any custom collection mechanism is scoped separately.",
    exampleSlugs: ["a-life-well-celebrated"],
    faq: [
      {
        question: "Is the layout easy for older guests and retirees to read?",
        answer:
          "Yes. Accessibility is central to our craft: high-contrast ink on warm paper, 16–18px body copy, generous line height, and large interactive targets.",
      },
      {
        question: "Can colleagues submit farewell messages directly on the website?",
        answer:
          "Live user-submitted message boards are not part of standard invitation builds. We either typeset messages you collect and approve, or discuss custom collection separately.",
      },
      {
        question: "Can this work for a colleague relocating abroad as well as retirement?",
        answer:
          "Yes. The same dignified editorial structure adapts naturally to sabbaticals, departures, and emeritus honours.",
      },
    ],
    surfaceTone: "paper",
  },
  {
    slug: "corporate",
    title: "Corporate Events",
    shortTitle: "Corporate",
    summary:
      "Brand-aligned digital invitations, founder milestones, and executive event guides with stakeholder review.",
    heroHeading: "Credible, brand-aligned invitations and event websites for organisations.",
    whoItServes:
      "Corporate communications, HR, leadership teams, and agencies commissioning external-facing digital event pages.",
    intro:
      "Organisational gatherings—company anniversaries, town halls, leadership summits, and partner dinners—need more than a calendar invite and less bloat than an enterprise event suite. We design bespoke digital invitations and programme sites aligned with your approved brand guidelines and review process.",
    mediaId: "corporate-auditorium",
    visualKind: "photo",
    possibilities: [
      {
        title: "Company milestone & anniversary invitation",
        description:
          "A composed digital invitation highlighting organisational heritage and gathering logistics.",
      },
      {
        title: "Agenda & speaker guide",
        description:
          "Clean programme sequencing, speaker introductions, and venue accessibility notes without dashboard clutter.",
      },
      {
        title: "Executive dinner or partner briefing page",
        description:
          "Focused, low-friction information page tailored for quick mobile reference by visiting guests.",
      },
    ],
    contentChecklist: [
      "Approved brand colours, typography, or logo files (if adapting to your house brand)",
      "Event programme, speaker names/titles, and verified venue logistics",
      "Internal reviewer list and sign-off sequence",
      "Approved copy and photography with commercial rights",
    ],
    scopeNote:
      "Our studio designs and builds front-of-house digital invitations and event information experiences. Ticketing, payment processing, attendance analytics, QR check-in, CRM syncing, and enterprise compliance certifications are outside studio scope.",
    exampleSlugs: ["a-shared-milestone"],
    faq: [
      {
        question: "Will the page use Jayant Moments branding or our organisation's identity?",
        answer:
          "Client corporate pages are tailored to your organisation's approved brand tokens, typography, and logos.",
      },
      {
        question: "Does your service include QR check-in, badge printing, or attendance analytics?",
        answer:
          "No. Those are operational event-platform features outside our studio scope. We focus on the invitation and guest information experience.",
      },
      {
        question: "How does review work with multiple internal stakeholders?",
        answer:
          "We share preview builds against agreed milestones so communications, HR, and leadership teams can review copy and layout before launch.",
      },
    ],
    surfaceTone: "sage",
  },
  {
    slug: "other-celebrations",
    title: "Other Celebrations",
    shortTitle: "Other Celebrations",
    summary:
      "Naming ceremonies, graduations, reunions, and housewarmings crafted around your specific gathering.",
    heroHeading: "Bespoke digital invitations for life's other meaningful gatherings.",
    whoItServes:
      "Hosts marking reunions, graduations, housewarmings, naming ceremonies, or community milestones.",
    intro:
      "Not every meaningful gathering fits neatly into a standard category. Whether you are bringing university friends together after ten years, welcoming relatives to a new home, or marking an academic milestone, we design a tailored digital invitation around the details your guests actually need.",
    mediaId: "family-gathering",
    visualKind: "photo",
    possibilities: [
      {
        title: "Batch or family reunion hub",
        description:
          "Clear weekend schedule, neighbourhood tips, and host notes for guests travelling from different cities.",
      },
      {
        title: "Housewarming or open-house card",
        description:
          "A warm single-page invitation with open-house hours, directions, and thoughtful arrival instructions.",
      },
      {
        title: "Graduation or naming ceremony keepsake",
        description:
          "Quiet editorial framing honouring the occasion without exposing private personal records.",
      },
    ],
    contentChecklist: [
      "What you are celebrating and who is hosting",
      "Approximate date, time window, and city or venue",
      "Key details guests will ask about (directions, timing, dress)",
      "Any cultural context or language preferences to discuss",
    ],
    scopeNote:
      "Every unlisted occasion is scoped individually rather than forced into a pre-priced template tier. Tell us what you are planning and we will confirm what fits.",
    exampleSlugs: ["the-beginning", "a-life-well-celebrated"],
    faq: [
      {
        question: "My event isn't listed anywhere else—can we still inquire?",
        answer:
          "Yes. Select 'Other celebrations' or 'Not sure yet' in the inquiry form and describe your occasion in your own words.",
      },
      {
        question: "Do you offer ready-made packages for housewarmings or reunions?",
        answer:
          "No. We scope each project based on what your gathering requires rather than publishing rigid preset packages.",
      },
      {
        question: "Can we keep a naming ceremony invitation discreet for close family only?",
        answer:
          "Yes. We avoid publishing minors' details on studio examples and discuss appropriate sharing boundaries during scoping.",
      },
    ],
    surfaceTone: "paper",
  },
] as const;

export function getOccasionBySlug(slug: string): Occasion | undefined {
  return OCCASIONS.find((item) => item.slug === slug);
}
