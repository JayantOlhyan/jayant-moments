# Jayant Moments — canonical design specification
Version 1.1 · 30 November 2026 · Proposed identity, local Phase 1 & Phase 2 website preview built (unlaunched).

This is the canonical design record for this project. Read it before design or implementation work. The upstream brand kit companion materials live in `../documents/Jayant-Moments-Brand-Kit-v1/design/brand-board.html`, `../documents/Jayant-Moments-Brand-Kit-v1/research/COMPETITOR-RESEARCH.md`, and the Phase 2 visual studies in `../documents/Jayant-Moments-Next-Prompt-and-Visuals-v1/examples/VISUAL-EXAMPLES.html`. A local Next.js preview application now exists in this repository; public launch remains pending owner approvals.

## Purpose, audience and decision
Jayant Moments is a digital celebration studio, powered by Jayant Systems. It creates personalised digital invitations, event websites and digital storytelling for weddings, birthdays, anniversaries, retirement, corporate occasions and other celebrations. It does not imply venue sourcing, catering, decor or on-site event management.

Primary audience: hosts, couples, families, planners commissioning digital work, and corporate HR/marketing teams. Working market assumption: India-first, English-language launch, with culturally varied audiences; geography and future language support require owner confirmation. Primary action for the future website: “Tell us about your occasion”. Secondary action: “Explore the possibilities”.

Biggest design risk: an ornate wedding identity obscuring the wider studio and making the service look like photography or physical event planning. Direction: editorial warmth with precise digital craft. Signature: original open JM monogram plus a folded-page motif. Palette and mark work in both celebratory and professional contexts.

Proposed tagline: “Every occasion. Every memory.” retained from the latest prior direction. Use the category descriptor at first encounter; the tagline does not explain the service. Parent endorsement: exact wording “Powered by Jayant Systems”. Treat it as a brand relationship supplied by the owner, not a legal structure, certification or independently verified performance claim.

## Logo construction and hierarchy
Primary: `logos/svg/jm-primary-plum.svg`. Horizontal for navigation/signatures; stacked for tall layouts; wordmark where the category is already clear; endorsed variant for first-touch materials. Monogram for small identity contexts. Four colour variants for each: plum, black, white and brass. All SVG lettering is outlined; appearance does not depend on installed fonts. PNGs are transparent 2× exports, except explicitly background-filled profile, social and favicon assets.

The mark consists of custom vector geometry, not stock icon art. J hook and M folds remain separate for legibility. No implied trademark registration. Wordmark is typeset in Lora Regular and exported to paths; do not rebuild it with arbitrary letter spacing. Use the master files.

Clear space: at least one quarter of the monogram artwork's total height on every side of its visible artwork; for a full lockup use 50% of the rendered wordmark capital height. These are external safe zones in addition to the file canvas padding. Minimum recommended digital widths: primary 280px; horizontal 300px; stacked 220px; wordmark 180px; endorsed 360px. The descriptor must remain readable; at narrower sizes switch to wordmark/monogram and put the descriptor in live text. Monogram minimum 24px; use simplified favicon artwork at 16–32px. Parent endorsement should be live text in a small website footer.

Use plum/black on light surfaces, white on dark, brass for large decorative identity on paper or plum only. Do not use a brass logo as small UI text. Do not stretch, rotate, add gradients, outline the wordmark, add glow, place on busy images, crop the symbol, or substitute the monogram for a required accessible brand name. Do not recolour the core identity to match every event. Print sizes and foil results need a printer proof; no CMYK or Pantone claims are supplied.

## Colour system
All values are sRGB. Ratios are calculated using the WCAG relative-luminance formula and are recorded in `handoff/contrast-report.json` after generation.

| Token | HEX | Role |
| --- | --- | --- |
| Paper | #F7F1E8 | Primary background, light type on plum |
| Plum | #402333 | Brand ink, primary buttons, dark chapters |
| Ink | #29262A | Body text |
| Rose | #DFC2B8 | Secondary surfaces, large decorative folds |
| Brass | #96713F | Restrained decorative detail; never the default body text |
| Sage | #D5DDCE | Corporate and calm supporting surfaces |
| Muted | #6D6165 | Secondary text on paper |
| Line | #CDBDB5 | Decorative separators, not sole control boundary |
| Success | #315C48 | Text/icon feedback with explicit success wording |
| Error | #A12C40 | Errors with icon/message and field association |

