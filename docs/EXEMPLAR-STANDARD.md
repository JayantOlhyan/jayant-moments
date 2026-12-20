# Jayant Moments — Master Standalone Exemplar Core Standard

**Document status:** Canonical core blueprint for all 50 standalone exemplars (`#01` to `#50`) and every bespoke client build  
**Scope:** Every invitation, celebration website, institutional showcase, and corporate microsite created under `public/examples/<slug>/` (and delivered individually to clients).

Whenever the owner approves a new reusable pattern, fix, or structural upgrade, record it here so every future exemplar inherits the exact same baseline.

---

## Core Principle: The Non-Negotiable Basics vs. The Creative End

Every Jayant Moments project separates **90% universal engineering, UX, utility, and deployment craft** (agent-owned, built completely every time) from **10% bespoke creative direction** (owner-owned final polish):

### Agent-Owned Core (Built Automatically Every Time)
- Self-contained, zero-build, independently editable folder (`public/examples/<slug>/`) ready for Netlify Drop or CLI deploy.
- Responsive mobile-first layout (`320px–1440px`, `0px` horizontal overflow) with architectural desktop framing.
- Interactive opening ritual plumbing (`?skip=1`, `sessionStorage` bypass, keyboard accessibility) + music integration via `tools/Music Library/`.
- Smooth, default-on, user-yielding guided auto-scroll (`float` accumulator + `pan-y` touch hygiene).
- Per-function venues, direct Google Maps pins, click-to-load interactive map embed, and RFC 5545 `.ics` calendar exports.
- Validated ceremony/session-wise WhatsApp RSVP or registration composer, live `?to=Guest+Name` VIP personalizer, native `<dialog>` card viewer, and Web Share API.
- Custom `768×1024` `< 250 KB` Open Graph share card (`og:image`) with absolute HTTPS tags.
- Full QA gate (`sloplint`, `typecheck`, `lint`, `build`, desktop + mobile headless browser checks) and clean Netlify deploy with `"Powered by Netlify"` badge disabled.
- A cohesive, complete bespoke first-pass aesthetic so the owner never has to review an unfinished wireframe.

### Owner-Owned Creative End (Final Creative Direction)
- Bespoke theme narrative, cultural nuance, and event personality.
- Art direction, illustration/photography taste, and custom visual storytelling.
- Final color palette, typography pairing, and opening ritual metaphor sign-off.
- Final copy tone and detail adjustments.

### Iteration Discipline
- During owner review rounds, apply **strictly what is requested**. Never over-engineer, invent unrequested widgets, or add buttons/clutter to clean focal areas.

---

## Universal Event-Type Core Mapping

The same core architecture adapts cleanly across every Jayant Moments category without rewriting the plumbing:

| Event Category | Opening Ritual & Hero | Chapters / Schedule | Venue & Map Utility | RSVP / Action Composer | Attire / Dress Code |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Weddings & Anniversaries** | Curtains / Doors / Seal + Couple Names + Crest | Haldi, Sangeet, Phere, Reception / Milestones | Per-ceremony lawn/hall pins + transfers + `.ics` | Ceremony-wise WhatsApp RSVP + meal/party size | **Included:** Faceless His/Her lookbook + swatches |
| **Birthdays & Milestones** | Envelope / Curtain / Toast + Honoree Name | Welcome, Toast, Dinner, After-party | Party venue/terrace pin + parking + `.ics` | Attendance + guest count + note WhatsApp RSVP | Optional theme attire / palette swatches |
| **School & College Annual Days / Fests** | Curtain / Crest / Banner + Institution & Event | Schedule of Performances / Competitions / Chief Guest | Campus gate, auditorium & stage pins + `.ics` | Parent/Alumni pass or seat confirmation + `.ics` | Optional school uniform / fest dress note |
| **Corporate Launches & Conferences** | Curtain / Keynote Reveal + Brand & Product | Keynotes, Breakouts, Demo Zones, Networking | Convention hall / ballroom pin + valet + `.ics` | Delegate registration / session WhatsApp or form | Business / Smart Casual badge note |
| **Cultural Galas & Marathons** | Gate / Flag Reveal + Edition & Route | Race Waves / Cultural Acts / Awards | Start line / Amphitheatre pins + route map + `.ics` | Participant / Donor / VIP pass confirmation | Race kit / Cultural attire note |

