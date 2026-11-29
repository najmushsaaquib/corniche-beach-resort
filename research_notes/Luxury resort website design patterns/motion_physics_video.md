# Motion, physics galleries and video on luxury hospitality sites

Researched 2026-11-28. Package versions and licences come from `npm view` on that date. Gzip sizes come from the bundlephobia API (`https://bundlephobia.com/api/size?package=<name>`) unless stated otherwise. Live sites were checked with a plain `curl` of the homepage HTML, grepping for library names and video URLs. That only shows what is in the server HTML, not what is loaded later by JS bundles.

Context in this repo: `site/public/video/` already has `hero-960.mp4` (1.31 MB), `hero-1600.mp4` (3.45 MB), `sea-to-door.mp4` (1.16 MB) and `balcony.mp4` (1.04 MB). The raw reference `reference/videos/cbr.mp4` is 9.7 MB.

## (a) What motion luxury resort sites use, and how restrained it is

### Takeaway
The big brands are technically conservative. They run on CMS stacks (Drupal for Aman, WordPress for Soneva, Nuxt for Belmond, Adobe AEM for Rosewood) and use ordinary carousels plus muted looping video, not heavy WebGL or scroll-jacking. Soneva is the one that loads Lenis smooth scroll and Barba page transitions. Writers on luxury digital design agree that motion should be slow, controlled and close to invisible.