Measured contrast: ink/paper 13.31:1; plum/paper and paper/plum 12.42:1; muted/paper 5.27:1; plum/rose 8.33:1; plum/sage 10.00:1; success/paper 6.79:1; error/paper 6.34:1. Brass/paper is 3.95:1 and is not approved for normal body text.

Approved body-text pairs: ink/paper, plum/paper, paper/plum, muted/paper, plum/rose, plum/sage, success/paper and error/paper. No light brass text on paper. Use plum borders for important input boundaries and focus. Colour is never the only state cue. Primary buttons use paper on plum; hovered/pressed buttons retain the same readable pair and add border/position feedback. Disabled controls retain readable text and explicit state; do not make them nearly invisible.

## Typography
Bundled local fonts, with SIL OFL licenses in `fonts/`. Lora Regular 400 for display, Lora Italic 400 for occasional emotional emphasis, Lora Bold 700 only for editorial emphasis. Instrument Sans Regular 400 for body and labels; Bold 700 for buttons and strong labels. No decorative script font: it adds little and weakens mixed-occasion use. Typeface files are actual supplied assets and are checked during export.

| Role | Family / fallback | Size | Line height | Tracking |
| --- | --- | --- | --- | --- |
| Hero | Lora / Georgia, serif; 400 | clamp(42px, 6vw, 88px) | 1.08 | -0.025em |
| H2 | Lora / Georgia; 400 | clamp(32px, 4vw, 56px) | 1.12 | -0.02em |
| H3 | Lora / Georgia; 400 | 26–32px | 1.2 | -0.01em |
| Body | Instrument Sans / Arial, sans-serif; 400 | 18px desktop, 16px mobile | 1.6 | 0 |
| UI | Instrument Sans; 700 | 16px | 1.3 | 0 |
| Label | Instrument Sans; 400 | 12–14px | 1.4 | 0.1em for brief capitals only |
| Caption | Instrument Sans; 400 | 14px | 1.5 | 0 |

Body measure 55–70 characters. Avoid paragraphs in capitals, tiny premium-looking labels and forced line breaks on narrow screens. Self-host fonts, use font-display: swap, preload only the primary above-fold font if measured necessary. Do not preload every weight. Phase 1 uses Latin English; validate glyph coverage and use appropriate licensed scripts before adding Indian-language copy. Never simulate unsupported glyphs or use an English display font for an untested script.

## Layout and material
Max container 1280px. Desktop 12 columns, 24px gaps, 64px outer gutters; tablet 8 columns, 24px gutters; mobile 4 columns, 20px gutters. Gutters fluidly reduce before 768px. No layout may cause overflow at 320px. Spacing scale: 4, 8, 12, 16, 24, 32, 48, 64, 96, 128px. Section padding 96–128px desktop, 56–72px mobile. Align editorial copy to a shared left edge; reserve centred text for short brand statements.

Radius 4px controls, 8px ordinary cards, pills only for category chips. Border 1px; important inputs use plum. Paper objects can have one restrained shadow, 0 12px 40px rgb(64 35 51 / 10%). No pervasive glass, gradients or floating rounded dashboards. Keep generous space around the wordmark. Paper texture, if later used, must be a subtle local graphic and cannot interfere with text.

## Imagery, provenance and applications
Brand identity assets are original geometric marks and bundled SIL OFL typography. In Phase 2, eight contextual stock photographs from Pexels (copied locally as WebP into `public/media/occasions/` with full provenance in `public/media/CREDIT-MANIFEST.json` and `src/data/media.ts`) were integrated across the hero sample invitation, occasion discovery (`weddings`, `birthdays`, `anniversaries`, `corporate`, `other-celebrations`), supporting gathering context (`08-outdoor-gathering.webp`), and the wedding/corporate concept previews. Stock subjects did not commission Jayant Moments and receive no invented client identities or endorsements.

Because source photo 05 (`05-life-milestone.webp`) does not document a retirement, the `retirement-farewell` occasion and `a-life-well-celebrated` concept use original plum-and-paper typographic chapter artwork rather than attaching a fictional career to a stock portrait.

Future client photography: licensed or owner-provided with explicit permission (`permissions.ownerSignedOff` and `permissions.clientPermissionGranted`), candid human connection, varied ages and communities, and focal-point crops (`object-position` verified across viewports). Never place essential marketing text over faces or imply venue/client endorsement. Icons use simple 1.5–2px strokes with clear labels.