---

## 1. Standalone Editable Folder & Config Contract

Every exemplar lives in its own self-contained, zero-build folder (`public/examples/<slug>/`) so it can be edited independently or deployed straight to Netlify:

- `index.html` — Semantic HTML5, privacy/security meta tags (`noindex,nofollow`, `no-referrer`, `format-detection`), WhatsApp/Instagram Open Graph meta tags (`768×1024`), `<noscript>` readable schedule fallback, `document.documentElement.classList.add("js-enhanced")`, single editable `window.INVITATION_DATA` (or `window.EVENT_DATA`) block, and native `<dialog>` modals.
- `styles.css` — All colours, typography, shadows, radii, and ceremony accents strictly declared in `:root` tokens. Zero raw hex codes or `font-family` literals below `:root`.
- `app.js` — Clean vanilla ES5/ES6 runtime (no framework bloat), reading all copy, dates, venues, attire, links, and contacts from `window.INVITATION_DATA` and sanitizing dynamic HTML with `escapeHtml()`. External links must include `rel="noopener noreferrer"`.
- `assets/` — Bespoke editorial illustrations/photography plus `whatsapp-preview.jpg` (`768×1024`, `< 250 KB`) and official Jayant Moments SVGs in `assets/brand/`.
- `README.md` — Event summary, file map, local URLs, Netlify deploy details, and client editing guide.
- **Cache-busting:** Always append/bump `?v=N` on `./styles.css`, `./app.js`, and `whatsapp-preview.jpg` whenever updating a standalone exemplar so repeat reviewers see the latest build immediately.
- **Clean local routing:** `next.config.ts` redirects `/examples/:slug` to `/examples/:slug/index.html` while preserving query params (`?to=`, `?skip=1`).

---

## 2. Opening Ritual & Uncluttered Hero Centerpiece

- **Warm, natural CTA copy:** Use inviting, human button copy on the opening ritual (e.g., `"Open the invitation"`). Never use clinical or technical wording like `"Open with music"` or extra audio disclaimers.
- **Instant audio in gesture:** Start ambient music immediately inside the opening click/drag user gesture.
- **Bypass support:** Provide `"Skip intro"` plus `?skip=1`, URL `#hash`, and `sessionStorage` bypass so returning visitors or direct section links land cleanly without getting stuck.
- **Clean hero centerpiece rule:** Keep the hero frame sleek and uncluttered — ornate crest/emblem + title/names + date + venue only. **Never** stuff redundant `"Explore"`, `"View times & maps"`, or CTA buttons inside decorative hero medallions/arches; navigation is handled cleanly by guided auto-scroll and the compact bottom quick-dock.

---

## 3. Cinematic Guided Auto-Scroll & Mobile Scroll Hygiene

Rich storytelling pages hold far more than a static card; guests often flick too fast and miss key details.

- **Default behaviour:** Once the opening ritual finishes (and `prefers-reduced-motion` is not set), pause briefly on the hero (~`1800ms`), then engage gentle guided scrolling (`~0.055 px/ms`, video-like readable pace).
- **Mandatory float-accumulator implementation:** Inside `requestAnimationFrame`, track a floating-point `scrollYAcc` accumulator and scroll via `window.scrollTo({ top: scrollYAcc, behavior: "instant" })`. Never use `window.scrollBy(0, <1px)` (sub-pixel truncation at 60–120Hz freezes scrolling at `0px` and fights CSS `scroll-behavior: smooth`).
- **Manual scroll-yield & instant cancellation (WCAG 2.2.2):** Cancel auto-scroll immediately if `Math.abs(window.scrollY - scrollYAcc) > 16`, or on any `wheel`, `touchstart`, scroll key (`ArrowDown`, `ArrowUp`, `PageDown`, `PageUp`, `Space`), anchor click, or form `focusin`.
- **Non-overlapping toggle pill:** Place the floating guided-scroll pill cleanly in the top-right corner (never overlapping bottom CTAs or the mobile dock on `390px` screens), swapping cleanly between `"Pause guided scroll"`, `"Resume guided scroll"`, `"Play guided tour"` (`?skip=1`), and `"Replay guided tour"` (no conflicting `aria-pressed` attribute when the label swaps).
- **Touch-safe inline cards:** Never use `touch-action: none` on wide inline sections (such as scratch cards or carousels). Use `touch-action: pan-y` and gate horizontal pointer interaction on `dx >= dy || dx > 10` so mobile thumbs can scroll straight past effortlessly.
- **Reduced motion:** When `prefers-reduced-motion: reduce` is active, skip the gate lock, disable auto-scroll, and reveal all sections/notes immediately.

