# Coastal Garden Soirée — Ananya & Dev (Standalone Exemplar #01)

A self-contained, independently editable, and Netlify-deployable wedding storytelling website crafted by **Jayant Moments** (*Powered by Jayant Systems*).

## Event Summary (Studio Exemplar)
- **Couple:** Ananya Sharma & Dev Malhotra
- **Dates:** Sunday & Monday, 14–15 February 2027
- **Venue:** Taj Fort Aguada Gardens, Candolim, North Goa
- **Aesthetic Archetype:** Coastal Garden Watercolor & Parting Golden Damask Curtains

## Folder Contents
- [index.html](./index.html) — Semantic HTML5 layout, Open Graph WhatsApp/Instagram metadata, native `<dialog>` formal card modal, and editable `window.INVITATION_DATA` block
- [styles.css](./styles.css) — Tokenized coastal ivory, champagne gold, deep berry-plum, botanical sage, and dusk indigo palette; Hallmark Floor craft rules; CSS scroll-driven parallax progressive enhancement; accessible `prefers-reduced-motion` handling
- [app.js](./app.js) — Interactive "Part the Golden Curtains" drag/tap opening ritual, procedural Web Audio Raag Yaman Santoor & Tanpura ambient score (optional MP3 override), optional guided auto-scroll with visible Pause button, ceremony filter pills, dress-code palette swatches, RFC 5545 `.ics` calendar downloads, gold-leaf scratch-to-reveal note, ceremony-wise WhatsApp RSVP composer, VIP `?to=Guest+Name` link generator, and Safari `<dialog closedby>` fallback
- [assets/](./assets/) — Six original hand-painted watercolor & gouache illustrations (`hero-garden-scene.jpg`, `curtain-drape.jpg`, `ceremony-haldi.jpg`, `ceremony-sangeet.jpg`, `ceremony-phere.jpg`, `rsvp-garden-arch.jpg`), `whatsapp-preview.jpg` (`768×1024`), and official Jayant Moments SVG marks in `assets/brand/`

## Local Preview URLs
- Full interactive experience (with Curtain-Parting opening ritual): `http://localhost:3000/examples/coastal-garden-wedding`
- Personalized VIP guest preview: `http://localhost:3000/examples/coastal-garden-wedding?to=Sharma+Family`
- Direct view (skipping opening curtain): `http://localhost:3000/examples/coastal-garden-wedding?skip=1`

## Deploying Independently to Netlify
Because every stylesheet, script, and image uses relative paths (`./styles.css`, `./app.js`, `./assets/...`), you can drag and drop this single folder (`public/examples/coastal-garden-wedding/`) directly onto Netlify Drop or deploy it via Netlify CLI with zero build step.

## Customizing for a Real Client
Edit `window.INVITATION_DATA` at the top of `index.html` to update names, parents, dates, story chapters, ceremonies, dress codes, hospitality tips, venue map query, scratch note, WhatsApp RSVP phone number, and optional MP3 audio file path (`music.src`).
