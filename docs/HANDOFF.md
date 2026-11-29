# Handoff: Corniche Beach Resort redesign

Last updated 2026-11-29. Read this first, then `PRODUCT.md`, then `reports/Luxury resort website design patterns.md`.

## What this is

The redesign of cornichebeachresort.com, a small seaside holiday home on Muzhappilangad Drive-in Beach, Kannur, Kerala. The site is a Next.js static export in `site/`.

- **Stack:** Next.js 16 static export, React 19, TypeScript, custom CSS (no Tailwind), bun, vitest, and `motion` (Framer Motion, imported from `motion/react`).
- **Pages:** home, about, stay, gallery, explore, contact.
- **Content:** all copy, photos, films and contact details live in `site/content/resort.ts`. The original site's copy and photos are archived in `reference/`.
- **Gates:** run these before any commit:
  ```sh
  cd site && bun run lint && bun run type-check && bun run test && bun run build
  ```
- **Local preview:**
  ```sh
  cd site && bun run build && bunx serve out -l 4321
  ```
  Then open http://localhost:4321.
- **Review deploy:** resort.najmushsaaquib.com, on Openship (home-vps). Deploy only after the user approves a local preview:
  ```sh
  ~/.local/bin/openship --local deploy --project proj_J2JGFqqAv-tTI-ot --branch main --env production --watch
  ```
  Production is still on commit `7c639a0`. Everything since is on the branch `redesign-merge` and is not deployed.

## Working rules (from the user, non-negotiable)

1. **Preview locally and ask before production.** Show http://localhost:4321, plus phone screenshots, and wait for an OK.
2. **Commit and push only when asked.** Never deploy without approval.
3. **Reuse before writing.** Look first in the user's repos (`../najmushsaaquib.com`, `../mihrab-ummah`), then in open source (MIT/OFL). If you write something from scratch, say so.
4. **Video.** Don't download, create, render or play video, including headless playback, until the user says yes. When you ask, describe:
   - which clip, and its source and licence
   - which tools you'll use
   - how long it will take and how much CPU
5. **Facts.**
   - Don't invent rates, room counts, timings or the host's name.
   - Guest reviews stay word for word, typos included.
6. **Taste.**
   - Subtle, calm, warm, premium.
   - Effects in a few places, never everywhere.
   - Phone first: most visitors are on phones.

## Design decisions so far

- **Approved type:**
  - Newsreader (display, variable opsz/wght) and Source Sans 3 (text).
  - Self-hosted woff2 files in `site/app/fonts/`, OFL.
  - Rejected earlier: Bodoni Moda + Jost.
- **Palette (`site/app/globals.css`):**

  | Token | Value |
  |---|---|
  | paper | `#f7f3ec` |
  | sand | `#efe8dc` |
  | ink | `#2b2723` |
  | accent (laterite) | `#9b5a3a` |
  | accent-ink | `#87492c` |

- **Photos are the story.**
  - Loose, slightly tilted, overlapping prints with white borders.
  - Each print has a pinned italic label: `.print` and `.tag` in `site/styles/site.css`, from `components/Collage.tsx` and `components/Photo.tsx`.
  - The user explicitly wants "some flaws", not symmetric grids.
- **Grain:** only a tint (`.grain`, `public/textures/grain.svg`), on the house section and the plan band. Never site-wide; the user called the all-over grain "absurd".
- **Blur for depth:**
  - `.glow`: one photo blurred behind each collage.
  - `.plan__wash`: a blurred sunset behind the closing band.
- **Drying line (`components/Hanger.tsx`, `lib/line.ts`):**
  - Photos pegged to a string. Drag the strip and each print swings on its own spring; it rests at the gutter edge.
  - The user likes it. Written from scratch, because the 21st.dev reference publishes no source.
- **Booking:**
  - "Ask about dates" on WhatsApp, with a pre-filled message, plus "Call".
  - A WhatsApp/Call dock on phones.

## Next: the MVP the user asked for (2026-11-29)

Do these in order. Show each group locally before moving on.

1. **Frosted-glass header with a soft shadow.**
   - **Bug:** page text shows through the header on phones (screenshot: the footer page, with the "Corniche Beach Resort… Drive-in Beach" text behind the bar).
   - **Fix:** a real frost: translucent paper, `backdrop-filter: blur(16–20px) saturate(1.4)`, a hairline and a soft layered shadow.
   - Applies to the scrolled and open states, in `site/styles/site.css` around `.header.is-scrolled`.
