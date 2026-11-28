# Corniche Beach Resort: website redesign

A private redesign of [cornichebeachresort.com](https://cornichebeachresort.com/), built to show the owners.

## The current site
- WordPress 7.1.5, Avada theme, Slider Revolution 6.6.3
- One long page: hero slider, gallery and contact. The tagline is "A Sea Side Gateway – Experience Tranquility".

## Goal
Make it more beautiful and rich: better photos, typography and story. Keep the content and contact details the owners already use.

## Layout
- `reference/`: a snapshot of the current site (copy, photos) to build from
- `site/`: the new design. A Next.js static site with six pages in the "quiet coastal luxury" direction (`cd site && bun install && bun dev`)

## Working on the site
- `bun run dev` serves it locally; `bun run build` writes the static site to `site/out/`.
- Before calling a change done, run `bun run lint && bun run type-check && bun run test && bun run build`.
- Photos: the sources live in `reference/`. Run `bun run photos` to regenerate `site/public/photos/` and `site/content/photo-sizes.json`. The web videos in `site/public/video/` were made with ffmpeg from `reference/videos/`.
- All copy and facts live in `site/content/resort.ts`. A second visual direction can reuse that file as it is.
