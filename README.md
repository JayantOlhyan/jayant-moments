# Jayant Moments — Studio Website (Phase 1 + Phase 2)

**Digital celebration studio** — *Powered by Jayant Systems*  
Proposed tagline: *Every occasion. Every memory.*

Local Next.js App Router preview website built from `Jayant-Moments-Brand-Kit-v1` and refined in Phase 2 using `Jayant-Moments-Next-Prompt-and-Visuals-v1` ([DESIGN.md](./DESIGN.md)).

---

## Project Status

- [x] **Phase 1 (Foundation & Inquiry):** Next.js `16.4.6` + React `19.3.0` + strict TypeScript + Tailwind CSS v4 + shadcn/ui (Base UI), local WOFF2 brand fonts (`Lora`, `Instrument Sans`), outlined SVG brand marks/favicons/OG asset, 6 occasion pages, 3 studio concepts, studio page, provisional legal pages, `POST /api/inquire` with shared Zod schema, rate limiter, and fail-closed Preview Mode.
- [x] **Phase 2 (Photography, Concept Art & Visual Refinement):**
  - Typed local Pexels contextual stock inventory (`src/data/media.ts`, `public/media/occasions/*.webp`, `public/media/CREDIT-MANIFEST.json`) and `<EditorialPhoto>` wrapper with focal `object-position`, responsive `sizes`, hero-only LCP priority, lazy loading below fold, and graceful missing-image fallback.
  - Upgraded `HeroFoldComposition` to pair `01-wedding.webp` beside live HTML invitation typography (`"Together begins here."`) and unfolded guest details.
  - Upgraded `OccasionCard` and `/occasions/[slug]` with consistent `4:3` contextual photography (`weddings`, `birthdays`, `anniversaries`, `corporate`, `other-celebrations`) and original plum/paper typographic chapter art for `retirement-farewell` (no stock portrait attributed to a fictional career).
  - Created `ConceptThumbnail` and three distinct responsive `ConceptPreview` designs (`the-beginning`, `a-life-well-celebrated`, `a-shared-milestone`) while keeping provisional concepts `noindex`, out of `sitemap.xml`, and with local `"Demo — no response is sent"` controls.
  - Reconciled `WorkItem.permissions` into `previewAvailable`, `ownerSignedOff`, and `clientPermissionGranted`.
  - Replaced internal/defensive phrasing with customer-facing copy while preserving factual scope and honest disclosures.
- [x] **Phase 3 (REA-Informed UI/UX Elevation):**
  - Passive REA inspection (`list_browser_targets`, `inspect_web_page`, `capture_web_screenshot`) of reference sites (`lusion.co`, `dogstudio.co`, `zzstudio.design/projects/aesthetic-origins`, `paperlesspost.com`, `withjoy.com`; `greenvelope.com` noted as Cloudflare-gated).
  - Layered `HeroFoldComposition` with `01 Invitation` / `02 Guest guide` live view switcher (`role="tablist"`), numbered `01`–`06` occasion rail, asymmetric 12-column occasion mosaic (7-col horizontal `Weddings` spread + 5-col `Corporate Events` + 4-col milestone row), dossier-framed `WorkCard` headers (`01`–`03`), interactive `GuestJourneyShowcase` inside the dark plum Services chapter, connected `ProcessSteps` timeline, active `aria-current="page"` navigation (`HeaderNav`), and a Collected Moments type & surface specimen on `/studio`.
  - Added `StartupIntro` (`src/components/layout/StartupIntro.tsx`): once-per-session JM monogram startup animation where a horizontal line enters from the right and converts into the `J` mark while a vertical line enters from the bottom and converts into the `M` mark, followed by the `Lora` wordmark reveal, with `prefers-reduced-motion` bypass and click/Escape skip.
- [x] **Phase 4 (Experiential Home Presentation):**
  - Passive REA inspection of `https://www.dilseinvite.in/index` (`list_browser_targets`, `inspect_web_page`, `analyze_web_bundle`, `capture_web_screenshot`).
  - Adapted the experiential presentation flow to [src/app/page.tsx](./src/app/page.tsx) while preserving the canonical Jayant Moments identity (`DESIGN.md`): split hero pairing the editorial offer and primary/secondary CTAs with the interactive `HeroFoldComposition` (`01 Invitation` / `02 Guest guide`), followed by the 3-entry `ServiceCatalogue`, a dark plum Guest Experience chapter (`GuestJourneyShowcase` + 6-item guest capability grid), studio principles, live concept cards, occasion directory, 4-step process, FAQs, and closing CTA.