---

## 4. Mobile-First Immersion, Theme Purity & Clean Branding

Most guests open invitations directly from WhatsApp or Instagram on phones (`375px` to `430px`).

- **Mobile-first framing:** Full-bleed mobile hero framing first (`0px` horizontal overflow from `320px` to `1440px`), compact bottom quick-dock on `390px` screens, and uncropped architectural framing on desktop (`>= 900px`).
- **LCP & lazy loading discipline:** Apply `fetchpriority="high"` strictly on the single above-the-fold hero image; apply `loading="lazy"` to below-the-fold scenes and lookbooks.
- **No floating top-corner brand badge:** Never place `"Jayant Moments"` pills or watermarks over the hero artwork or opening ritual.
- **Official footer attribution only:** Display the official outlined `JM` monogram (`assets/brand/jm-monogram-white.svg`), `Jayant Moments` wordmark (`assets/brand/jm-wordmark-white.svg`), `"Crafted by Jayant Moments"`, `"Ask for this design"`, and `"Powered by Jayant Systems"` cleanly in the closing footer.
- **100% theme-native colours (zero studio spillover):** Jayant Moments' studio palette (`#402333` plum, `#F7F1E8` paper) belongs strictly to the studio site and footer credit. Every exemplar uses **100% theme-native colours, flora, fauna, and ornamentation** matched to its own setting.
- **Zero plain flat sections:** Never leave a major section (especially countdowns, invitations, or keepsake notes) on a bare flat solid colour. Layer cohesive theme flora, textures, or watercolor washes with high AA+ contrast veils.
- **Ornate crests & heritage frames:** Pair bespoke theme emblems (blended seamlessly with `mix-blend-mode: multiply` and radial masking) with refined double-hairline framed buttons — never generic wireframe icons or SaaS pills.

---

## 5. Typography & Visual Hierarchy Baseline

- **Max 3 curated font families per exemplar** matched to the event's soul:
  1. Authoritative display serif (e.g., `Cinzel` for heritage, institutions & celebrations)
  2. Accent / calligraphic script when fitting (e.g., `Great Vibes` for romantic/celebratory titles)
  3. Crisp modern sans-serif (e.g., `Plus Jakarta Sans` for schedules, forms, and mobile legibility)
- **Commanding mobile scale:** Names, titles, ceremony headings, and milestone dates/numbers must read unmistakably on phones.
- **Themed numerals & ceremony accents:** Chapter counters (`01`, `02`, `03`, `04`), story years, and countdown digits carry the event's palette and display font (`tabular-nums`), never plain default styling.
- **Strict legibility:** Single colour/weight on body headings (no awkward single-word italics inside roman headings) and AA+ contrast on every light and dark surface.

---

## 6. Per-Function Venues, Direct Map Pins & RFC 5545 Calendar Export

Multi-function events must never lump every gathering under one vague venue line.

- Every ceremony, session, or chapter lists its own:
  - Exact Date & Time (with timezone clarity, e.g., IST)
  - Specific Lawn / Hall / Deck / Stage Name & Address
  - Direct working **`Open venue map`** Google Maps search link for that exact location
  - One-tap per-function AND full-event **`Add to calendar (.ics)`** RFC 5545 download (with proper 75-octet line folding and escaped text)
- Include a destination/campus hospitality strip (transfers, check-in/entry, weather/surface tips) plus a **click-to-load interactive Google Maps embed** so initial mobile loads stay fast.

