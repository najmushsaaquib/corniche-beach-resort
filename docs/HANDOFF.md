# Handoff: Corniche Beach Resort redesign

Last updated 2026-11-29 (evening). Read this first, then `PRODUCT.md`, then `reports/Luxury resort website design patterns.md`.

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
  Then open http://localhost:4321. Use `serve`, never `python3 -m http.server`: Python answers `/about` with a permanent redirect to `/about/` (the export has an `about/` folder), and browsers cache that redirect.
- **Review deploy:** resort.najmushsaaquib.com, on Openship (home-vps). Deploy only after the user approves a local preview:
  ```sh
  ssh home-vps '~/.local/bin/openship --local deploy --project proj_J2JGFqqAv-tTI-ot --branch main --env production --watch'
  ```
  The CLI lives on the server, not the laptop. A deploy takes about 3 to 4 minutes, the same
  as najmushsaaquib.com: about a minute of `bun install`, about 30 s of `next build`, and about a minute
  packing the image. It takes about 1.5 minutes longer when the server has to pull the `node:22` image again.
  Production is still on commit `7c639a0`. Everything since is on the branch `redesign-merge` and is not deployed.

## Working rules (from the user, non-negotiable)

1. **Preview on a live port, not screenshots.** The user checks http://localhost:4321 in their browser's phone mode. Don't hand them screenshot file paths; take screenshots only to check your own work. Before starting a preview, stop stale preview servers from earlier sessions.
2. **Commit and push only when asked.** Never deploy without approval.
3. **Reuse before writing.** Look first in the user's repos (`../najmushsaaquib.com`, `../mihrab-ummah`), then in open source (MIT/OFL). If you write something from scratch, say so.
4. **Video.** Don't download, create, render or play video, including headless playback, until the user says yes. When you ask, describe:
   - which clip, and its source and licence
   - which tools you'll use
   - how long it will take and how much CPU
5. **Facts.**
   - Don't invent rates, room counts, timings or the host's name.
   - Guest reviews stay word for word, typos included.
6. **Taste.** The user is visual first.
   - Subtle, calm, warm, premium. Effects in a few places, never everywhere.
   - Phone first: most visitors are on phones.
   - Eloquent, warm, welcoming wording: more meaning in fewer words.
   - Use the screen well: open space, but nothing oversized and nothing crammed.
   - Symmetry where things sit side by side (e.g. the reviews).

## Where the design stands (2026-11-29)

The user saw the Newsreader / paper / laterite "merge pass" (commit `8944198`), found it dull, and asked to go back to the live look (`7c639a0`) and improve on that. That is what's on the branch now.

- **Type:** Bodoni Moda (display) and Jost (text), self-hosted in `site/app/fonts/` (OFL). The user compared five faces on a live picker and chose Bodoni Moda. Headings use the "play": white or dusk roman plus a gold italic turn of phrase (e.g. "Corniche *Beach Resort*").
- **Palette (`site/app/globals.css`):**

  | Token | Value |
  |---|---|
  | sand | `#f3e9d8` |
  | sand-deep | `#e9dbc3` |
  | shell | `#fbf6ee` |
  | dusk (warm chocolate) | `#33241c` |
  | gold | `#b8955a` |
  | gold-text | `#6e5020` |
  | gold-light | `#e2c48f` |
  | navy (logo only) | `#18203a` |

- **Grain:** a faint tint only where sand belongs. The `.grain` class and `public/textures/grain-soft.svg` are used on:
  - the Muzhappilangad beach section on Explore
  - the beaches section on Home (`.prime`)
  - the closing band (`.reserve`)

  Films also keep a light film grain over the picture. The grain was removed everywhere else; the user dislikes it all over.
- **Header:** the logo and name at the top. A frosted pane (on `::before`) fades in on scroll, with a soft layered shadow. Keep `-webkit-backdrop-filter` written before `backdrop-filter`, or the compiler drops the unprefixed one.
- **Phone menu (`components/Menu.tsx`):** three distinct layers:
  - **Top:** the bar, on lighter shell with a gold hairline.
  - **Middle:** a welcome line, the pages in large Bodoni, and the house at dusk as a pinned print.
  - **Bottom:** the address on a sand-deep band.

  The current page is gold italic with a gold dot and underline; the other pages are in full ink. Pathnames are normalised so `/about` and `/about/` both match.
- **Dock:** WhatsApp and Call sit at the very bottom on phones, after the hero and while the menu is open.
- **Hero (phones):** "Ask about dates" and a square Call button share one row. Below them, a trimmed glass table holds four short facts (`QUICK_FACTS[].short`).
- **Room tabs (`components/RoomTour.tsx`):**
  - Paper tiles with weight and layered shadows; the chosen tab is dusk with a gold rule.
  - The row's edges fade on phones wherever there's more to scroll.
  - Animated icons (`components/TourIcon.tsx`): the bed is made, the pot lid lifts, the sofa assembles, the trees sway. Ported from lucide-animated (MIT); they play when a tab is chosen or hovered.