- [x] **Phase 5 (Complete REA-Referenced Experiential Architecture & Sleek JM Branding):**
  - Deep REA analysis of `https://www.dilseinvite.in/index` (`inspect_web_page`, `analyze_web_bundle`, `capture_web_screenshot`, and complete CSS/JS/DOM structure extraction).
  - Installed shadcn `dialog` (`@base-ui/react/dialog`) in [src/components/ui/dialog.tsx](./src/components/ui/dialog.tsx) and created typed showcase data in [src/data/home-showcase.ts](./src/data/home-showcase.ts).
  - Elevated the sleek **JM** monogram across the entire site: added `<BrandLockup>` (`src/components/shared/BrandLogo.tsx`) in `Header` and `MobileMenu`, restored `<StartupIntro />` in `src/app/layout.tsx`, upgraded `Footer` with the JM monogram, occasion quick-links, and monumental `Jayant Moments` masthead, and integrated the monogram into the Hero floating arch card, Work Rail `"Yours"` card, Emotional Moment, Final CTA, Experience Builder, Live Demo, and Floating Launcher.
  - Built all 16 homepage sections and 3 interactive modals (`HeroShowcase`, `MarqueeStrip`, `StatementSection`, `ExperiencesShowcase` with auto-scrolling phone + vertical preview + 5-card fanned suite, `LiveDemoSection` with interactive scrollable phone + 5-card `Fresh from the studio` strip, `WorkRailSection`, `StyleSelectorSection`, `FeaturesBentoSection` 3×3 grid, `ComparisonSliderSection` draggable Before/After slider, `ProcessTimelineSection` 5-step scroll progress bar, `OccasionsShowcaseSection`, `EmotionalMomentSection`, `StudioPromiseSection`, `PackagesSection`, `HomeFaqSection`, `FinalCtaSection`, `ExperienceBuilderModal`, `LiveDemoModal`, `SuiteLightboxModal`, and `FloatingCtaBar`), strictly using canonical `DESIGN.md` tokens and honest studio-study framing.
  - Resolved all Next.js 16 & React 19 dev/build warnings across every route: unique modal keys in `HomeExperienceProvider`, Next.js 16 `loading`/`fetchPriority` image optimization on `EditorialPhoto`, `ServiceCatalogue`, `OccasionCard`, and `WorkGallery`/`ConceptThumbnail`, and `metadataBase` local origin fallback in `src/app/layout.tsx`.
- [x] **Phase 6 (Editorial Motion Craft & Softened Tactile Geometry):**
  - Integrated `motion/react` with `<MotionProvider>` (`<MotionConfig reducedMotion="user">`), `ScrollProgressSpine`, `EditorialReveal`, `ParallaxPlane`, and `MagneticButton` in [src/components/motion/MotionPrimitives.tsx](./src/components/motion/MotionPrimitives.tsx), plus spring-animated `layoutId` pill indicators in `HeaderNav`, `LiveDemoSection`, `StyleSelectorSection`, and `WorkGallery`.
  - Softened border radii across all surfaces (`--radius-control: 14px`, `--radius-card: 24px`, `--radius-panel: 28px`, pill CTAs/badges) with warm paper shadows (`--shadow-soft`, `--shadow-paper`), subtle `.jm-grain` texture on plum bands, tightened `JM | Jayant Moments` lockup in `BrandLogo`, clean Hero study-bar & `.jm-arch` framing, and zero `transition-all` declarations.
  - Extended tactile refinement consistently across all inner pages and modals (`/occasions`, `/occasions/[slug]`, `/services`, `/work`, `/work/[slug]`, `/studio`, `/inquire`, `ExperienceBuilderModal`, `LiveDemoModal`, `SuiteLightboxModal`, and `FloatingCtaBar`) while preserving canonical Paper/Plum/Rose/Brass/Sage tokens and `DESIGN.md` scope discipline.
