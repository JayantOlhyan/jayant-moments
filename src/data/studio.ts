export interface ServiceOutcome {
  id: string;
  title: string;
  summary: string;
  recipientSees: string;
  hostProvides: string;
  scopedSeparately: string;
}

export interface ProcessStep {
  stepNumber: string;
  title: string;
  description: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const SERVICES: readonly ServiceOutcome[] = [
  {
    id: "digital-invitations",
    title: "Digital invitations",
    summary:
      "Bespoke mobile-ready invitations crafted with composed typography, warm colour, and a clear opening gesture.",
    recipientSees:
      "An immediate greeting that opens cleanly on phones, showing host names, date, venue, and key notes without pinch-zooming.",
    hostProvides:
      "Occasion details, host naming preferences, verified dates/venues, and any language or cultural framing notes.",
    scopedSeparately:
      "Automated WhatsApp/SMS bulk campaigns, guest-list tracking portals, and video/MP4 exports.",
  },
  {
    id: "event-websites",
    title: "Event websites",
    summary:
      "Structured multi-section event guides that hold schedules, venue links, attire context, and host stories in one calm place.",
    recipientSees:
      "A clear, scannable guide for single gatherings or multi-day celebrations, readable across generations and screen sizes.",
    hostProvides:
      "Function timings, venue details, travel or accommodation notes, and any approved visual materials.",
    scopedSeparately:
      "Custom RSVP administration, ticketing, QR check-in, seating plans, and multi-tenant event hosting.",
  },
  {
    id: "digital-stories-keepsakes",
    title: "Digital stories & keepsakes",
    summary:
      "Editorial tribute pages and digital keepsakes for anniversaries, retirements, and milestone memories worth returning to.",
    recipientSees:
      "Thoughtful chapters combining narrative prose and owner-approved photographs in a lasting, unhurried layout.",
    hostProvides:
      "Chapter notes, timeline dates, curated tribute messages, and permissioned photography with verified rights.",
    scopedSeparately:
      "Live guest-upload portals, public comment moderation systems, and perpetual hosting guarantees.",
  },
] as const;

export const PROCESS_STEPS: readonly ProcessStep[] = [
  {
    stepNumber: "01",
    title: "Share the occasion",
    description:
      "Tell us what you are celebrating, your approximate date, preferred language, and whether you need an invitation, an event site, or a keepsake.",
  },
  {
    stepNumber: "02",
    title: "Agree the scope",
    description:
      "We confirm exact deliverables, revision rounds, timeline, hosting arrangements, and clear boundaries in a written proposal before work starts.",
  },
  {
    stepNumber: "03",
    title: "Design and review",
    description:
      "You supply approved wording and any owned media; we craft the layout, test phone and desktop legibility, and refine within the agreed review cycle.",
  },
  {
    stepNumber: "04",
    title: "Launch and share",
    description:
      "Once approved, your digital experience goes live on the agreed web address, ready to share with guests in the format defined in your proposal.",
  },
] as const;

export const HOST_INPUTS: readonly string[] = [
  "Occasion type and who is hosting",
  "Confirmed or approximate event date (separate from your desired delivery date)",
  "Event wording, schedule details, and any approved photographs or brand files",
  "Preferred language or cultural requirements to review during scoping",
] as const;

export const HOME_FAQS: readonly FaqItem[] = [
  {
    question: "What does Jayant Moments create?",
    answer:
      "We design and build bespoke digital invitations, personalised event websites, and digital storytelling or keepsake pages. We focus exclusively on the digital experience around your gathering—physical event planning, venue booking, catering, decor, and on-site management are outside our scope.",
  },
  {
    question: "Which occasions do you work on?",
    answer:
      "We work across weddings, birthdays, anniversaries, retirement and farewell gatherings, corporate milestones, and other personal celebrations such as reunions, graduations, naming ceremonies, and housewarmings.",
  },
  {
    question: "How does a bespoke project start?",
    answer:
      "Start with a short inquiry sharing your occasion, approximate date, and what you have in mind. We review fit, discuss your content and language needs, and prepare a written proposal setting out deliverables, timelines, and commercial terms before any commitment.",
  },
  {
    question: "What do I need to provide?",
    answer:
      "You only need your occasion context, an approximate or confirmed date, the text or details you want guests to read, your preferred language, and any approved photographs or corporate brand assets you have permission to use.",
  },
  {
    question: "Can guests open everything easily on ordinary phones?",
    answer:
      "Yes. Every page is designed mobile-first with readable 16px+ body text, high-contrast surfaces, large touch targets, and light page weight so guests can open links shared over chat or email without wrestling with heavy downloads.",
  },
  {
    question: "Can language or cultural requirements be discussed?",
    answer:
      "Yes. Our website opens in English for India-based and international hosts, and we welcome discussion of varied cultural traditions, family naming conventions, and multi-script requirements during project scoping.",
  },
  {
    question: "What happens to hosting after the event?",
    answer:
      "Hosting duration, domain handling, renewal, and post-event archiving or takedown are agreed upfront in each project proposal rather than assumed under an open-ended promise.",
  },
  {
    question: "How are revisions, pricing, and timelines agreed?",
    answer:
      "Because bespoke projects vary from a single-screen invitation to a multi-day event site, pricing, review rounds, and delivery schedules are confirmed individually in your proposal after our initial discussion.",
  },
] as const;