---

## 7. Visual Dress-Code / Attire Lookbooks (When Applicable)

For weddings, galas, and themed celebrations, never leave guests guessing with text-only labels like `"Pastel Ethnic"`.

- Each relevant ceremony/function includes a **What to Wear** lookbook combining:
  1. **Interactive colour palette swatches** (tappable chips updating a live `aria-live="polite"` styling mood description)
  2. **A bespoke faceless attire lookbook plate (`4:3`)** showing **Women's and Men's silhouettes side-by-side**, cropped cleanly from the collarbone/shoulders down (zero heads, zero faces, zero embedded text labels)
  3. Concise **For Her** and **For Him** written guidance naming fabrics, cuts, and venue-appropriate footwear.

---

## 8. Interactive Utilities: Countdown, Keepsake, RSVP, VIP Personalizer & Card Dialog

- **Live countdown:** Updates every second with graceful post-event fallback once the target timestamp arrives.
- **Interactive keepsake reveal:** e.g., gold-leaf scratch card with `pan-y` scroll protection, keyboard `Enter`/`Space` support, and a dedicated `"Reveal our note"` fallback button.
- **Validated RSVP / Confirmation composer:** Function-wise checkboxes, guest count, dietary/preference options, optional note, clear inline validation errors, formatted WhatsApp message preview, one-tap Copy, and Edit toggle (sample contacts clearly tagged `"Sample only"`).
- **Live `?to=Guest+Name` VIP link personalizer:** Reads `?to=` / `?guest=` safely (trimmed, capped), displays a personalized hero ribbon, pre-fills the RSVP name input, and includes an on-page generator that builds and copies `?to=<Name>&skip=1` links.
- **Formal card modal & Share:** Native `<dialog closedby="any">` with mandatory Safari click-outside fallback, direct card image download, and Web Share API (`navigator.share` with clipboard and `window.prompt` fallbacks).

---

## 9. Music & Audio Standard (Standing Workspace Rule)

- Follow [tools/Music Library/AGENT-PROMPT.md](../tools/Music%20Library/AGENT-PROMPT.md) and [tools/Music Library/README.md](../tools/Music%20Library/README.md) before choosing audio for **every** future invitation, exemplar, event website, film, or Reel.
- Select per function and scene from `catalogue.json` using `select.mjs`.
- Prefer a matching cleared/approved recording; otherwise generate an original ElevenLabs instrumental with `generate.mjs` within verified rights and authorised credits.
- Respect ceremony holds, prayers, vows, and silent entry; keep initial page load silent until the opening gesture; provide accessible Play/Pause toggle and silent fallback.
- **Never ship a generic repeating Web Audio chime or an unlicensed song.**
- Keep `tools/Music Library/`, drafts, cue sheets, and `ELEVENLABS_API_KEY` strictly outside public builds.

---

## 10. Customized Social Link Preview Card (`og:image`)

That preview photograph appearing above a link when sent on WhatsApp, Instagram DMs, or iMessage is the **Open Graph Preview Image** (`og:image`).

- **Never use a blank photo:** Every exemplar's `assets/whatsapp-preview.jpg` MUST display the **actual customized invitation/event card** — crest, couple/event title, exact date, and venue — so recipients recognize it immediately before tapping.
- **Exact specs for WhatsApp & Instagram crawlers:**
  - Dimensions: `768×1024` portrait JPG (`< 250 KB`).
  - Required tags in `<head>`: `og:type`, `og:title`, `og:description`, `og:url`, `og:image`, `og:image:secure_url`, `og:image:type`, `og:image:width="768"`, `og:image:height="1024"`, `og:image:alt`, `twitter:card="summary_large_image"`, `twitter:image`, and `itemprop="image"`.
  - **Deployed URL rule:** Always switch `og:image`, `og:url`, and `canonical` from relative `./` to full absolute **HTTPS** URLs (e.g., `https://<project>.netlify.app/assets/whatsapp-preview.jpg?v=1`) at deploy time, bumping `?v=` whenever the card changes.

---

## 11. Netlify Standalone Deployment Hygiene