- [x] **Phase 7 — Commercial Platform Expansion (Phases 0, 1 & 2):**
  - **Phase 0 Documentation (`docs/` + `CHANGELOG.md`):** `EXISTING_SYSTEM_AUDIT.md`, `COMPETITOR_ANALYSIS.md`, `PRODUCT_REQUIREMENTS.md`, `IMPLEMENTATION_ROADMAP.md`, `DESIGN_SYSTEM.md`, `DATABASE_ARCHITECTURE.md`, `MARKETING_ARCHITECTURE.md`, `SECURITY_REQUIREMENTS.md`, `TESTING_PLAN.md`, `FEATURE_MATRIX.md`, and `BLOCKERS.md`.
  - **Centralised Commercial Data & Engines:** 12 product families (`src/data/product-families.ts`), structured service catalogue (`src/data/service-catalog.ts`), 6 event categories & subcategories (`src/data/event-categories.ts`), central INR pricing & duplicate add-on prevention calculator (`src/data/pricing.ts`, `src/lib/pricing/calculator.ts`), CRM 100-point lead scorer & safe CSV exporter (`src/lib/crm/lead-scoring.ts`), and UTM/referral attribution (`src/lib/attribution.ts`).
  - **Commercial Routes & Interactive Experiences:** `/solutions`, `/solutions/[family]`, `/services/[slug]` + `FullServiceExplorer`, `/events`, `/events/[category]`, `/pricing`, `/packages`, `/build-your-package` (5-stage Package Builder with save/resume, printable A4 summary, WhatsApp link, and `POST /api/quotations`), `/portfolio` (verified Sarvodaya Vidyalaya case study + pending anniversary disclosure), `/demos` & `/demos/[slug]` (10 demos including Wedding + browser-only QR Upload & Moderation Sandbox, Bilingual School Annual Day, Corporate Conference), `/partners`, `/partners/[vertical]`, `POST /api/partners/apply`, `/about`, and `/contact`.
  - **Homepage Commercial Alignment:** Added `LifecycleSection` (Before → During → After), `VerifiedPortfolioSection`, `ProductEcosystemSection`, `PartnerProgrammeSection`, and updated `HeroShowcase`, `PackagesSection` (4 INR packages), and `FinalCtaSection`.
- [x] **Premium Visual Refinement Pass (Typography, Spacing, Contrast, Imagery & Mobile Polish):**
  - Adopted `Cormorant Garamond` (`400`/`500`/`600` normal & italic) + `Manrope` (`400`/`500`/`600`/`700`) + `Noto Serif Devanagari` (`src/app/fonts.ts`, `src/app/layout.tsx`) after side-by-side browser comparison, and introduced WCAG 1.4.4 zoom-safe `.jm-hero-title`, `.jm-section-title`, `.jm-kicker`, and `.jm-tabular` typographic tokens (`src/app/globals.css`).
  - Added `--jm-parchment`, `--jm-plum-surface`, and WCAG-compliant `--jm-brass-ink` (`#7a582b`) tokens, softened dark/light borders and plum surfaces, added an authentic bilingual masthead preview inside `VerifiedPortfolioSection`, refined header/button/motion timings (`Header`, `HeaderNav`, `MobileMenu`, `MotionPrimitives`), locked `WorkRailSection` arch baselines and `PackagesSection` 4-column title/price alignment, removed nested capability boxes in `LifecycleSection`, aligned the `Footer` wordmark flush-left, tuned `FloatingCtaBar` hero/footer visibility, unified GPU-only `.jm-btn-interactive` / `.jm-link-editorial` / `.jm-img-hover` interactions and shared `SPRING_SNAPPY` / `SPRING_SMOOTH` motion tokens, and resolved mobile `320px–390px` 5-card fan clipping, `FeaturesBentoSection` pill touch targets (`min-h-10`), heading wraps, micro-caption sizes, and slider focus visibility (`0` `axe-core` violations across `320–1440px`).