### Cited Findings
- **Aman (aman.com):** Drupal theme with jQuery and small custom scripts (`card-carousel.js`, `global-nav.js`, `booking-bar.js`). Film is embedded from Vimeo through an oEmbed proxy (`/media/oembed?url=https://vimeo.com/1239878250…`). The server HTML shows no GSAP, Lenis or Swiper. Source: curl of https://www.aman.com, 2026-11-28.
- **Soneva (soneva.com):** WordPress theme `soneva-wp-2022` that loads `lenis.min.js` plus `lenis-snap.min.js` (smooth scroll with snapping), Barba (page transitions), Slick (carousel) and a custom `hero.js`. Source: curl of https://soneva.com, 2026-11-28.
- **Belmond (belmond.com):** Nuxt (Vue) app. The HTML references Barba, Cloudinary, YouTube and a single `.mp4`. Source: curl of https://www.belmond.com, 2026-11-28.
- **Rosewood (rosewoodhotels.com):** Adobe AEM with the Splide carousel (43 references). Video is self-hosted MP4 on their own DAM (`picasso.rosewoodhotelgroup.com`), marked up as `<video muted autoplay loop playsinline preload="none">` inside teasers and carousels. Source: curl of https://www.rosewoodhotels.com/en/default, 2026-11-28.
- **Six Senses and One&Only:** the bot request was blocked (373 bytes back) or failed, so these were not inspected.
- Nucleus, a luxury agency: "Gentle transitions and subtle animation has its place in luxury websites", as long as motion is controlled and precise and never pulls attention from imagery and copy. "Technology should always reinforce the brand narrative, whilst remaining invisible to the user." "Less noise equals more desire." Luxury sites should "slow the user down from the frenetic pace of everyday clicking and scrolling". Shooting "video at 24 frames a second slows things down". Sound only when the user turns it on. — [Nucleus: The architecture of digital luxury](https://www.nucleus.co.uk/opinion/The-Architecture-Of-Digital-Luxury)
- Successful luxury hotel sites use "subtle motion, smooth transitions, and carefully crafted interactions" instead of excessive effects. — [Resident, 2026](https://resident.com/technology-and-digital-resources/2026/06/30/luxury-hotel-website-design-creating-a-premium-digital-experience)
- The Codrops case study on Spain Collection, a luxury villa brand, describes subtle animation with "smooth, controlled motion" to reinforce luxury. The full article returned 403, so its libraries, durations and easings are not confirmed. — [Codrops, Dec 2025](https://tympanus.net/codrops/2025/12/18/spain-collection-evolving-a-luxury-website-into-a-digital-ecosystem/)
- Awwwards hotel winners such as Schlosshotel Kitzbühel are tagged "animation", "scrolling" and "scroll text animation". The listings give tags only, no analysis. — [Awwwards: Schlosshotel Kitzbühel](https://www.awwwards.com/sites/schlosshotel-kitzbuhel); [Awwwards luxury category](https://www.awwwards.com/websites/luxury/)
- Agency case studies on "quiet luxury" sites push calm pacing and meditation-like rhythm. — [Vide Infra: Silver Pinewood](https://videinfra.com/blog/silver-pinewood-website-case-study); [Vide Infra: meditation in luxury real estate](https://videinfra.com/blog/meditation-in-luxury-real-estate-website-design)

### Inferences
- Lenis is the one "premium feel" library a flagship brand ships (Soneva). It is small, MIT-licensed and about 6 kB gzipped (see section b). For a small static site, Lenis is optional. Native scroll plus CSS `scroll-behavior` is the safer default, because smooth-scroll libraries can fight iOS momentum scrolling and assistive technology.
- The house style that fits the evidence: slow fades with a small upward drift (roughly 8–16 px) on scroll reveal, a gentle image scale on enter (about 1.04 to 1.0), muted loops at a cinematic pace, and no bouncy springs on content. Save spring physics for the one deliberate, touch-driven moment: the pegged prints.
- None of the brand sites inspected rely on clip-path wipes or page transitions in their server HTML, except Soneva and Belmond through Barba. Treat page transitions as optional polish, not something the category expects.

### Gaps
- No primary source gave concrete durations or easing curves for these brands. Measuring them would need a real browser, DevTools and their minified JS. As a working assumption only, not sourced: 600–1200 ms with ease-out curves such as `cubic-bezier(0.22, 1, 0.36, 1)`, which is common in agency builds.
- Six Senses and One&Only were not inspected (bot blocking).
- The Spain Collection Codrops article could not be read (403).

## (b) Physics-based "prints pegged on a line" gallery: references and libraries

### Takeaway
No canonical open-source "clothesline polaroid" component exists. The closest match is an MIT-licensed React component on 21st.dev, "Hanging Polaroid Image Carousel". Its description is exactly the brief: photos pegged to a sagging string that slide as you drag, swing with your speed, then settle. It is keyboard and reduced-motion aware. Its source is only available through the shadcn CLI, so I could not inspect it. The lightest robust build for React 19 and static export is Motion (MIT, peer React ^18 || ^19): a draggable strip, with each print's `rotate` driven by a spring that follows the strip's drag velocity, and an SVG sagging line. A full rope simulation (Verlet or Matter.js) is possible but is overkill for the "subtle" brief.

### Cited Findings
**Reference implementations and demos**
- "Hanging Polaroid Image Carousel" by Kedhareswer Naidu, **MIT**: "instant photos pegged to a sagging string that slide along it as you drag and swing on their pegs with your speed, then settle". Click, arrow-key and keyboard navigation, autoplay, theme-aware, reduced-motion aware. Source arrives through the shadcn CLI (needs a 21st API key). — [21st.dev](https://21st.dev/@kedhareswer/components/polaroid-line-carousel.md)
- "GSAP Draggable Rope": a grab-and-drag pendulum that swings with GSAP physics. — [21st.dev](https://21st.dev/@isaiahbjork/components/gsap-draggable-rope)
- Framer marketplace components (commercial and Framer-only, but useful as feel references): "Clothesline Gallery" hangs photos on a sagging line with clip pins. "Polaroid Image Rail" has drag-to-scroll with elastic physics and swing. Also "Hanging Card", "Polaroid Drag" and "Polaroid Image Chime". — [Clothesline Gallery](https://www.framer.com/community/marketplace/components/clothesline-gallery/); [Polaroid Image Rail](https://www.framer.com/community/marketplace/components/polaroid-image-rail/); [Hanging Card](https://www.framer.com/marketplace/components/hanging-card/)
- Verlet rope references: "Simple Rope Verlet Physics" gist by shshaw, and a CodePen tug-the-string demo. — [gist](https://gist.github.com/shshaw/6db07c4c1dfc6f1b6269d3d75a63ac98); [CodePen](https://codepen.io/Chathura-Jayasanka/pen/bNwxXYg)
- Verlet rope algorithm write-up. Points store `position` and `prevPosition`, so velocity is implied. Gravity is applied once per frame. Then a constraint loop runs `ITERATION_COUNT` times, moving each unlocked point back to rest length from the segment midpoint. "A good iteration count is 3". Friction blends prevPosition toward position. `locked` points act as pins. — [explosion-scratch: rope simulation](https://explosion-scratch.github.io/blog/rope-simulation)
- Elastic rope with obstacle collision (2025 write-up). — [sven-hoek](https://sven-hoek.github.io/blog/2025/04/13/rope.html)
- A canvas "ropeCanvas" plus photo-list CodePen, which may be rope and photos, not verified. A CSS-only swinging polaroid that rotates ±3° in a 1 s ease-in-out alternate (the "cheap" baseline the owner rejected). — [yongtaozheng pen](https://codepen.io/yongtaozheng/pen/xbRxmXj); [ChrisMla pen](https://codepen.io/ChrisMla/pen/jWMLWY)
- Codrops has related physics tutorials, such as a 3D cloth with Cannon.js and Three.js, but no hanging-cards demo turned up. — [Codrops cloth](https://tympanus.net/codrops/2020/02/11/how-to-create-a-physics-based-3d-cloth-with-cannon-js-and-three-js/)

**Libraries (npm on 2026-11-28; gzip from bundlephobia)**

| Package | Version | Licence | React 19 | Gzip (full) |
|---|---|---|---|---|
| `motion` (Motion for React; `framer-motion` is the same version) | 14.14.0 | MIT | peer `^18 \|\| ^19` | 64.3 kB full package. Docs give about 43 kB for the `motion` component, or about 5 kB with `m` + `LazyMotion`, plus 24 kB `domAnimation` or 38 kB `domMax` (drag needs `domMax`) |
| `@react-spring/web` | 10.1.2 | MIT | peer includes `^19` | 20.3 kB |
| `@use-gesture/react` | 10.3.1 | MIT | peer `>=16.8` | 8.9 kB |
| `embla-carousel-react` | 8.6.0 | MIT | peer includes `^19` | 7.3 kB |
| `keen-slider` | 6.8.6 | MIT | n/a (vanilla + hooks) | not measured |
| `swiper` | 14.5.0 | MIT | n/a | not measured |
| `matter-js` | 0.20.0 | MIT | n/a (vanilla) | 25.9 kB |
| `lenis` | 1.3.29 | MIT | peer `>=17` | 6.1 kB |
| `gsap` | 3.15.1 | GSAP Standard "no charge" licence (not OSI) | n/a | not measured |

- Motion bundle sizes: `motion` component about 43 kB. `m` + `LazyMotion` just over 5 kB initial, plus `domAnimation` 24 kB (animations, variants, exit, tap/hover/focus) or `domMax` 38 kB (adds pan/drag and layout). `useAnimate` mini is 3.3 kB (WAAPI only), hybrid 23 kB. — [Motion: reduce bundle size](https://motion.dev/docs/react-reduce-bundle-size)
- Motion inertia for drag (`dragTransition`): `power` default 0.8, `timeConstant` default 700. Springs take `stiffness`, `damping`, `mass`, `bounce` and `visualDuration`, where `visualDuration` overrides `duration`. The docs summary reported stiffness 1, damping 10, mass 1 and bounce 0.25 as defaults; stiffness 1 conflicts with Motion's long-standing default of 100, so check before relying on it. — [Motion: transitions](https://motion.dev/docs/react-transitions)
- react-spring: a 2025 PR moved the minimum to React 19 for a v11 line (v11.0.0-beta.0 seen), but the current stable 10.1.2 already lists React 19 in its peer range. — [react-spring PR #2368 mirror](https://kelaenderkoe.pages.dev/javascript-https-github.com/pmndrs/react-spring/pull/2368); [newreleases v10.1.2](https://newreleases.io/project/github/pmndrs/react-spring/release/v10.1.2)

### Inferences
- **Recommended build (subtle and real physics).** Use `motion`: one `motion.div` strip with `drag="x"`, `dragConstraints`, and a `dragTransition` to snap to the nearest print (`modifyTarget`). Read `useVelocity(x)` and map it through `useTransform` into a target tilt, clamped to about ±6–8°. Feed that into `useSpring` (heavily damped, for example damping ≈ 12–20 with mass ≈ 0.6–1), so each print lags, sways and settles in about 1 s. Give each print a slightly different mass or stiffness so they don't move in lockstep. That variation is what keeps it from looking cheap.
- Draw the line as an SVG quadratic path whose control-point sag deepens slightly with velocity. It costs no physics engine, still reads as physical, and pegs stay attached by positioning prints along the curve.
- If the owner wants a truly simulated string, a hand-written Verlet rope (about 60 lines, 3 iterations, roughly 12–20 points, pinned at both ends) running in `requestAnimationFrame` on one canvas or SVG is lighter and more controllable than Matter.js (26 kB). Stop the loop when energy falls below a threshold so it doesn't drain batteries.
- Embla Carousel (7 kB) plus a separate spring for tilt is a sound alternative. Embla supplies accessible snapping and scroll physics, and Motion or react-spring only supplies the sway.
- All these libraries are client-only. In a Next.js static export they need `"use client"` components. Nothing needs a server, so all are compatible with `output: 'export'`.
- Avoid GSAP if licence purity matters. Its licence is free but not MIT/OSI.

### Accessibility
- Motion `MotionConfig reducedMotion="user"` turns off transform and layout animations automatically and keeps opacity and colour. `useReducedMotion()` returns a boolean for custom logic, for example swapping swing for a fade or disabling video autoplay. — [Motion: accessibility](https://motion.dev/docs/react-accessibility)
- WAI-ARIA APG carousel pattern:
  - Container is `region` or `group` with `aria-roledescription="carousel"` and a label that doesn't repeat "carousel".
  - Each slide is `group` with `aria-roledescription="slide"`.
  - Previous and next controls are real buttons that don't move focus.
  - If it autoplays: a start/stop button placed first in tab order, whose label changes ("Stop slide rotation"); rotation stops on keyboard focus or hover and doesn't resume unless the user restarts it.
  - Optional `aria-live="polite"` when not rotating (`off` while rotating).
  
  Source: [W3C APG: Carousel](https://www.w3.org/WAI/ARIA/apg/patterns/carousel/)
- Inference: with reduced motion on, keep the strip draggable and snapping (it's user-driven) but set tilt to 0. Don't autoplay the gallery. Give arrow-key support on the focused strip, plus visible previous/next buttons for screen-reader and switch users.

### Gaps
- Could not read the 21st.dev polaroid component source (it needs the CLI and an API key), so its spring values are unknown.
- No Codrops demo specifically of hanging cards or pendulum-on-scroll-velocity was found.
- No measured gzip for Keen Slider, Swiper or GSAP.

## (c) Video presentation: hero loops, encoding, hosting

### Takeaway
For a tiny site, self-hosted, short (about 8–15 s), muted, audio-stripped MP4 loops with a poster are what Rosewood does, and they suit a static export. Add an AV1 or VP9 WebM source first for smaller files, lazy-load off-screen loops, and keep each mobile file around or under 1–1.5 MB. HLS (Mux, Cloudflare Stream, Bunny) only pays off for longer films, such as a 1–3 minute "tour", or if traffic grows. Bunny Stream is the cheapest and simplest of the three. Vimeo works the Aman way for full films. YouTube embeds hurt performance unless placed behind a facade.

### Cited Findings
- **Markup:** `autoplay muted loop playsinline`, with WebM (AV1/VP9) listed first and MP4 (H.264) second, because the browser takes the first source it supports. Strip audio with `ffmpeg -i in.mov -an out.webm`. Tune size with `-crf`. — [web.dev: Video performance](https://web.dev/learn/performance/video-performance)
- **Poster and LCP:** the first video frame can be the LCP element, so provide a poster. If the poster is the LCP, preload it with `<link rel="preload" as="image" fetchpriority="high">`; otherwise don't. Autoplay videos download immediately even off-screen. Pair a poster with IntersectionObserver to defer them. Use `preload="none"` for user-started video. — [web.dev](https://web.dev/learn/performance/video-performance)
- **Native lazy loading:** `loading="lazy"` on a muted autoplay video defers download and playback until it is near the viewport. Omit `loading` on the hero so it loads right away. — [Chrome: lazy-load video and audio](https://developer.chrome.com/docs/modern-web-guidance/guides/performance/lazy-load-video-and-audio.md.txt)
- **YouTube:** embeds can block the main thread for more than 1.7 s at the median, which hurts INP. Use a click-to-load facade. — [web.dev](https://web.dev/learn/performance/video-performance)
- **Mux guidance for a 10 s background loop:**
  - Sizes: GIF 4–8 MB (don't use), self-hosted 1080p MP4 8–15 MB, HLS low rendition 400–800 KB, HLS high rendition 2–4 MB.
  - Their examples cap at `max-resolution="720p"`.
  - IntersectionObserver with about 200 px `rootMargin`, plus `preload="none"` or `"metadata"`.
  - Match the container background to the video's dominant colour to avoid a flash.
  - Show the poster instead of video for reduced motion, data saver, or failed autoplay.
  - Chrome needs a JS HLS library to play `.m3u8`.
  
  Mux is a vendor, so its HLS advocacy is commercial. — [Mux: background video and HLS](https://www.mux.com/articles/add-background-video-website-hls-performance)
- **Rosewood's real self-hosted MP4 sizes (HEAD content-length, 2026-11-28):**
  - Typical web clips: 0.84 MB (an H.265-named file), 2.56 MB, 2.79 MB, 3.45 MB.
  - One 11.1 MB clip.
  - One 93 MB "WebClip", a long film, not a loop.
  
  All on `picasso.rosewoodhotelgroup.com`, using `preload="none"` on carousel videos. Source: curl of https://www.rosewoodhotels.com/en/default.
- **Aman** hosts films on Vimeo through an oEmbed proxy. Source: curl of https://www.aman.com.
- **Frame rate:** 24 fps "slows things down", which suits luxury pacing. — [Nucleus](https://www.nucleus.co.uk/opinion/The-Architecture-Of-Digital-Luxury)
- **Narrow screens:** one guide suggests showing a poster instead of video on narrow viewports. This is a secondary source. — [ProfileTree](https://profiletree.com/background-videos/)

**Hosting costs**
- **Cloudflare Stream:** $5 per 1,000 minutes stored per month (prepaid, counted by duration). $1 per 1,000 minutes delivered. Ingress and encoding "always free". No egress fees. — [Cloudflare Stream pricing](https://developers.cloudflare.com/stream/pricing/)
- **Bunny Stream:** storage from $0.01/GB, CDN delivery from $0.005/GB. Free encoding and free player. $1/month minimum. Example: 300 GB stored plus 50 GB traffic is about $3.25–4.50/month. Regional (India) rates were not shown. — [Bunny Stream pricing](https://bunny.net/pricing/stream/). A third-party page quotes $0.002/GB delivery, which conflicts with the official page. — [echai](https://echai.ventures/startingup/r/bunny-stream-pricing--t5-su-tools-web-c018)
- **Mux:** no vendor price page was read. Third-party figures conflict: about $0.0024/min storage, about $0.0008/min delivery, and roughly 100K free delivery minutes a month according to one source. Mux's own article says no credit card is needed to start. — [devtoolpicks](https://devtoolpicks.com/blog/best-mux-alternatives-indie-hackers-2026); [Mux article](https://www.mux.com/articles/add-background-video-website-hls-performance)
- One blog cost comparison (50K stored minutes, 500K delivered minutes) puts Bunny at about $114, Mux about $440 and Cloudflare about $750. This is unofficial. — [apicostcalc](https://apicostcalc.com/mux-vs-cloudflare-stream-vs-bunny-stream-cost-calculator.html); [pkgpulse](https://www.pkgpulse.com/guides/mux-vs-cloudflare-stream-vs-bunny-stream-video-cdn-2026)

### Inferences
- **Recommended for this site:**
  - **Hero:** 8–12 s, no audio, 24 or 25 fps, seamless loop.
  - **Two widths:** about 960 px for mobile and about 1600–1920 px for desktop. The repo already does 960 and 1600.
  - **Encodes:**
    - AV1 WebM: `libsvtav1`, CRF about 35–40.
    - H.264 MP4 fallback: `libx264 -crf 26–28 -preset slow -profile:v high -pix_fmt yuv420p -movflags +faststart -an`.
  - **Size targets:** mobile at or under about 1–1.5 MB, desktop at or under about 3–4 MB. The current `hero-960.mp4` (1.3 MB) and `hero-1600.mp4` (3.45 MB) already sit in that range, matching Rosewood's typical clip sizes.
  - **4K:** not worth it for a background loop. The CRF numbers are common practice, not taken from the sources above, so verify them by eye.
  - **Poster:** an AVIF or WebP still of the first frame, preloaded with high priority as the likely LCP. The container background is set to the dominant sand or sea colour.
  - **Off-screen loops:** `preload="none"` plus IntersectionObserver (or `loading="lazy"`), and pause when off-screen.
  - **Reduced motion and data saver:** poster only, with a play button.
- Choose by `<source media>` or by JS on `matchMedia('(max-width: 768px)')`. The `media` attribute on `<source>` inside `<video>` has returned to modern browsers, but check the support matrix before relying on it.
- **For a longer "walk-through" film (1–3 min, with sound, user-started):** use Bunny Stream (about $1/month minimum, HLS, free encoding) or a Vimeo embed behind a facade. Mux and Cloudflare cost more than a tiny site needs. YouTube only behind a facade (lite-youtube style), and it brings related-video branding that clashes with luxury.
- HLS for a sub-15 s background loop adds a JS player (hls.js) for Chrome. For a site this small that complexity outweighs the bytes saved, so stick with progressive MP4/WebM loops served from the static host or CDN.

### Gaps
- Exact bitrates, codecs and durations of Aman, Soneva and Belmond hero films were not measured. Probing the files with ffprobe was avoided under the user's no-downloading-video rule, so only HEAD sizes were taken.
- The official Mux pricing page was not read, and its numbers are unverified.
- Bunny's regional delivery rate for India/Asia is not on the public page.