Social assets: 1080px square profiles with the symbol inside a conservative central circle, 1600×400 general cover, 1080×1080 launch post, 1080×1920 story with essential content in the central safe region, 1200×630 social link preview. Sizes are supplied export canvases, not a guarantee against every platform's crop; verify in the selected platform. Service card 1080×1350 contains no unverified prices or contact channels.

## Components and behaviour for future implementation
Header: clear brand, Work, Occasions, Studio and inquiry. Mobile menu uses a labelled button, expanded state, Escape and focus return. Primary CTA solid plum; secondary CTA underlined or bordered. A 44×44px minimum target is the project standard. Focus: 2px plum outline with 3px paper offset; invert appropriately on plum.

Cards: entire destination can be one semantic link, avoid nested links. Hover image scale ≤1.025 with an equivalent focus border; touch requires no hover. Filters use real buttons and selected state. FAQs use native details/summary or equivalent keyboard semantics. Form fields have visible labels, examples only as supporting text, required indicators in words, inline errors and an error summary. Success must reflect a real receipt. Loading states use text and aria-busy; prevent duplicate requests; failure retains data and offers retry. Empty results provide a reset action. No invented review carousel.

## Motion identity
Logo reveal specification only: 0–240ms J settles from 6px lower, 80–360ms M unfolds from 0.96 scale, 240–600ms wordmark opacity 0→1; total ≤700ms. Keep resting logo visible in the initial accessible page structure. No sound or blocking intro. Reduced motion: show final mark immediately.

Signature website moment: an original paper panel moves 16px and rotates ≤4 degrees to reveal a digital invitation, then exposes a guest-information panel. Total first reveal ≤900ms, never gates navigation or reading. Viewport reveals use opacity and translateY ≤16px over 450–600ms, once. Control transitions 160–280ms. No scroll hijacking, custom cursor dependency or ambient animation behind long copy. On mobile use a short reveal or static composition. prefers-reduced-motion uses the final state with no parallax or transforms.

## Implementation mapping
`handoff/brand-tokens.css` and `handoff/tokens.json` are starter tokens, not an application theme. Reuse/map them to the future repository's actual theme. Assets are exported, not tied to a framework. The future build prompt is `website-brief/PHASE-1-BUILD-PROMPT.md`. Do not build a second brand system alongside this file.

## Validation and open decisions
The upstream brand kit validation record is in `../documents/Jayant-Moments-Brand-Kit-v1/handoff/VALIDATION.md`; local website verification results and before/after screenshots are stored in `../documents/Phase-2-Review-Pack/`. The local Next.js preview passes TypeScript, ESLint, Vitest unit/API tests, production build, element-bounds responsive checks, cold-cache lab budget checks, and `axe-core` WCAG 2.2 AA scans, with `/inquire` intentionally running in fail-closed Preview Mode. Owner must confirm legal business details, working inquiry endpoints, canonical domain, service availability, prices, revisions, hosting terms, privacy/terms text, and client permissions before public launch. Name/domain/handle availability remains unverified and nothing has been deployed.

## Change history
30 November 2026 (v1.0): created a new cross-occasion identity, using prior warm editorial direction as inspiration and retaining the latest proposed tagline. All identity decisions remain proposed pending owner review.
30 November 2026 (v1.1): implemented local Next.js preview (Phase 1 foundation + Phase 2 contextual stock photography, live concept thumbnails, distinct concept previews, and reconciled permission semantics). Identity and legal notices remain proposed pending owner sign-off.
30 November 2026 (v1.2): added REA-informed editorial UI/UX refinements (layered interactive HeroFoldComposition switcher, architectural numbered occasion rail, asymmetric 12-column occasion mosaic, dossier WorkCard headers, interactive dark plum GuestJourneyShowcase, connected ProcessSteps timeline, active HeaderNav indicators, and Studio material/type specimen).
2 December 2026 (v1.3): completed full REA-referenced experiential presentation parity on the home page (16 sections, 6-step Experience Builder dialog, Live Demo phone explorer, 5-card Suite Lightbox, 6-direction Style Selector, 3×3 interactive Features Bento, draggable Before/After comparison slider, 5-step scroll timeline, and sleek JM monogram branding across Header, Intro, Sections, and Footer) while preserving canonical Paper/Plum/Rose/Brass/Sage tokens and honest studio-study framing.
2 December 2026 (v1.4): elevated tactile finish, motion choreography, and corner softness across Home and all inner routes (`/occasions`, `/occasions/[slug]`, `/services`, `/work`, `/work/[slug]`, `/studio`, `/inquire`) using `motion/react` (`MotionProvider` with `reducedMotion="user"`, `ScrollProgressSpine`, `EditorialReveal`, `ParallaxPlane`, `MagneticButton`, and sliding `layoutId` pills), softened border radii (`--radius-control: 14px`, `--radius-card: 24px`, `--radius-panel: 28px`, pill CTAs), warm paper shadows (`--shadow-soft`, `--shadow-paper`, `.jm-grain`), refined Header lockup/Hero study bar/.jm-arch proportions, and zero `transition-all` while strictly preserving canonical Paper/Plum/Rose/Brass/Sage palette tokens.