- **Drying line on phones (`components/DryingLine.tsx`, `lib/line.ts`):**
  - Below 900px, `Hanger.tsx` swaps each print group for a spring-physics line.
  - The strip drags and coasts, then settles with one print whole in the centre. Its neighbours peek in, slightly smaller and lighter, and the strip's edges fade (no blur).
  - Each print swings on its own spring. Desktop keeps the live grids.
- **Reviews:** three columns sharing rows (subgrid), so the leads, the texts and the names line up.
- **Footer:** compact, on dusk.
  - Three small prints across the top edge.
  - One row: brand, Find us, Talk to us, pages.
  - The current page is lit with a gold dot and underline (`components/FooterNav.tsx`).
- **Wording:** "Plan your stay" (header, Contact), "Ask about dates" / "Call …", and "We'd love to *welcome you*" on the closing band. The WhatsApp message opens with blank lines for Dates and Number of guests.
- **Taps:** no blue tap highlight; focus rings show for the keyboard only. A tap on a link to the current page glides to the top (`components/BackToTop.tsx`).

## Next session: do these in order

### 1. Tap to enlarge: a proper photo viewer (phone first)

- **Scope:** tap any photo to see it big: the drying-line prints first, then collages, the gallery grid, the room tour, Explore and the footer prints.
- **Gestures:** swipe between photos, pinch-zoom, swipe down or Esc to close, keyboard, focus trap, captions (the photo's label, plus its credit when it has one).
- **Images:** serve the largest file for each photo (`photoSource(id).srcSet`).
- **Reuse a proven library:** PhotoSwipe v5 (MIT, best phone gestures) or yet-another-react-lightbox (MIT). Don't write one.
- **Style it in the site's language:**
  - a dusk backdrop
  - the photo in a thin white print border
  - the label in Bodoni italic
  - gold-light controls
  - calm fades, with reduced motion respected
- **Taps vs drags:** a tap opens the viewer; a drag must still move the line without opening it.

### 2. Sharper films, with a light fallback for weaker phones (ask first: rule 4)

- **Current files (`site/public/video/`):**
  - `hero-1600.mp4` (3.4 MB) and `hero-960.mp4` (1.3 MB), from `reference/videos/cbr.mp4`: a 1080p, 15 s drone shot of waves.
  - `sea-to-door.mp4` and `balcony.mp4` (about 1 MB each), from 360p originals in `reference/videos/`.
- **The user's ask:** sharper, HD versions that stay close to today's footage, without heavy pages.
- **Realistic answer:**
  - The hero comes from a 1080p source, so a better encode can sharpen it: H.264 plus AV1 or WebM at 1080p and 720p.
  - The two 360p resort films can't truly become HD. Upscaling only softens them. Options:
    - get the owners' original files
    - find free-licence (Pexels or Coverr) HD clips of similar scenes, as sea texture only, never claimed as the resort
    - AI upscaling, with honest caveats
- **Delivery:**
  - pick a file by screen and connection (`matchMedia`, `navigator.connection.saveData` / `effectiveType`)
  - keep a poster image
  - pause off-screen
  - reduced motion and Save-Data get the still image
- **Before downloading or encoding anything,** tell the user the clips, licences, tools (ffmpeg), time and CPU, and wait for a yes.
- **Open question for the user:** "green everywhere" on the live site most likely means the teal cast of the hero sea film. Confirm, and grade the new encode warmer if so.

### 3. The rest of the original list

1. Knockout text: the sea showing through one big word ("Corniche"), once only, with a readable fallback.
2. A calm, staged landing animation with `motion/react`; reduced motion respected.
3. One soft sea-glass teal (start around `#6f9a96`), used only as a blurred wash in one or two places. Never on text or buttons.

## Also pending

- `DESIGN.md` at the repo root is stale. Regenerate it from the code once the user approves the look.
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
- Check that production serves `/about` without redirecting to `/about/`.

## Map of the code

| Path | What |
|---|---|
| `site/app/page.tsx` | Home: hero (film, facts), at a glance, room tour, from the surf / around the resort, reviews, a look around, closing band |
| `site/app/{about,stay,gallery,explore,contact}/page.tsx` | Inner pages, each opening with `PageHeader` |
| `site/components/Blocks.tsx` | PageHeader, ReserveButtons, ReserveBand, QuickFacts, Reviews, FacilityList, Footer |
| `site/components/Header.tsx`, `Menu.tsx` | Header, phone menu, dock |
| `site/components/FooterNav.tsx`, `BackToTop.tsx` | Footer pages with the current one lit; same-page link → top |
| `site/components/RoomTour.tsx`, `TourIcon.tsx` | Room tabs and their animated icons |
| `site/components/Hanger.tsx`, `DryingLine.tsx`, `site/lib/line.ts` | Print groups: desktop layouts, phone drying line with spring physics |
| `site/components/Collage.tsx`, `Photo.tsx` | Tilted, pinned prints |
| `site/components/HeroVideo.tsx`, `Film.tsx`, `MotionToggle.tsx` | Hero loop, films shown as prints |
| `site/app/globals.css` | Tokens, type, buttons, glass |
| `site/styles/site.css` | Everything else, by section |
| `site/content/resort.ts` | All content |
| `reports/`, `research_notes/` | Research on luxury resort sites |
