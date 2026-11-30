import type { SiteConfig } from "@/data/site-config";

export function buildStructuredData(config: SiteConfig): Record<string, unknown>[] {
  const organization: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: config.brand,
    description:
      "Digital celebration studio creating bespoke digital invitations, personalised event websites, and digital keepsakes.",
    parentOrganization: {
      "@type": "Organization",
      name: "Jayant Systems",
    },
  };

  if (config.canonicalOrigin) {
    organization.url = config.canonicalOrigin;
  }

  if (config.contactChannels.email) {
    organization.email = config.contactChannels.email;
  }

  if (config.contactChannels.phone) {
    organization.telephone = config.contactChannels.phone;
  }

  const website: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: config.brand,
    description: `${config.category}. ${config.tagline}`,
  };

  if (config.canonicalOrigin) {
    website.url = config.canonicalOrigin;
  }

  return [organization, website];
}
