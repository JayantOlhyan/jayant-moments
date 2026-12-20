# Royal Jaipur Palace Jharokha: Kavya & Arjun (Standalone Exemplar #02)

A self-contained, independently editable, and Netlify-deployable wedding storytelling website crafted by **Jayant Moments** (*Powered by Jayant Systems*), built to the permanent [EXEMPLAR-STANDARD.md](../../../docs/EXEMPLAR-STANDARD.md).

## Event Summary (Studio Exemplar #02)
- **Couple:** Kavya Rathore & Arjun Singhania (`K & A`)
- **Dates:** Saturday and Sunday, 20 and 21 February 2027
- **Destinations (Function-Wise):**
  - `01` Peacock Mehendi: Mor Chowk Sandstone Courtyard, Rambagh Palace, Jaipur
  - `02` Folk Sangeet & Torchlit Supper: Surya Mahal Courtyard & Terraces, Rambagh Palace, Jaipur
  - `03` Royal Baraat & Sacred Phere: Jai Mahal Heritage Lawns, Civil Lines, Jaipur
  - `04` Darbar Candlelit Reception Banquet: Suvarna Mahal Darbar Hall, Rambagh Palace, Jaipur
- **Aesthetic Archetype:** 100% Jaipur-native sandstone cream, Rajput crimson, palace-night indigo, peacock emerald, terracotta-saffron, and antique Kundan gold palette; 3D swing-open carved jharokha palace doors; uncluttered hero medallion; custom `768×1024` Open Graph invite card; faceless His/Her attire lookbooks.

## Music Workflow Status (`tools/Music Library/`)
- Selected cues with `select.mjs` and prepared dry-run prompts (`ex-02`) outside public builds:
  - Primary loop: `luxury-wedding` (`92 BPM`, `48s`, courtly orchestral folk — sarangi over restrained nagara)
  - Chapter references prepared: `mehendi` (`94 BPM`, `40s`), `sangeet` (`124 BPM`, `48s`), `baraat` (`136 BPM`, `40s`), `reception` (`104 BPM`, `48s`)
  - Holds respected: `wedding-ceremony` (Phere) & `rajasthani-wedding` (`approval_before_scoring: true`)
- **No generic repeating chime shipped.** `ELEVENLABS_API_KEY` is currently unset and no cleared recording is attached yet, so `window.INVITATION_DATA.music.src` is blank with an honest silent fallback. Once a cleared MP3 is placed in `./assets/audio/`, set `window.INVITATION_DATA.music.src` to activate seamless playback.

## Live Deployment (Netlify)
- **Production URL:** https://kavya-arjun-jaipur-wedding.netlify.app/
- **Personalized VIP Invite Example:** https://kavya-arjun-jaipur-wedding.netlify.app/?to=Mehta+Family
- **Direct (skip opening doors):** https://kavya-arjun-jaipur-wedding.netlify.app/?skip=1
- **Netlify Project ID:** `3c01198a-48e0-4574-b633-b0b2e2b27c75` (`kavya-arjun-jaipur-wedding`, badge disabled)
- **Netlify Dashboard:** https://app.netlify.com/projects/kavya-arjun-jaipur-wedding

## Local Preview URLs
- Full experience (3D palace doors + guided auto-scroll): `http://localhost:3000/examples/jaipur-jharokha`
- Personalized VIP guest preview: `http://localhost:3000/examples/jaipur-jharokha?to=Mehta+Family&skip=1`
- Direct preview (skip opening doors): `http://localhost:3000/examples/jaipur-jharokha?skip=1`

## Deploying Independently to Netlify
Run from inside this folder with zero build step:
```bash
cd public/examples/jaipur-jharokha
netlify deploy --prod --dir . --site "<SITE_ID>" --no-build
```
Remember to disable `"Powered by Netlify"` via `netlify api updateSite --data '{"site_id":"<SITE_ID>","body":{"built_with_badge_enabled":false}}'`.
