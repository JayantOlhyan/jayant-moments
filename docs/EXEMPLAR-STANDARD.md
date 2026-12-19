# Jayant Moments — Master Standalone Exemplar Standard

**Document status:** Canonical template blueprint for all 50 standalone exemplars (`#01` to `#50`)  
**Scope:** Every invitation, celebration website, institutional showcase, and corporate microsite created under `public/examples/<slug>/` (and delivered individually to clients).

Whenever the owner approves a new reusable pattern or visual upgrade, record it here so every future exemplar inherits the exact same standard.

---

## 1. Standalone Editable Folder Contract
Every exemplar lives in its own self-contained, zero-build folder (`public/examples/<slug>/`) so it can be edited independently or dragged straight onto Netlify Drop:

- `index.html` — Semantic HTML5, WhatsApp/Instagram Open Graph meta tags (`768×1024` preview card), editable `window.INVITATION_DATA` block, and native `<dialog>` modals.
- `styles.css` — All colours, typography, shadows, radii, and ceremony accents strictly declared in `:root` tokens. Zero raw hex codes or `font-family` literals below `:root`.
- `app.js` — Clean vanilla ES5/ES6 runtime (no framework bloat), reading all copy, dates, venues, dress codes, links, and contacts from `window.INVITATION_DATA`.
- `assets/` — Bespoke editorial illustrations/photography plus `whatsapp-preview.jpg` (`768×1024`, `< 250 KB`) and official Jayant Moments SVGs in `assets/brand/`.
- `README.md` — Event summary, file map, local URLs, Netlify deploy instructions, and client editing guide.
- **Clean local routing:** `next.config.ts` redirects `/examples/:slug` to `/examples/:slug/index.html` while preserving query params (`?to=`, `?skip=1`).

---

## 2. Cinematic Video-Like Auto-Scroll (Default On After Gate)
Rich storytelling invitations hold far more than a static card; guests often flick too fast and miss key details.

- **Default behaviour:** Once the opening ritual finishes (and `prefers-reduced-motion` is not set), display a brief hero pause (~`2000ms`), then automatically engage smooth, gentle guided scrolling (`~0.6px–0.7px` per frame, readable video-like pace).
- **Direct preview (`?skip=1`):** Offer a single-tap `"Play guided tour"` pill so even visitors skipping the gate can watch smoothly.
- **Instant user control (WCAG 2.2.2):** Stop immediately on any user `wheel`, `touchstart`, scroll key (`ArrowDown`, `ArrowUp`, `PageDown`, `PageUp`, `Space`), or focus entering a form field. Provide a visible floating button toggling cleanly between `"Pause guided scroll"` and `"Resume guided scroll"` (without a conflicting `aria-pressed` attribute when the label swaps).
- **Reduced motion:** Never auto-scroll when `prefers-reduced-motion: reduce` is active.

---

## 3. Mobile-First Immersion
Most guests open invitations directly from WhatsApp or Instagram on phones (`375px` to `430px`).

- Design full-bleed mobile hero framing first (zero cramped sidebars, zero overlapping docks, `0px` horizontal overflow from `320px` upward).
- Keep desktop views equally architectural and uncropped (for example, side-by-side arched artwork + medallion on `>= 900px` rather than cropping a portrait painting).
- Keep every floating bottom quick-navigation dock compact and comfortably padded on `390px` screens.
- Keep `fetchpriority="high"` strictly on the single above-the-fold hero LCP image; apply `loading="lazy"` alone to below-the-fold scenes and lookbooks.

---

