import { SERVICES, type ServiceOutcome } from "@/data/studio";
import { getWorkBySlug } from "@/data/work";

export type CatalogueServiceId =
  | "digital-invitations"
  | "event-websites"
  | "digital-stories-keepsakes";

export interface CatalogueService extends ServiceOutcome {
  id: CatalogueServiceId;
  image: string;
  description: string;
  includes: readonly string[];
  useCases: string;
  exampleSlug: string;
  exampleHref: string;
  exampleTitle: string;
}

interface CatalogueDetails {
  id: CatalogueServiceId;
  image: string;
  description: string;
  includes: readonly string[];
  useCases: string;
  exampleSlug: string;
}

const CATALOGUE_DETAILS = [
  {
    id: "digital-invitations",
    image: "/media/catalogue/invitations.svg",
    description:
      "A personal first impression, with the words, colours and details that make your occasion yours.",
    includes: [
      "An original invitation layout shaped around your occasion",
      "Clear host names, date, venue and essential guest notes",
      "A considered layout for opening and reading on a phone",
    ],
    useCases: "Weddings, birthdays, anniversaries and personal or corporate gatherings.",
    exampleSlug: "the-beginning",
  },
  {
    id: "event-websites",
    image: "/media/catalogue/event-websites.svg",
    description:
      "One thoughtful place for the story, the schedule and everything your guests need before they arrive.",
    includes: [
      "An event identity and a welcoming opening page",
      "A readable programme, venue links and practical guest information",
      "A responsive guide for a single gathering or several functions",
    ],
    useCases: "Wedding weekends, company milestones, reunions and events with more to share.",
    exampleSlug: "a-shared-milestone",
  },
  {
    id: "digital-stories-keepsakes",
    image: "/media/catalogue/keepsakes.svg",
    description:
      "A place for the chapters, photographs and people you want to remember, beautifully brought together.",
    includes: [
      "An editorial story built from your selected memories",
      "Readable chapters, timeline details and approved photographs",
      "A personal digital keepsake with a clear beginning and a considered flow",
    ],
    useCases: "Anniversaries, retirement and farewell gatherings, tributes and shared milestones.",
    exampleSlug: "a-life-well-celebrated",
  },
] as const satisfies readonly CatalogueDetails[];

export const SERVICE_CATALOGUE: readonly CatalogueService[] = CATALOGUE_DETAILS.map(
  (details) => {
    const service = SERVICES.find((item) => item.id === details.id);
    const example = getWorkBySlug(details.exampleSlug);

    if (!service || !example) {
      throw new Error(`Missing catalogue source for ${details.id}.`);
    }

    return {
      ...service,
      ...details,
      exampleHref: `/work/${example.slug}`,
      exampleTitle: example.title,
    };
  },
);