- [x] **Prestigious Live Proposal & Service Showcase Suite (14 Interactive Examples):**
  - Expanded `src/data/demos.ts` to 14 interactive experiences (4 Flagships + 10 Occasion/Capability Showcases, adding `cinematic-invitation-suite`, `community-cultural-gala`, `post-event-keepsake-archive`, and `white-label-partner-portal`) with full Before/During/After **Client Proposal Dossiers** (`JM-PROP-*`), studio milestones, host inputs, and add-on mappings covering 100% of all 12 product families, 25 services, 6 event categories, and 5 partner verticals.
  - Built `src/components/demos/DemoInteractiveModules.tsx`, `src/components/demos/DemoProposalDossier.tsx`, `src/components/demos/DemosDirectoryClient.tsx`, and upgraded `src/components/demos/DemoShowcaseClient.tsx` with dual-mode **Live Guest Experience** (Editorial & 390px Phone view) + **Complete Client Proposal** switcher, wax-seal envelope opening, live countdowns, aesthetic theme switchers, 9:16 vertical reel storyboard + 5-card function suite, ceremony-wise RSVP + WhatsApp preview, moderated digital guestbook, QR entry pass + check-in simulator, live poll & Q&A, certificate ID verifier, curated gallery lightbox, and white-label B2B margin estimator.
  - Cross-wired `/demos`, `/demos/[slug]`, `/services`, `/services/[slug]`, `/solutions/[family]`, `/events/[category]`, `/partners/[vertical]`, `/build-your-package`, `/inquire`, and homepage `LiveDemoSection` / `VerifiedPortfolioSection` (`97/97` routes built cleanly).
- [x] **Fixed-Scope Packages, Razorpay Checkout, Customer Dashboard & Reels Gallery:**
  - Three fixed-scope INR tiers (`Baseline` ₹1,000, `Plus` ₹2,000, `Complete` ₹5,000) in `src/data/fixed-packages.ts` and `FixedPackages`, wired into `/packages` and `/pricing`.
  - Hosted Razorpay Payment Links flow (`/checkout/[category]/[tier]`, `/checkout/receipt`, `POST /api/payments/razorpay/link`, `POST /api/payments/razorpay/webhook`) with HMAC signature verification, Redis REST paid-link ledger (`src/lib/payments/razorpay.ts`), optional commercial invoice support (`src/lib/payments/billing.ts`), `.env.example` template, and operations guide (`docs/FIXED_PACKAGE_CHECKOUT.md`).
  - Private customer workspace (`/dashboard`, `/dashboard/[order]`, `/dashboard/[order]/invoice`, `/dashboard/[order]/invitation` PNG export, and shareable `/guest/[slug]`) backed by signed order cookies (`src/lib/customer/workspace.ts`, `src/lib/customer/event.ts`, `WorkspaceEditor`, `EventCard`, `PrintButton`).
  - Short walkthrough reels gallery (`/reels`, `public/media/reels/*`) linked from `/demos`, `Footer`, and `sitemap-entries.ts`.
