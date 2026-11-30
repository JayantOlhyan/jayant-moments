import Link from "next/link";
import { Container } from "@/components/layout/Container";
import { BrandLogo } from "@/components/shared/BrandLogo";
import type { SiteConfig } from "@/data/site-config";

export function Footer({ config }: { config: SiteConfig }) {
  const { contactChannels } = config;
  const hasContact = Boolean(contactChannels.email || contactChannels.phone || contactChannels.whatsappHref);
  return (
    <footer className="border-t border-border bg-background">
      <Container className="py-12 md:py-16">
        <div className="grid gap-10 md:grid-cols-12 md:gap-8">
          <div className="md:col-span-6">
            <Link href="/" aria-label="Jayant Moments — home" className="inline-flex min-h-11 items-center"><BrandLogo variant="wordmark" tone="plum" className="w-[220px]" /></Link>
            <p className="mt-4 max-w-[43ch] text-base leading-relaxed text-muted-foreground">A digital celebration studio. Invitations, event websites and stories for the moments that matter to you.</p>
            <p className="mt-4 text-sm text-muted-foreground">{config.endorsement}</p>
          </div>
          <div className="md:col-span-3">
            <h2 className="text-base font-bold text-primary">Explore</h2>
            <ul className="mt-3 space-y-1 text-base">
              {[{href:'/services',label:'Service catalogue'},{href:'/work',label:'Studio examples'},{href:'/occasions',label:'Occasions'},{href:'/studio',label:'About the studio'}].map(link => <li key={link.href}><Link href={link.href} className="inline-flex min-h-11 items-center text-primary underline-offset-4 hover:underline">{link.label}</Link></li>)}
            </ul>
          </div>
          <div className="md:col-span-3">
            <h2 className="text-base font-bold text-primary">Let&apos;s begin</h2>
            <Link href="/inquire" className="mt-3 inline-flex min-h-11 items-center text-base text-primary underline underline-offset-4">Discuss a project</Link>
            {hasContact ? <ul className="mt-2 space-y-1 text-sm">
              {contactChannels.email ? <li><a href={"mailto:" + contactChannels.email} className="inline-flex min-h-11 items-center break-all text-primary underline underline-offset-4">{contactChannels.email}</a></li> : null}
              {contactChannels.phone ? <li><a href={"tel:" + contactChannels.phone} className="inline-flex min-h-11 items-center text-primary underline underline-offset-4">{contactChannels.phone}</a></li> : null}
              {contactChannels.whatsappHref ? <li><a href={contactChannels.whatsappHref} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center text-primary underline underline-offset-4">Message on WhatsApp</a></li> : null}
            </ul> : <p className="mt-3 max-w-[28ch] text-sm leading-relaxed text-muted-foreground">This is a studio preview. Direct contact details will be added before launch.</p>}
          </div>
        </div>
        <div className="mt-12 flex flex-col gap-4 border-t border-border pt-6 text-sm text-muted-foreground md:flex-row md:items-center md:justify-between">
          <p>{config.brand}. {config.tagline}</p>
          <nav aria-label="Legal"><ul className="flex flex-wrap gap-x-6 gap-y-2"><li><Link href="/privacy" className="inline-flex min-h-11 items-center underline underline-offset-4">Privacy notice (provisional)</Link></li><li><Link href="/terms" className="inline-flex min-h-11 items-center underline underline-offset-4">Terms (provisional)</Link></li></ul></nav>
        </div>
        <p className="mt-3 text-xs leading-relaxed text-muted-foreground">Digital design and development. Physical event planning and on-site management are outside our scope.</p>
      </Container>
    </footer>
  );
}
