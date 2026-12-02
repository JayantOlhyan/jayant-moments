import { Suspense } from "react";
import type { Metadata } from "next";
import { Container } from "@/components/layout/Container";
import { InquiryForm } from "@/components/inquire/InquiryForm";
import {
  getAvailableContactPreferences,
  getInquiryDeliveryConfig,
  getSiteConfig,
} from "@/data/site-config";
import { parseOccasionParam } from "@/lib/inquiry/schema";

export const metadata: Metadata = {
  title: "Tell Us About Your Occasion",
  description:
    "Share your celebration details, approximate date, and preferred reply channel to start a bespoke digital invitation or event website inquiry.",
};

async function InquiryFormWithSearchParams({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const resolved = await searchParams;
  const initialOccasion = parseOccasionParam(resolved.occasion);
  const siteConfig = getSiteConfig();
  const deliveryConfig = getInquiryDeliveryConfig();
  const availableChannels = getAvailableContactPreferences(
    siteConfig.contactChannels,
  );

  return (
    <InquiryForm
      initialOccasion={initialOccasion}
      availableChannels={availableChannels}
      deliveryMode={deliveryConfig.mode}
      previewReason={deliveryConfig.reasonIfPreview}
    />
  );
}

export default function InquirePage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const siteConfig = getSiteConfig();
  const deliveryConfig = getInquiryDeliveryConfig();
  const availableChannels = getAvailableContactPreferences(
    siteConfig.contactChannels,
  );
  const { contactChannels } = siteConfig;
  const hasDirectContact = Boolean(
    contactChannels.email ||
      contactChannels.phone ||
      contactChannels.whatsappHref,
  );

  return (
    <section className="py-12 md:py-16 lg:py-20">
      <Container>
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="text-sm font-bold text-primary">Start a project</p>
            <h1 className="mt-2 font-display text-[clamp(2.25rem,4.5vw,3.75rem)] leading-[1.1] tracking-[-0.02em] text-primary">
              Tell us about your occasion.
            </h1>
            <p className="mt-4 max-w-[48ch] text-base leading-relaxed text-foreground md:text-lg">
              Share a short overview of what you are planning. We will review
              fit, talk through language or cultural framing, and confirm scope
              and timing in writing.
            </p>

            <div className="mt-8 space-y-5 rounded-[var(--radius-card)] border border-border bg-paper-raised p-6">
              <div>
                <h2 className="font-display text-xl text-primary">
                  Scope reminder
                </h2>
                <p className="mt-2 text-base text-foreground">
                  Jayant Moments handles digital invitations, event websites,
                  and digital keepsakes. Venue booking, catering, photography,
                  and on-site event management sit outside our scope.
                </p>
              </div>

              {hasDirectContact ? (
                <div className="border-t border-border pt-4">
                  <h2 className="font-display text-xl text-primary">
                    Direct contact
                  </h2>
                  <ul className="mt-2 space-y-1.5 text-base">
                    {contactChannels.email ? (
                      <li>
                        <a
                          href={`mailto:${contactChannels.email}`}
                          className="prose-link text-primary"
                        >
                          {contactChannels.email}
                        </a>
                      </li>
                    ) : null}
                    {contactChannels.phone ? (
                      <li>
                        <a
                          href={`tel:${contactChannels.phone}`}
                          className="prose-link text-primary"
                        >
                          {contactChannels.phone}
                        </a>
                      </li>
                    ) : null}
                    {contactChannels.whatsappHref ? (
                      <li>
                        <a
                          href={contactChannels.whatsappHref}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="prose-link text-primary"
                        >
                          Open WhatsApp chat
                        </a>
                      </li>
                    ) : null}
                  </ul>
                </div>
              ) : (
                <div className="border-t border-border pt-4">
                  <h2 className="font-display text-xl text-primary">
                    Channel status
                  </h2>
                  <p className="mt-1.5 text-sm text-muted-foreground">
                    Direct email, phone, and WhatsApp links are omitted in
                    preview until owner-approved business channels are supplied.
                  </p>
                </div>
              )}
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-[28px] border border-border bg-background p-6 shadow-[var(--shadow-soft)] sm:p-8">
              <Suspense
                fallback={
                  <InquiryForm
                    availableChannels={availableChannels}
                    deliveryMode={deliveryConfig.mode}
                    previewReason={deliveryConfig.reasonIfPreview}
                  />
                }
              >
                <InquiryFormWithSearchParams searchParams={searchParams} />
              </Suspense>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