## Catalogue refinement — 30 November 2026
User direction: apply a minimal, original, trustworthy service catalogue to the existing website. Retain the current identity; make the breadth of services easy to browse. The preparation board is design/catalogue-board.html, using actual local fonts, palette and three original vector service studies.

Reference observations: FRAMA's collection uses isolated product imagery, concise captions and a generous editorial introduction. Pentagram's Work page exposes independent discipline/industry selectors and descriptive project cards. These were inspected through their public UI; their code and media were not copied. Jayant Moments adapts the information hierarchy with its own catalogue artwork and content.

Home now leads with a brief offer and three service entries: digital invitations, event websites and digital stories/keepsakes. /services describes the deliverables, host inputs, actual studio example and proposal scope for each. /work remains the inspectable concept collection; /occasions remains the six-occasion directory. Do not invent product packages, prices, awards, case-study results or customer reviews. Trust is supplied by specific scope, visible original examples, a defined review process and honest preview status until contact/delivery/legal details are configured.

Visual grammar: borderless image/title/short-copy catalogue entries; a shared 1000×760 original vector-study format; existing paper, plum, rose and sage; Lora display and Instrument Sans body; restrained underlines and 44px action areas. Decorative ordinals, dossier tags and pill stacks are removed from browsing surfaces. Process numbers remain because they describe a real sequence. The original artwork is labelled as a studio study and is distinct from client work.

Motion is action-led. No full-screen intro gates, repeating hero effects or section-by-section entrance choreography on the home catalogue. First paint includes the offer and catalogue. Navigation, filters and disclosure interactions provide visible focus and reduced-motion-safe feedback. Existing deep concept demonstrations remain inspectable. No new animation library or backend has been introduced.

Verification of this refinement is recorded separately in the catalogue review handoff; earlier phase checks above do not certify these new changes. Identity choices remain proposed; the layout direction is authorised for implementation by the owner.

## Fixed-scope packages and checkout

Use the existing Lora, Instrument Sans, paper and plum palette. Show three fixed price cards and a semantic scope comparison for the selected event category. Stack cards on phones and keep the comparison in its own scroll region. Show the total and included scope again before handing off to Razorpay. Keep hosted payment status distinct from production or delivery status. The custom estimate remains available for larger events.

## Customer workspace

Use the existing display and body fonts, plum and paper. Give each paid order a private workspace with a compact payment summary, billing document, event editor and guest preview. The event accent can vary independently. Keep guest body text on paper, and use the selected accent for decoration only so user-selected colors do not change text contrast. Mark drafts, published links and expiring links in text. Stack the form and preview at tablet widths. Use a plain print layout for the billing document.

## Instagram launch

Use the approved JM monogram as the profile avatar, with plum as the primary background and a paper alternative. Use Lora headlines and Instrument Sans for short captions and scope details. Feed pages use 1080 × 1350, Stories use 1080 × 1920 and covers use centered type within the circular crop. Keep sample footage distinct from permissioned case work. The launch kit in the Jayant Moments workspace contains the feed planning board, profile exports, story sequences and motion prototype.

## Reel gallery

Use native playback controls and a 9:16 poster. Keep video preload off and leave autoplay to the viewer. Give every Reel a plain-language summary and a direct link to the corresponding interactive experience. The vertical edits use paper and plum with local Lora and Instrument Sans, and show captures of the actual published demo or delivered invitation. Label studio demos directly in the footage.