- [x] **Standalone Exemplar Engine, Universal Core Blueprint (`EXEMPLAR-STANDARD.md`), Exemplar #01 (Coastal Garden Wedding) & 50-Exemplar Master Checklist PDF:**
  - Finalized [docs/EXEMPLAR-STANDARD.md](./docs/EXEMPLAR-STANDARD.md) as the universal, event-agnostic **Core Baseline Blueprint** separating non-negotiable agent-owned engineering/UX/deployment basics (for all event types) from the owner's final creative direction — locking in all start-to-end lessons from Exemplar #01 (`coastal-garden-wedding`), the standing `tools/Music Library/` audio workflow (`select.mjs` + `generate.mjs`), default-on float-accumulator auto-scroll + `pan-y` mobile hygiene, uncluttered hero centerpiece, footer-only Jayant Moments branding, theme-independent palettes, per-function maps & `.ics` exports, faceless attire lookbooks, `768×1024` absolute-HTTPS `og:image` share cards, pure-static Netlify `--no-build` deploys with `built_with_badge_enabled: false`, and full live QA gates.
  - Added the clean `/examples/:slug` → `/examples/:slug/index.html` redirect in [next.config.ts](./next.config.ts) mirroring the 50th Anniversary standalone architecture (`index.html`, `styles.css`, `app.js`, `assets/`, editable `window.INVITATION_DATA`).
  - Built, finalized, and **deployed live to Netlify** — **Standalone Exemplar #01 (`https://ananya-dev-goa-wedding.netlify.app/`, Netlify badge disabled)** — Coastal Garden Soirée (Goa) at [public/examples/coastal-garden-wedding/](./public/examples/coastal-garden-wedding/) with a **100% theme-pure coastal ocean-teal, rose, palm-sage & champagne-gold palette**, ornate hand-painted **Lord Ganesha & lotus crest** (`ganesha-crest.jpg`), clean hero medallion (no button clutter), **Twilight Coastal Flora** countdown backdrop, botanical washes on paper sections, **customized `768×1024` absolute-HTTPS Open Graph share card** (`whatsapp-preview.jpg`), **12 original visual assets** (including 4 ceremony watercolor worlds & 4 faceless His/Her attire lookbooks), `Cinzel` + `Great Vibes` + `Plus Jakarta Sans` hierarchy, clean hero (no top-corner brand badge), interactive **Part the Golden Curtains** gate (`"Open the invitation"`) with automatic **Raag Yaman** score, user-yielding auto-scroll + `pan-y` touch-safe scratch card, function-wise venue directory & direct Google Maps pins, RFC 5545 folded `.ics` exports, 4-ceremony WhatsApp RSVP composer, native `<dialog closedby="any">` card modal, and live `?to=Guest+Name` VIP link personalizer.
  - Built, verified, and **deployed live to Netlify** — **Standalone Exemplar #02 (`https://kavya-arjun-jaipur-wedding.netlify.app/`, Netlify badge disabled)** — Royal Jaipur Palace Jharokha at [public/examples/jaipur-jharokha/](./public/examples/jaipur-jharokha/) following the finalized core blueprint: **100% Jaipur-native sandstone cream, Rajput crimson, palace-night indigo, peacock emerald, terracotta-saffron & Kundan gold palette**, **3D swing-open carved teak & sandstone palace doors** (split at exact center seam), uncluttered cusped Jharokha hero medallion, `Cormorant Garamond` + `Alex Brush` + `DM Sans` hierarchy, **3 bespoke Jaipur watercolor originals** + **4 time-of-day graded Jaipur ceremony plates** + **4 faceless couture attire lookbooks**, custom `768×1024` Open Graph invite card (`whatsapp-preview.jpg`), float-accumulator guided auto-scroll + `pan-y` scratch card, 4 Jaipur venues + map pins + `.ics` exports, validated WhatsApp RSVP composer, VIP `?to=` personalizer, and **Music Library** cue sheet prepared (`luxury-wedding` `92 BPM`, Phere hold respected, honest silent fallback pending `ELEVENLABS_API_KEY`/cleared audio — zero generic chime).
  - Created the printable 50-item **Master Production Checklist PDF** ([docs/Jayant-Moments-50-Exemplar-Master-Checklist.pdf](./docs/Jayant-Moments-50-Exemplar-Master-Checklist.pdf) + HTML source [docs/Jayant-Moments-50-Exemplar-Master-Checklist.html](./docs/Jayant-Moments-50-Exemplar-Master-Checklist.html)) spanning all 6 event categories (3/50 completed: both live Star Projects + Exemplar #01 v4; 47 queued with Template vs Bespoke tiers).
- [ ] **Production Launch:** Blocked on owner business, legal, domain, and inquiry destination approvals listed in [Launch Blockers](#launch-blockers).

---

## Architecture & Key Files

- **Pages (`src/app/`):**
  - `/` (`page.tsx`) — Hero invitation composition, early occasion quick strip, scope note, 6 occasion cards, 3 concept thumbnails, dark plum Services chapter with contextual gathering image, 4-step process, studio approach, 8 FAQs, final CTA, `Organization` + `WebSite` JSON-LD
  - `/occasions` and `/occasions/[slug]` — Static routes for `weddings`, `birthdays`, `anniversaries`, `retirement-farewell`, `corporate`, and `other-celebrations` (`dynamicParams = false`; unknown slugs return HTTP `404`)
  - `/work` and `/work/[slug]` — Filterable concept gallery (`WorkGallery`) and distinct concept detail previews (`the-beginning`, `a-life-well-celebrated`, `a-shared-milestone`, `noindex` while `status === "concept"`)
  - `/studio` — Purpose, services, studio boundaries, workflow, and Jayant Systems relationship
  - `/inquire` & `POST /api/inquire` — Guided inquiry form supporting `?occasion=` allowlist preselection, Zod validation, origin/size/honeypot/rate-limit protections, and Resend/webhook delivery adapters (defaults to Preview Mode `503`)
  - `/privacy`, `/terms` — Provisional notices (`noindex`), `sitemap.ts`, `robots.ts`, `not-found.tsx`, `error.tsx`
  - `/packages`, `/checkout/[category]/[tier]`, `/checkout/receipt` — Fixed-scope INR package comparison and hosted Razorpay Payment Links checkout & verification
  - `/dashboard`, `/dashboard/[order]`, `/dashboard/[order]/invoice`, `/dashboard/[order]/invitation`, `/guest/[slug]` — Private customer workspace, printable billing document, PNG invitation export, and shareable published event guest view
  - `/reels` — Short 9:16 walkthrough reels gallery
- **Data & Lib (`src/data/`, `src/lib/`):** `media.ts`, `occasions.ts`, `work.ts`, `studio.ts`, `site-config.ts`, `fixed-packages.ts`, `src/lib/payments/*`, `src/lib/customer/*`
- **Components (`src/components/`):**
  - Shared/Layout: `StartupIntro.tsx`, `Header.tsx`, `HeaderNav.tsx`, `MobileMenu.tsx`, `Footer.tsx`, `Container.tsx`, `BrandLogo.tsx`, `EditorialPhoto.tsx`, `ConceptLabel.tsx`, `OccasionCard.tsx`, `WorkCard.tsx`, `ProcessSteps.tsx`, `FaqList.tsx`
  - Home/Work/Inquire: `HeroFoldComposition.tsx`, `RevealSection.tsx`, `WorkGallery.tsx`, `ConceptThumbnail.tsx`, `ConceptPreview.tsx`, `InquiryForm.tsx`

---

## Asset Provenance

- **Brand assets & fonts:** Local `Lora` and `Instrument Sans` `.woff2` + SIL OFL texts (`src/app/fonts/`), outlined SVG marks (`public/brand/logos/`), fold pattern (`public/brand/patterns/`), 1200×630 OG image (`public/brand/social/`), and favicons (`public/icons/`).
- **Contextual stock photography:** Eight WebP files downloaded from Pexels (`public/media/occasions/01-wedding.webp` through `08-outdoor-gathering.webp`) with photographer credits, source URLs, Pexels license links, dimensions, and focal points recorded in `public/media/CREDIT-MANIFEST.json` and `src/data/media.ts`. None of the pictured individuals or venues endorse or commissioned Jayant Moments.

---

## Setup, Development & Verification

```bash
npm install
cp .env.example .env.local   # Leave blank for safe local Preview Mode
npm run dev                  # Local dev server on http://localhost:3000

npm run typecheck            # tsc --noEmit
npm run lint                 # eslint
npm test                     # vitest run
npm run build                # Production Next.js build
npm run start                # Serve production build locally
```

### Verification Summary (Fixed Packages, Checkout, Customer Dashboard & Reels)

- `npm run typecheck`: `0` errors
- `npm test`: `8` test files, `42/42` tests passing (including `fixed-payments.test.ts` and `customer-workspace.test.ts`)

### Verification Summary (Commercial Platform Phase 0, 1 & 2)

- `npm run typecheck`: `0` errors
- `npm run lint`: `0` errors, `0` warnings
- `npm test`: `6` test files, `35/35` tests passing (`pricing-calculator.test.ts`, `crm-and-attribution.test.ts`, `catalog-and-routes.test.ts`, `commercial-apis.test.ts`, `content-and-seo.test.ts`, `inquiry.test.ts`)
- `npm run build`: `93/93` static/SSG/dynamic pages generated cleanly
- **Playwright + `axe-core` WCAG 2.2 AA audit (`19` commercial & core routes × desktop `1440×900` + mobile `390×844` + `3` 404 checks):** `0px` horizontal overflow, `0` page errors, interactive Package Builder duplicate add-on guard and QR Upload & Moderation Sandbox verified, `0` `axe-core` violations across scanned routes.

### Verification Summary (Phase 6 Craft & Motion Release)

- `npm run typecheck`: `0` errors
- `npm run lint`: `0` errors, `0` warnings
- `npm test`: `2` test files, `19/19` tests passing (`content-and-seo.test.ts` + `inquiry.test.ts`)
- `npm run build`: `23/23` static/SSG/dynamic pages generated cleanly
- **Hallmark `sloplint` (`--url http://localhost:3002/ --genre editorial`):** `0 FAIL, 0 REFLEX, 0 WARN`
- **Playwright full-route audit (`17` routes × desktop `1440×900` + mobile `390×844` = `34/34` checks):** HTTP `200`, `0` console/page errors, `0px` horizontal overflow

### Verification Summary (Phase 3 Production Build)

- `npm run typecheck`: `0` errors
- `npm run lint`: `0` errors, `0` warnings
- `npm test`: `2` test files, `18/18` tests passing (`inquiry.test.ts` + `content-and-seo.test.ts` covering media provenance, permissions, and SEO)
- `npm run build`: `22` static/SSG/dynamic routes compiled cleanly
- **Browser & accessibility checks (headless Google Chrome on `http://127.0.0.1:3125`):**
  - `24` valid routes/assets returned HTTP `200`, unknown slugs returned real HTTP `404`, provisional concepts returned `noindex`, no-JS HTML rendered full content
  - Real element-bounds clipping checks (`320, 390, 768, 1024, 1280, 1440, 1920`px + `844×390` landscape + `200%` text scaling + `400%` reflow): `0` clipped elements and `0` horizontal overflow
  - Cold-cache Home transfer (`1440×900`, cache disabled): `497.2 KB` total (`189.6 KB` JS, `103.0 KB` fonts, `102.7 KB` images/SVGs across `51` requests, `0` external requests) — vs `378.1 KB` (Phase 1) and `492.2 KB` (Phase 2)
  - All Phase 3 interactive controls verified (`01 Invitation` / `02 Guest guide`, `GuestJourneyShowcase` tabs, active `HeaderNav` `aria-current="page"`, mobile menu Escape/focus return, FAQ keyboard toggle, Work filters, Concept demo RSVP, Inquiry Preview Mode, missing-image fallback)
  - `axe-core` WCAG 2.0/2.1/2.2 AA scan across all `14` primary routes: `0` violations
  - Full review packs and screenshots saved to `../documents/Phase-2-Review-Pack/` and `../documents/Phase-3-REA-UX-Pack/`

---

## Launch Blockers

1. **Inquiry delivery destination:** Configure `INQUIRY_PROVIDER` (`resend` or `webhook`) and verified server credentials/recipient to exit Preview Mode.
2. **Verified canonical domain:** Configure `NEXT_PUBLIC_SITE_URL` once domain ownership is confirmed (`metadataBase` and `sitemap.xml`).
3. **Business contact channels:** Supply owner-approved `NEXT_PUBLIC_CONTACT_EMAIL` and optional `NEXT_PUBLIC_CONTACT_PHONE` / `NEXT_PUBLIC_WHATSAPP_NUMBER`.
4. **Legal notices & entity identity:** Replace provisional `/privacy` and `/terms` wording with owner-reviewed legal identity, retention policy, and governing terms.
5. **Commercial terms & portfolio permissions:** Confirm pricing, revision/hosting terms, and written client permissions (`ownerSignedOff` + `clientPermissionGranted`) before publishing any client case study.


## Minimal catalogue refinement
The home page now introduces the three real service families immediately, using original local vector artwork. The new /services route is the full catalogue with scope, host inputs, real studio-example links and inquiry actions. Work/occasion browsing uses quiet image-led cards and accessible underline filters. The main layout no longer mounts a full-screen startup overlay; existing deep concept demonstrations remain available.

Catalogue data is in src/data/catalogue.ts and derives its business scope from src/data/studio.ts. Update those sources together, retaining the explicit boundary between fictional studio concepts and permissioned client work. Original service plates are in public/media/catalogue/; their static identity board is design/catalogue-board.html. No new dependencies or delivery services were introduced.

Use npm run dev -- --port 3055 for an isolated local preview when another project uses port 3000. The app is not publicly launched. Operational contact, domain, actual inquiry delivery, commercial terms and approved legal notices remain required before launch. Review artifacts are saved in the owner's documents folder.
