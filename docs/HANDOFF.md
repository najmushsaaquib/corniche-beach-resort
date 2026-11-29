# Handoff: Corniche Beach Resort redesign

Last updated 2026-11-29 (late evening, session 3). Read this first, then `PRODUCT.md`, then `reports/Luxury resort website design patterns.md`.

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

- **Type:** Playfair Display (display, chosen 2026-11-29 for readability; it replaced Bodoni Moda) and Jost (text), self-hosted in `site/app/fonts/` (OFL). Headings use the "play": white or dusk roman plus a gold italic turn of phrase (e.g. "Corniche *Beach Resort*").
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

## Done on 2026-11-29 (session 2)

Committed and deployed (`main` at `e83c811`, live on resort.najmushsaaquib.com):
- **Photo viewer:** PhotoSwipe v5 (`components/PhotoViewer.tsx`, `lib/viewer.ts`). Every print and plain photo
  is a link to its largest file. A drag on a drying line never opens the viewer. Play-through with a gold
  ring, + turns to − when zoomed, bottom arrows on phones, captions with credits.
- **Hero film, the resort's own `cbr.mp4`:** half speed (60 fps source), a tall cut for upright phones,
  1080p and 720p, picked by `lib/film.ts`. Save-Data, 2G and reduced motion get the still.
- **Wave menu icon; hero order on phones:** title, line, facts table, then the buttons at the very bottom.
- **The dock (WhatsApp/Call bar):** rises once past the hero after a random 5 to 7 s, then stays; it steps
  aside only while the hero's own buttons are on screen (`lib/dock.ts`).

Done but NOT committed (in the working tree; the gates pass):
- **Heading font is now Playfair Display** (the user's final choice; Bodoni removed). Self-hosted in `app/fonts/`.
- **Share cards:** `lib/meta.ts` (`pageMeta`, `SITE_URL`, `OG_VERSION`). `bun run og` draws
  `public/og/corniche.jpg` with `scripts/generate-og.mjs` (ported from najmushsaaquib.com, resvg plus TTFs
  in `scripts/fonts/`).
- **Hero facts table:** richer glass (`.hero .facts.glass`).
- **Menu waves:** three different "tide" lines that wash out to the right and roll back in from the left.
- **Hero veil:** lighter, shading only behind the words, plus a soft text shadow on the hero and the header.
- **`lib/film.ts`:** AV1, then HEVC (Safari and iPhone), then H.264, plus an optional 1440p tier for large
  sharp screens.
- **TEMPORARY comparison switches in `HeroVideo.tsx`:** `?hero=b`, `?hero=c` (with `&lite=1`), `?hero=4k`
  and `?veil=0`. They load the comparison sets `hero-b-*`, `hero-c-*` and `hero-cl-*` in `public/video/`
  (about 290 MB, untracked). **Never commit those sets.** Keep only the final choice and delete the rest
  along with the switches.

Raw 4K stock downloads (Pexels licence, no credit needed), plus every encode script used, are kept in
`.cache/stock/` (git-ignored):
- `pexels-4782594-jess-loiterton-4k.mp4`: 3840×2160, 29.97 fps, 16.9 s, static overhead, clear turquoise water
  meeting sand. This is set "b".
- `pexels-6775423-ben-mack-4k-portrait.mp4`: 2160×3840, 23.98 fps, 15.9 s, overhead, camera drifting, lots of
  foam. This is set "c": turned a quarter turn for wide screens, as filmed for phones.

What the user learned comparing them:
- Quality comes from bitrate and size, not the source alone. Capping 1080p at about 1 Mbps smeared the foam;
  the untouched 4K with no veil looked top-notch.
- Foam-heavy footage is very heavy: clip c's light version is still about 5 MB for a phone.

## Done on 2026-11-29 (session 3), NOT committed (the gates pass)

- **Hero film, final:** set b only (Pexels 4782594, Jess Loiterton, 4K), flipped so the sea is behind
  the words, at 0.8x. A 13 s loop: frames 0..312 of the slowed clip, chosen by searching every start
  and length for the closest surf match; the last 4 s dissolve into the first with smoothstep easing.
  Files are the plain `hero-*` names (they replace the old `cbr.mp4` cuts): AV1 (SVT preset 5, crf
  30), HEVC and H.264 on the Mac's video chip, at 1440/1080/720 plus a 1080x1920 tall cut. SSIM about
  0.973 against the lossless cut. Script: `.cache/stock/encode-bloop.sh`. About 1.5 min on 4 threads.
- **What the user rejected, so don't retry:** a pan baked into a static clip (out and back gives the
  loop away); an edge-blended tile slid sideways on a canvas (didn't look real); real drone pans
  (Pexels 16761947 curves at both ends; 11203150 is only 1080p and greener). Sand at the foot (v2)
  was dropped.
- **The hero's foot (`components/Shore.tsx`):** the first screen ends with the buttons; just below
  the fold the sea ends in an SVG surf edge (noise-roughened foam lace that laps gently), then sand,
  a sea star and crab holes at the top of the glance section, with a faint grain there only.
- **Hero facts table and closing band:** frosted glass, as on the live site: a light see-through
  tint, `blur(36px)` and a backdrop `brightness(0.62–0.72)` that dims what's behind, white text at
  weight 500, gold-light icons and italic. The user rejected solid white panes ("looks bogus").
  On phones every fact fits one line down to 375 px. The closing band's wash is brighter and more
  golden.
- **Home, Around the resort:** the beach photo is mounted like the prints beside it.
- **README:** rewritten with screenshots in `docs/screenshots/`.
- **Video work rule from the user:** never tie up all 8 cores for long. Use the video chip for HEVC
  and H.264, a faster SVT preset with `lp=4`, and keep encodes to a few minutes.
- `.cache/stock/work*` holds temporary 4K masters and lossless cuts (several GB); the user hasn't
  yet said whether to delete them. The raw clips and scripts stay.

## Next session: do these in order

### 1. The hero film: DONE in session 3 (not committed)
See "Done on 2026-11-29 (session 3)" below.

### 2. Commit once the user approves the look
Commit the uncommitted work above. The comparison sets and switches are already gone.
- Bump `OG_VERSION` if the card is redrawn.
- The user deploys: `ssh home-vps '~/.local/bin/openship --local deploy --project proj_J2JGFqqAv-tTI-ot --branch main --env production --watch'`.
  Push `main` first (fast-forward from `redesign-merge`).
- After the deploy, check the share card in WhatsApp; WhatsApp caches cards.

### 3. The rest of the original list
1. Knockout text: the sea showing through one big word ("Corniche"), once only, with a readable fallback.
2. A calm, staged landing animation with `motion/react`; reduced motion respected.
3. One soft sea-glass teal (start around `#6f9a96`), used only as a blurred wash in one or two places. Never on
   text or buttons. (The user said to forget the "green everywhere" question.)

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