## 4. Clean Branding Discipline & Theme-Independence Rule
- **No floating top-corner brand badge** (do not place `"Jayant Moments"` pills over the hero artwork or opening ritual).
- **Official footer attribution only:** Display the official outlined `JM` monogram (`assets/brand/jm-monogram-white.svg`), `Jayant Moments` wordmark (`assets/brand/jm-wordmark-white.svg`), `"Crafted by Jayant Moments"`, and `"Powered by Jayant Systems"` cleanly in the closing footer.
- **Event colours NEVER borrow Jayant Moments' brand plum/burgundy:** Our studio website palette (`#402333` plum, `#F7F1E8` paper) belongs strictly to the studio site and footer credit. Every event exemplar uses **100% theme-native colours, flora, fauna, and ornamentation** matched to its own setting (for example, coastal ocean-teal, bougainvillea rose, palm sage, and champagne gold for a Goa beach wedding — zero plum/burgundy spillover).
- **Zero plain flat sections:** Never leave a major section (especially countdowns, invitations, or keepsake notes) on a bare flat solid colour. Dress every band with cohesive theme flora, fauna, watercolor washes, or delicate ornamental borders while keeping high AA+ contrast in the text area.
- **Premium crests & double-ruled heritage buttons:** Never settle for minimal wireframe icons or generic SaaS pills on primary hero CTAs. Pair bespoke hand-painted antique-gold/theme emblems (e.g., ornate Ganesha crest blended seamlessly with `mix-blend-mode: multiply`) with refined double-hairline framed buttons.

---

## 5. Responsive Scrolling & Touch Hygiene
- Never trap vertical scrolling with `touch-action: none` on wide inline sections (use `touch-action: pan-y` on scratch cards and carousels so mobile thumbs can scroll straight past them).
- Use a floating-point `scrollY` accumulator with `window.scrollTo({ top, behavior: "instant" })` inside `requestAnimationFrame` for guided auto-scroll so CSS `scroll-behavior: smooth` and sub-pixel truncation never freeze auto-scroll.
- Cancel auto-scroll instantaneously on any manual `wheel`, `touchstart`, scroll key, or form interaction with zero snap-back.
- Always append cache-busting query strings (`?v=...`) when updating CSS or JS on standalone HTML exemplars so repeat reviewers always see the latest build.

---

## 6. Upgraded Typography & Theme-Tinted Numerals
Never fall back to flat, generic system look or timid headings.

- **Max 3 curated Google Font families per exemplar** matched to the event's soul:
  1. Engraved / authoritative display serif (e.g., `Cinzel` for heritage & celebrations)
  2. Sweeping calligraphic script (e.g., `Great Vibes` for romantic & celebratory hero names/titles)
  3. Crisp modern sans-serif (e.g., `Plus Jakarta Sans` for schedules, forms, and mobile legibility)
- **Bold hierarchy for attention points:** Couple names, ceremony headings, and milestone dates/numbers should feel commanding and unmistakable on phones.
- **Themed numerals & ceremony accents:** Every numeral — ceremony counters (`01`, `02`, `03`, `04`), story years, and live countdown digits — must carry the event's palette and display font (metallic antique gold, ceremony-specific accent tint, `tabular-nums`), never plain default styling.
- **Strict legibility:** Single colour/weight on body headings (no awkward single-word italics inside roman headings), high AA+ contrast on every surface, and crisp spacing.

---

## 6. Per-Ceremony Locations & Direct Map Pins
Multi-function events must never lump every gathering under one vague venue line.

- Every function (`Haldi & Mehendi`, `Sangeet & Cocktails`, `Main Wedding / Phere`, `Moonlit Reception`, etc.) lists its own:
  - Exact Date & Time
  - Specific Lawn / Hall / Deck / Venue Name & Address
  - Direct working **`Open venue map`** Google Maps pin link for that exact function
  - One-tap **`Add to calendar (.ics)`** RFC 5545 download file
- Keep an overall destination hospitality section (airport transfers, check-in, weather/surface tips) plus a click-to-load interactive map so mobile data loads stay fast.

---

## 7. Visual Dress-Code Lookbooks (Faceless Men's & Women's Guides)
Never leave guests guessing with text-only words like `"Pastel Ethnic"`.