2. **Richer phone menu.** It is currently a bare list on blank paper. Use the space:
   - a photo (e.g. house at dusk)
   - the big links, staggered in with motion
   - WhatsApp and Call buttons
   - the address with a Maps link
   - a short welcome line
3. **Richer footer.** It is currently plain columns. Make it a finished, premium close:
   - a photo strip or a blurred photo band
   - the brand, a large "Plan your stay" call to action, contact details, the map link and the nav
   - better use of width on desktop and rhythm on phones
4. **Lightbox: tap any photo to see it big.**
   - Must have, especially on phones: swipe between photos, pinch-zoom, close by swipe-down or Esc, keyboard and focus trap, captions.
   - Covers collages, prints, the gallery mosaic and the drying line.
   - Reuse a proven library rather than writing one. Strong candidates:
     - **PhotoSwipe v5 (MIT):** best phone gestures, framework-free.
     - **yet-another-react-lightbox (MIT).**
   - Serve the larger image size in the lightbox.
5. **Hero sea video in HD.**
   - Replace the blurry sea loop with a free-licence HD sea clip (Pexels or Coverr licence, no attribution needed but record it in the credits). A slow, calm loop, with a poster image.
   - Encode H.264 + WebM at about 1080p, a few MB.
   - **Ask the user first, per rule 4.**
   - Honesty: it won't be Muzhappilangad. Use it as sea texture only; the resort's own drone film (`FILMS.seaToDoor`) stays as the real place.
6. **Knockout text: the background fills the letters.**
   - `background-clip: text`, or an SVG mask, so the sea video or photo shows through one large word, e.g. "Corniche" in the hero, or the breather line.
   - Once only, on one word.
   - Keep a readable fallback for `prefers-reduced-motion` and for browsers without support, and keep the accessible text real (not an image).
7. **Calmer landing motion with Framer Motion (`motion/react`).**
   - One slow, staged arrival: the photo settles (slight scale from 1.04 to 1), then the label, the title and the buttons fade up in turn.
   - Gentle spring-based reveals on scroll for prints, with tilt kept: the CSS `translate` reveal is already in place, so prints keep `rotate`.
   - Respect `useReducedMotion`. Nothing bouncy, nothing that loops.
8. **One extra colour, subtly.**
   - A soft sea-glass teal (start around `#6f9a96`; tune it), used only as a blurred wash or glow in one or two places: the hero shade, behind the reviews, or in the footer band.
   - Never on text or buttons. Laterite stays the only accent for UI.

## Also pending

- `DESIGN.md` at the repo root is stale: it still describes the old navy/gold Caslon look. Regenerate it from the current code once the MVP above is approved.
- Header quirk: the brand is a wordmark only; `public/photos/logo.png` appears only in the footer.
- **Owner questions.** Don't guess; ask the user:
  - "Getaway" or "Gateway"
  - the spelling "Dom Francisco"
  - whether air-conditioning is in some units or all
  - the host's name
  - where and when the reviews were posted
  - reply hours
  - a "from" price
  - house rules
  - whether to keep "considered" in the claim about the longest drive-in beach in Asia

## Map of the code

| Path | What |
|---|---|
| `site/app/page.tsx` | Home, in order: hero, welcome collage, house (Spaces), breather, film + places, reviews, drying line, plan band |
| `site/app/{about,stay,gallery,explore,contact}/page.tsx` | Inner pages, each opening with `PageHeader` |
| `site/components/Blocks.tsx` | PageHeader, ReserveButtons, PlanStay, Reviews (`splitLead`), FacilityList, Footer |
| `site/components/Header.tsx` | Header, phone menu, phone dock |
| `site/components/Collage.tsx`, `Photo.tsx` | Tilted, pinned prints and the layouts for 3, 4 or 5 prints |
| `site/components/Spaces.tsx` | Rooms of the house: text plus a three-print collage with a glow |
| `site/components/Hanger.tsx`, `site/lib/line.ts` | Drying line with spring physics |
| `site/components/HeroVideo.tsx`, `Film.tsx` | Hero loop, films shown as prints |
| `site/components/Reveal.tsx` | Scroll fade-in (adds `.is-in`) |
| `site/app/globals.css` | Tokens, type, buttons, reveal |
| `site/styles/site.css` | Everything else, by section |
| `site/content/resort.ts` | All content |
| `reports/`, `research_notes/` | Research on luxury resort sites: structure, galleries, type, motion, video, reviews |