Every client-facing or exemplar Netlify link must look 100% bespoke with zero third-party platform badges.

- **Always disable the `"Powered by Netlify"` badge immediately:** Right after creating any Netlify site, turn off `built_with_badge_enabled` via the official Netlify API (never hide or override it with CSS/JS):
  ```bash
  netlify api updateSite --data '{"site_id":"<SITE_ID>","body":{"built_with_badge_enabled":false}}'
  ```
- **Deploy pure static from inside the exemplar folder:** Run `netlify deploy --prod --dir . --site "<SITE_ID>" --no-build` from inside `public/examples/<slug>/` so the parent Next.js build is never triggered.
- **Verify zero Netlify badge before sharing:** Run `curl -s "https://<site>.netlify.app/" | grep -n "netlify/scripts/hud"` (must return nothing) and visually confirm in the live browser that no `"Powered by Netlify"` pill appears on screen.

---

## 12. QA Gate & Start-to-End Lessons Learned (Never Repeat)

### Pre-Delivery Verification Checklist
- **Copy & links:** Proofread every word (zero typos, zero placeholder lorem ipsum, zero awkward dashes in titles; sample numbers tagged). Every tab, swatch, map link, `.ics` download, audio toggle, auto-scroll pill, scratch card, RSVP flow, VIP link generator, modal close, and Share button tested end-to-end.
- **Visual & automated checks:**
  - All custom artwork inspected (`0` stray text, `0` distorted faces, `0` faces on lookbooks).
  - Hallmark `sloplint` passes with **`0 FAIL`**.
  - Repo `npm run typecheck`, `npm run lint`, and `npm run build` pass cleanly.
  - Headless browser QA on Desktop (`1440×900`) and Mobile (`390×844`): `0` console errors, `0` failed requests, `0px` horizontal overflow, all images loaded, and fresh screenshots visually inspected.

### Start-to-End Lessons Locked In from Exemplar #01
| Lesson / Pitfall Found | Root Cause | Permanent Core Fix |
| :--- | :--- | :--- |
| Auto-scroll stayed stuck at `0px` | `window.scrollBy(0, <1px)` truncated sub-pixel deltas and fought `scroll-behavior: smooth` | Float `scrollYAcc` + `window.scrollTo({ top, behavior: "instant" })` + manual yield check |
| Mobile scrolling trapped over scratch card | `touch-action: none` blocked vertical thumb swipes | Use `touch-action: pan-y` and require horizontal drag intent (`dx >= dy \|\| dx > 10`) |
| Floating tour pill overlapped mobile CTA | Bottom-anchored floating pill collided with `"Reveal our note"` and quick-dock | Keep guided-scroll pill compact at top-right (`right: 14px; top: 14px`) |
| Hero artwork cluttered by studio badge | Top-corner `"Jayant Moments"` badge competed with illustration | Remove top-corner badge; place official JM logo & credit strictly in the footer |
| Event inherited studio plum/burgundy | Reusing studio CSS variables leaked `#402333` into coastal theme | Enforce 100% theme-native `:root` palette per exemplar; zero studio color spillover |
| Countdown section looked plain | Bare solid background felt flat vs. illustrated sections | Layer cohesive theme flora/artwork + AA+ contrast veil behind every major band |
| Clinical CTA copy & hero medallion clutter | `"Open with music"` / `"View times & maps"` / `"Explore the celebrations"` felt generic or overlapped the arch | Keep opening CTA warm (`"Open the invitation"`) and keep hero medallion clean (no button inside) |
| WhatsApp preview failed on relative path | Relative `./assets/whatsapp-preview.jpg` broke external crawlers | Use absolute `https://<site>.netlify.app/assets/whatsapp-preview.jpg?v=N` on deploy |
| Static deploy ran parent Next.js build | Deploying from repo root triggered root `package.json` build | Always `cd public/examples/<slug>` and deploy with `--dir . --no-build` |
| `"Powered by Netlify"` pill appeared live | Default `built_with_badge_enabled: true` on new Netlify sites | Always set `built_with_badge_enabled: false` via Netlify API and verify via `curl` + screenshot |