- Every ceremony includes a dedicated **What to Wear** lookbook combining:
  1. **Interactive colour palette swatches** (tappable chips updating a live styling mood description)
  2. **A bespoke faceless attire lookbook plate (`4:3`)** showing **both Women's and Men's suggested silhouettes side-by-side**, cropped cleanly from the collarbone/shoulders down (zero heads, zero faces, zero embedded text labels)
  3. Concise **For Her** and **For Him** written guidance naming fabrics, cuts, and footwear suited to the lawn/deck/ballroom.

---

## 8. Social Link Preview Card (`og:image` / Open Graph Preview Image)
That preview photograph appearing above a link when sent on WhatsApp, Instagram DMs, or iMessage is technically called the **Open Graph Preview Image** (`og:image`, also known as a **Social Share Card** or **Link Preview Poster**).

- **Never use a blank photo or empty background:** Every exemplar's `assets/whatsapp-preview.jpg` MUST display the **actual customized invitation card design** — couple/event names, ornate crest, exact date, and venue — so recipients recognize the invite instantly before tapping.
- **Exact specs for WhatsApp & Instagram crawlers:**
  - Dimensions: `768×1024` portrait JPG (`< 250 KB` file size so WhatsApp renders the full vertical card reliably without stripping or compressing heavily).
  - Required meta tags in `<head>`: `og:type`, `og:title`, `og:description`, `og:url`, `og:image`, `og:image:secure_url`, `og:image:type`, `og:image:width="768"`, `og:image:height="1024"`, `og:image:alt`, `twitter:card="summary_large_image"`, `twitter:image`, and `itemprop="image"`.
  - **Deployed URL rule:** Always switch `og:image` and `og:url` from relative `./assets/...` to full absolute **HTTPS** URLs (e.g., `https://<project>.netlify.app/assets/whatsapp-preview.jpg?v=1`) at deploy time, and bump `?v=` whenever the invitation card changes.
  - Note: WhatsApp/Instagram crawlers do not execute client-side JavaScript, so the card image reflects the **event-wide invitation** (while `?to=Guest+Name` personalizes the live page greeting once opened).

---

## 9. Zero-Nonsense Functional & Copy QA Gate
Before presenting any exemplar as complete, verify every single item below live:

- **Proofread every single word** (zero typos, zero placeholder lorem ipsum, zero awkward dashes in titles/headings; sample numbers clearly tagged `(Sample)`).
- **Zero dead or nonsense buttons:** Every button, filter tab, swatch, map link, `.ics` export, audio toggle, guided auto-scroll toggle, scratch card, RSVP form (validate -> preview -> copy -> edit), VIP `?to=` link personalizer (live preview + copy), modal dialog (`closedby="any"` + Safari click-outside fallback), and Share action must work end-to-end.
- **Automated & Visual Checks:**
  - All custom illustrations visually inspected (`0` stray text, `0` distorted faces, `0` faces on lookbook plates).
  - Hallmark `sloplint` passes with **`0 FAIL`**.
  - Repo `npm run typecheck`, `npm run lint`, and `npm run build` pass cleanly.
  - Headless browser QA on both Desktop (`1440×900`) and Mobile (`390×844`): `0` console errors, `0` failed requests, `0px` horizontal overflow, all images loaded, and fresh screenshots visually inspected.

---

## 10. Netlify Standalone Deployment Hygiene
Every client-facing or exemplar Netlify link must look 100% bespoke with zero third-party platform badges.

- **Always disable the `"Powered by Netlify"` badge immediately:** Right after creating any Netlify site, turn off `built_with_badge_enabled` via the official Netlify API (never hide or override it with CSS/JS):
  ```bash
  netlify api updateSite --data '{"site_id":"<SITE_ID>","body":{"built_with_badge_enabled":false}}'
  ```
- **Deploy pure static from inside the exemplar folder:** Run `netlify deploy --prod --dir . --site "<SITE_ID>" --no-build` from inside `public/examples/<slug>/` so the parent Next.js build is never triggered.
- **Verify zero Netlify badge before sharing:** Run `curl -s "https://<site>.netlify.app/" | grep -n "netlify/scripts/hud"` (must return nothing) and visually confirm in the live browser that no `"Powered by Netlify"` pill appears on screen.
