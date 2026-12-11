# Design System Specification — Jayant Moments

This specification reconciles `DESIGN.md` (canonical tokens and brand identity) with commercial platform requirements.

---

## 1. Colour Tokens (`src/app/globals.css`)

All colours are declared as CSS custom properties at `:root` and mapped into Tailwind v4 `@theme inline`. Never hardcode hex values inside components.

| Token | CSS Variable | Hex | Approved Usage |
| --- | --- | --- | --- |
| Paper | `--jm-paper` | `#F7F1E8` | Primary background; light text on Plum (`12.42:1`) |
| Paper Raised | `--jm-paper-raised` | `#FBF7F1` | Elevated cards, form surfaces, panels |
| Plum | `--jm-plum` | `#402333` | Brand ink, primary buttons, dark editorial chapters |
| Plum Hover | `--jm-plum-hover` | `#321A27` | Interactive hover states on Plum |
| Ink | `--jm-ink` | `#29262A` | Primary body copy on Paper (`13.31:1`) |
| Rose | `--jm-rose` | `#DFC2B8` | Secondary editorial surfaces, highlights (`8.33:1` Plum on Rose) |
| Rose Soft | `--jm-rose-soft` | `#EAD6CF` | Subtle tinted bands & active nav pills |
| Brass | `--jm-brass` | `#96713F` | Restrained decorative hairlines/labels (`3.95:1` — never body text) |
| Sage | `--jm-sage` | `#D5DDCE` | Corporate & calm supporting surfaces (`10.00:1` Plum on Sage) |
| Muted | `--jm-muted` | `#6D6165` | Secondary captions on Paper (`5.27:1`) |
| Line | `--jm-line` | `#CDBDB5` | 1px editorial dividers |
| Success | `--jm-success` | `#315C48` | Confirmation states with explicit text (`6.79:1`) |
| Error | `--jm-error` | `#A12C40` | Validation errors with icon/text (`6.34:1`) |

---

## 2. Typography & Scale

Bundled local WOFF2 fonts with SIL OFL licenses (`src/app/fonts/`):
- **Display:** `Lora` (`--font-display`) — `400` regular, `400` italic for restrained emotional emphasis, `700` bold for editorial emphasis.
- **Body & UI:** `Instrument Sans` (`--font-body`) — `400` regular (`18px` desktop, `16px` mobile, `1.6` line-height), `700` bold for controls and headings.
- **Rules:** Body measure `55–70ch`. Minimum `16px` input font size to prevent iOS auto-zoom.

---

## 3. Layout, Radius & Motion

- **Container:** `max-width: 1280px` centred (`Container.tsx`), `overflow-x: clip` on `html` and `body`.
- **Radii:** `--radius-control: 14px`, `--radius-card: 24px`, `--radius-panel: 28px`, `--radius-pill: 999px`.
- **Touch Targets:** Minimum `44×44px` on all interactive buttons, links, tabs, and checkboxes.
- **Focus:** Instant `2px solid var(--jm-plum)` with `3px` offset (`--jm-paper` on dark Plum surfaces); never `transition: all`.
- **Motion:** Controlled via `motion/react` inside `<MotionConfig reducedMotion="user">`. All essential content and controls remain usable without animations.
- **Print Styles (`@media print`):** Clean A4/A5 black-and-white quotation & marketing sheet styles hiding site chrome (`header`, `footer`, floating bars) and preserving readable borders and contrast.
