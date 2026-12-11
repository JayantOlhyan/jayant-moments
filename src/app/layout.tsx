import type { Metadata, Viewport } from "next";
import "./globals.css";
import {
  cormorantGaramond,
  manrope,
  notoSerifDevanagari,
} from "@/app/fonts";
import { getSiteConfig } from "@/data/site-config";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { StartupIntro } from "@/components/layout/StartupIntro";
import { MotionProvider } from "@/components/motion/MotionPrimitives";
import { AttributionTracker } from "@/components/shared/AttributionTracker";

export const viewport: Viewport = {
  themeColor: "#402333",
};

export function generateMetadata(): Metadata {
  const config = getSiteConfig();

  return {
    metadataBase: new URL(
      config.canonicalOrigin ??
        `http://localhost:${process.env.PORT ?? "3000"}`,
    ),
    title: {
      default: "Jayant Moments | Digital Celebration Studio",
      template: "%s | Jayant Moments",
    },
    description:
      "Bespoke digital invitations, personalised event websites, and digital storytelling for weddings, birthdays, anniversaries, retirements, and corporate gatherings.",
    icons: {
      icon: [
        { url: "/icons/favicon.ico", sizes: "any" },
        { url: "/icons/favicon.svg", type: "image/svg+xml" },
      ],
      apple: "/icons/icon-180.png",
    },
    manifest: "/icons/site.webmanifest",
    openGraph: {
      type: "website",
      siteName: config.brand,
      title: "Jayant Moments | Digital Celebration Studio",
      description:
        "Personalised digital invitations, event websites, and digital stories for life's occasions — and the people who make them matter.",
      images: [
        {
          url: "/brand/social/jm-open-graph-1200x630.png",
          width: 1200,
          height: 630,
          alt: "Jayant Moments — Digital celebration studio, powered by Jayant Systems",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: "Jayant Moments | Digital Celebration Studio",
      description:
        "Bespoke digital invitations, personalised event websites, and digital keepsakes.",
      images: ["/brand/social/jm-open-graph-1200x630.png"],
    },
  };
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const config = getSiteConfig();

  return (
    <html
      lang="en"
      className={`${cormorantGaramond.variable} ${manrope.variable} ${notoSerifDevanagari.variable} antialiased`}
    >
      <body className="flex min-h-screen flex-col bg-background text-foreground">
        <MotionProvider>
          <AttributionTracker />
          <StartupIntro />
          <Header />
          <main id="main-content" className="flex-1">
            {children}
          </main>
          <Footer config={config} />
        </MotionProvider>
      </body>
    </html>
  );
}
