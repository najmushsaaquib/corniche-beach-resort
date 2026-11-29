# Typography, colour and texture on luxury and boutique resort websites

Method note: on 28 Nov 2026 the homepages of aman.com, soneva.com, belmond.com, rosewoodhotels.com, cghearth.com, evolveback.com and mrandmrssmith.com were fetched with curl along with up to 8 linked stylesheets each, then searched for `@font-face`, `font-family`, CSS custom properties, hex colours and grain/noise/paper/texture assets. **"Confirmed (CSS)"** below means the value was read from those files. sixsenses.com and tajhotels.com returned Akamai "Access Denied", plumguide.com returned a Cloudflare challenge, and oneandonlyresorts.com and thepostcardhotel.com returned nothing. Those sites rely on secondary sources (Fonts In Use, brand write-ups) and are marked **"Secondary"**. Anything marked **"Inferred"** is my own judgement. Hex counts are how often a value appears in the HTML plus CSS: they show which colours dominate, not exact pixel area.

## Which fonts do the leading luxury hospitality sites use for headings and body?

### Takeaway
Almost every brand uses a **licensed serif for display plus a quiet sans for UI and body**. The serifs are mostly contemporary text-style or old-style faces (Lyon, Sebenta, Signifier, Caslon, Canto, Domaine), not high-contrast didones. Rosewood (Austin) is the one clear high-contrast exception, and it sets that face in Light 300. The sans faces are humanist or geometric workhorses (Whitney, Gotham, Circular, Scto Grotesk, Avenir Next, Halyard, Roboto).

### Cited Findings
- **Aman, Confirmed (CSS):** `@font-face` declares "Lyon Display Web", "Lyon Text Web", "Lyon", "WhitneySSm", "WhitneyBook", "SuisseBP", "Beausite", "Classic Roman", "Calligraph810", "Janu Sans" (the last for the Janu sub-brand), "Spectral" and Noto Serif JP/SC. The main UI stack is `font-family: WhitneySSm, Lyon Display Web, Times New Roman, serif` (12 occurrences: nav, destination menu, CTAs). Fonts are served from cloud.typography.com (Hoefler&Co, which makes Whitney). — [aman.com](https://www.aman.com/)
- **Aman headings, Confirmed (CSS):** `h1–h6 { letter-spacing: 0.0357rem; font-weight: 400 }` and `h1/h2 font-size: 2.22rem` (1.722rem at smaller breakpoints). Headings are regular weight with almost no tracking and modest size. Nav sub-links are `.7rem; text-transform: uppercase; letter-spacing: 0`, and other small uppercase labels use `letter-spacing: 0.1428rem` (about 2.3px). The menu body is `.925rem; letter-spacing: .3px`. — [aman.com](https://www.aman.com/)
- **Aman, Inferred:** the heading serif is most likely Lyon Display (Commercial Type, Kai Bernau), with Whitney (H&Co) as the UI sans. The family names are confirmed, but which selector maps to `h1` was not isolated.
- **Belmond, Confirmed (CSS):** `--font-serif: Sebenta, serif` (weights 300/400/500 self-hosted) and `--font-sans: "Gotham ScreenSmart", sans-serif` (GothamSSm Light/Book/Medium plus italics). The serif is used for `.cm-rich-text h2`, `h3`, story body text (`.text-body-stories`) and table headers in medium weight. — [belmond.com](https://www.belmond.com/)
- **Rosewood, Confirmed (CSS):** the primary face is "Austin Light Web" plus "Austin Light Web Italic" (427 and 18 declarations). The most common settings are `font-size:1pc(16px); font-weight:300; line-height:1.2pc` (114 occurrences), `font-size:2pc(32px); font-weight:300; letter-spacing:0` (35) and `22px; weight 300` (28). The secondary face is "Engravers Gothic Bold" (286 declarations), used for teaser titles: `font-size:2pc–3pc; font-weight:700; letter-spacing:.3pc (≈4.8px); text-transform:uppercase`. "Swiss 721 Black Condensed" appears 21 times. — [rosewoodhotels.com](https://www.rosewoodhotels.com/en/default)
- **Soneva, Confirmed (font files loaded):** the HTML preloads `Moulin-Light-Web.woff2` and `Scto Grotesk A Regular.woff` from the theme `soneva-wp-2022`. The role of each, Inferred: Moulin Light is the display face and Scto Grotesk A (Schick Toikka) is the text sans. — [soneva.com](https://soneva.com/)
- **Mr & Mrs Smith, Confirmed (CSS):** `--ff-signifier: Signifier` (Klim; regular and italic woff2) and `--ff-circular: Circular` (CircularXX Web Book/Regular/Medium), plus a "high_tide" display font. Signifier headings are `font-weight: regular; font-size: 1.875rem (30px)`. — [mrandmrssmith.com](https://www.mrandmrssmith.com/)
- **CGH Earth (Kerala), Confirmed (CSS):** `font-family: ACaslonPro-Regular` (Adobe Caslon Pro) and `font-family: 'Roboto', sans-serif` on a Bootstrap 3 base. — [cghearth.com](https://www.cghearth.com/)
- **Evolve Back (Karnataka), Confirmed (CSS):** headings and nav use "Jazmin Regular / Light / Medium". Examples: menu headings `14px; weight 100; uppercase; letter-spacing: 2px; color #c8beb2`, and nav `13px; letter-spacing: 1.5px`. **Antic Didone** loads from Google Fonts. The site runs on Simplotel, whose shared `font.css` declares hundreds of faces (Addington, AGaramond, Agatho and others), so most of those are not actually used. — [evolveback.com](https://www.evolveback.com/)
- **Six Senses, Secondary:** the logo and websites use **Canto** (Richard Lipton, Font Bureau/Lipton Letter Design, 2011) in all caps, paired on the websites with **Avenir Next Condensed**. The entry dates from 2020. — [Fonts In Use: Six Senses](https://www.fontsinuse.com/uses/36800/six-senses); [Canto typeface page](https://www.fontsinuse.com/typefaces/8259/canto)
- **Plum Guide, Secondary (2021 entry, artwork c.2020):** **Halyard Display** (Darden Studio) sets nearly all site text, with Book weight for journal body text. **Domaine Display Narrow** (Klim) in Medium sets headings, home titles and drop caps. The logo is based on Romana in all caps. — [Fonts In Use: Plum Guide](https://www.fontsinuse.com/uses/38915/plum-guide)
- **One&Only, Secondary (dated 2014, unverified):** custom **Baskerville OO** and **Alright Sans**, with a cool-grey palette (Cool Gray 11, Cool Gray 1). Pentagram created the brand in 2002. — [brand-genome summary](https://brand-genome.github.io/brands/oneonly-resorts/); [Design Week on Pentagram](https://www.designweek.co.uk/issues/17-january-2008/pentagram-and-all-of-us-collaborate-on-resort-rebrand/)
- **Taj:** no source names the typeface. IHCL relaunched tajhotels.com in May 2024 for "rich tonality" and "immersive" design. — [IHCL press release](https://www.ihcltata.com/press-room/ihcl-unveils-new-taj-website-to-enhance-guest-experience)
- **The Postcard Hotel:** no source names the typeface. The identity was made by the agency Propaganda (Mohamed Rizwan). — [Hospitality Net](https://hospitalitynet.org/news/4091337.html)

### Inferences
- The default pattern is serif display at **regular or light weight (300–400), mixed case, near-zero tracking**, plus a sans for UI. Uppercase with wide tracking is reserved for small labels and nav (Aman about 2.3px, Evolve Back 1.5–2px) or a secondary engraved-caps face (Rosewood Engravers Gothic about 4.8px). Bold serif headings are essentially absent.
- Heading sizes are restrained: Aman h1/h2 are about 2.2rem (about 35px) and Smith headings are 30px. Scale comes from whitespace and photography, not giant type.
- Italic is used as a secondary voice (Rosewood Austin Italic, Smith Signifier Italic, Belmond Gotham italics) for emphasis, not as the main heading style.
- The rejected Bodoni Moda + Jost pairing sits outside this pattern. Only Rosewood uses a high-contrast display serif, and only at Light. Jost (geometric, Futura-like) is closest to Gotham/Avenir, which these brands use only as small UI text.

### Gaps
- Six Senses, Taj, One&Only, The Postcard Hotel and Plum Guide current (2024–26) CSS could not be inspected because their bot protection refused the fetch. Their identifications are second-hand or missing. Plum Guide and Six Senses data are from 2020–21. One&Only's are from 2014.
- Moulin's foundry or designer was not verified.
- Jazmin's foundry was not verified.
- For Aman, which family is bound to `h1` was not isolated.

## How are headings set (serif vs sans, weight, case, tracking, size, italics)?

### Takeaway
Headings are **serif, mixed case, weight 300–400, tracking 0 to about 0.5px, and moderate size (about 30–48px desktop)**. Small uppercase sans or engraved caps with 1.5–5px tracking act as eyebrows, nav and labels. Italic is an accent.

### Cited Findings
- **Aman:** headings weight 400, `letter-spacing: 0.0357rem` (about 0.57px), h1/h2 `2.22rem`. Uppercase labels at `0.1428rem` tracking. — [aman.com](https://www.aman.com/)
- **Rosewood:** Austin Light weight 300 at 16, 22 and 32px with `letter-spacing: 0`. Uppercase Engravers Gothic Bold at 32–48px with `.3pc` tracking for teaser titles. — [rosewoodhotels.com](https://www.rosewoodhotels.com/en/default)
- **Belmond:** Sebenta serif (300/400/500) for h2/h3 and editorial body text, and Gotham for UI. — [belmond.com](https://www.belmond.com/)
- **Mr & Mrs Smith:** Signifier Regular at 30px for headings. — [mrandmrssmith.com](https://www.mrandmrssmith.com/)
- **Evolve Back:** Jazmin weight 100, uppercase, 13–14px, 1.5–2px tracking for nav and menu headings. — [evolveback.com](https://www.evolveback.com/)
- **Plum Guide:** Domaine Display Narrow Medium for headings, mixed case. Halyard all caps only on social slides. — [Fonts In Use](https://www.fontsinuse.com/uses/38915/plum-guide)
- **Six Senses:** Canto in all caps in the logo. — [Fonts In Use](https://www.fontsinuse.com/uses/36800/six-senses)

### Inferences
- A sensible spec for Corniche: h1 about 2.25–3rem in a serif at weight 400 (or 300 if the face has robust hairlines), line-height 1.1–1.2, tracking 0. An eyebrow or label in the sans at 0.7–0.8rem, uppercase, tracking 0.12–0.18em, weight 400–500. Body sans at 16–18px, line-height 1.6.

### Gaps
- Mobile heading sizes were seen only for Aman (1.722rem). Line-heights for most heading selectors were not extracted.

## What free/open alternatives best match each, and which feel warm and calm vs cold/fashion?

### Takeaway
For a warm, calm seaside home the strongest open matches are **low-to-medium contrast old-style or transitional serifs** (Newsreader, Libre Caslon Text, EB Garamond, Spectral, Cormorant Garamond at Medium) paired with **humanist sans** faces (Source Sans 3, Hanken Grotesk, Figtree, Karla). Didone and fashion faces (Bodoni Moda, Playfair Display, Gilda Display, Italiana, Antic Didone) read colder and more editorial. That fits the owner's rejection.

### Cited Findings (licensed original → open alternative; the closeness and warmth judgements are Inferred)
- **Lyon Display/Text (Aman) → [Newsreader](https://fonts.google.com/specimen/Newsreader)** (OFL; optical sizes, 200–800 plus italics) or [Source Serif 4](https://fonts.google.com/specimen/Source+Serif+4) (OFL, has display optical size). Feel: warm, literary, calm.
- **Whitney (Aman) → [Source Sans 3](https://fonts.google.com/specimen/Source+Sans+3)** or [Hanken Grotesk](https://fonts.google.com/specimen/Hanken+Grotesk) (both OFL). Feel: humanist, friendly, quiet.
- **Sebenta (Belmond) → [Spectral](https://fonts.google.com/specimen/Spectral)** (OFL, 200–800; Aman also self-hosts Spectral, confirmed in its `@font-face` list — [aman.com](https://www.aman.com/)) or [Literata](https://fonts.google.com/specimen/Literata). Feel: soft, low contrast, warm.
- **Gotham (Belmond) → [Montserrat](https://fonts.google.com/specimen/Montserrat)** (closest, but geometric and cool) or [Figtree](https://fonts.google.com/specimen/Figtree) (warmer). Jost sits in this same geometric family, which is why it reads cool next to a warm serif.
- **Austin (Rosewood) → [Libre Caslon Display](https://fonts.google.com/specimen/Libre+Caslon+Display)** or [Gilda Display](https://fonts.google.com/specimen/Gilda+Display). Feel: high contrast, elegant but cooler. Use light weights and large sizes only.
- **Engravers Gothic (Rosewood, uppercase labels) → [Marcellus SC](https://fonts.google.com/specimen/Marcellus+SC)** or a widely tracked uppercase in the body sans. Feel: formal and "engraved"; use sparingly.
- **Signifier (Smith) → [Newsreader](https://fonts.google.com/specimen/Newsreader)** or [Fraunces](https://fonts.google.com/specimen/Fraunces) with SOFT and WONK axes low. Fraunces at high SOFT is warm but quirky and can feel trendy.
- **Circular (Smith) → [Figtree](https://fonts.google.com/specimen/Figtree)**, [DM Sans](https://fonts.google.com/specimen/DM+Sans) or [Outfit](https://fonts.google.com/specimen/Outfit). Feel: friendly geometric; Outfit is the coolest of the three.
- **Scto Grotesk A (Soneva) → [Hanken Grotesk](https://fonts.google.com/specimen/Hanken+Grotesk)** or [Inter](https://fonts.google.com/specimen/Inter). Inter is neutral and slightly techy.
- **Canto (Six Senses) → [Cormorant Garamond](https://fonts.google.com/specimen/Cormorant+Garamond)** at Medium (calligraphic, organic; too fragile at Light) or [Marcellus](https://fonts.google.com/specimen/Marcellus) for caps. **Avenir Next Condensed → [Sofia Sans Semi Condensed](https://fonts.google.com/specimen/Sofia+Sans+Semi+Condensed)**.
- **Domaine Display Narrow (Plum Guide) → [Instrument Serif](https://fonts.google.com/specimen/Instrument+Serif)** (condensed display, single weight; reads fashionable and editorial). **Halyard → [Work Sans](https://fonts.google.com/specimen/Work+Sans)** or Hanken Grotesk.
- **Adobe Caslon Pro (CGH Earth) → [Libre Caslon Text](https://fonts.google.com/specimen/Libre+Caslon+Text)** (a direct open Caslon revival) or [EB Garamond](https://fonts.google.com/specimen/EB+Garamond). Feel: warm, bookish, heritage. **Roboto → [Karla](https://fonts.google.com/specimen/Karla)** or Source Sans 3 for more warmth.
- **Baskerville OO (One&Only) → [Libre Baskerville](https://fonts.google.com/specimen/Libre+Baskerville)**. **Alright Sans → [Karla](https://fonts.google.com/specimen/Karla)** or Figtree.
- **Antic Didone (Evolve Back) is already free:** [Antic Didone](https://fonts.google.com/specimen/Antic+Didone). It is a didone, so it reads cooler.
- All of the above are distributed through Google Fonts and also packaged on Fontsource (fontsource.org), so they can be self-hosted.

### Inferences
- **Warm and calm:** Newsreader, Libre Caslon Text, EB Garamond, Spectral, Literata, Cormorant Garamond (Medium/SemiBold only), Source Serif 4. Sans: Source Sans 3, Hanken Grotesk, Figtree, Karla, Nunito Sans.
- **Cold, fashion or editorial:** Bodoni Moda, Playfair Display, Gilda Display, Italiana, Antic Didone, Libre Bodoni, Instrument Serif. Sans: Jost, Montserrat, Outfit, Syncopate-style wide geometrics.
- Shortlisted pairings for Corniche, ordered by fit to "warm, calm, refined":
  1. **Newsreader (display optical size, 400; italic for accents) + Source Sans 3**. Closest to the Aman model.
  2. **Libre Caslon Text + Karla or Hanken Grotesk**. Echoes CGH Earth, the Kerala benchmark (Caslon).
  3. **Spectral (300/400) + Figtree**. Softest; echoes Belmond's Sebenta.
  4. **Cormorant Garamond (500) + Hanken Grotesk**. Most romantic; only if hairlines survive at the chosen sizes.

### Gaps
- None of these alternatives were tested side by side against the licensed originals. Similarity is a typographic judgement, not a measured comparison.

## What colour palettes do these sites use?

### Takeaway
Backgrounds are **warm off-whites, parchments and stones** (Aman #f3eee7, Rosewood #fafbf5/#f0eee0, Evolve Back #fffbf5, Smith #F7F7EF/#F9F5E7). Text is **soft near-black or charcoal, not pure black** (Aman #313131, Soneva #19100D, Rosewood #191919). Accents are few and earthy (terracotta, burgundy, sage, bronze). Belmond is the cool outlier, with midnight navy #00112c. Dark sections come from full-bleed photography or a single deep brand colour, not from dark UI themes.

### Cited Findings
- **Aman, Confirmed (CSS) top hexes:** #313131 (52), #f3eee7 (50), #dad9d7 (30), #404040 (28), #585858 (20), #82847f (19), #e6e2db (13), #d5d1c8 (9), #aaa6a3 (9), #ebe8e5 (7). This is a warm-grey and parchment palette with no saturated accent in the top ten. — [aman.com](https://www.aman.com/)
- **Rosewood, Confirmed (CSS):** #fafbf5 (229) warm off-white, #cfcbaf (91) sage-stone, #9e2e2e (35) deep red accent, #191919 (26) text, #f0eee0 (20) parchment. Bootstrap defaults also appear (#0d6efd, #dc3545). — [rosewoodhotels.com](https://www.rosewoodhotels.com/en/default)
- **Belmond, Confirmed (CSS):** #00112c (133) midnight navy, #f4f4f2 (51) near-white, #5c687c, #8d95a3 and #dbdee2 blue-greys, with #e22d2d as a minor accent. This palette is cool, unlike the others. — [belmond.com](https://www.belmond.com/)
- **Evolve Back, Confirmed (CSS):** #8c807d (177) taupe, #da907f (54) soft coral, #b3614b (54) terracotta, #fffbf5 (50) cream, #e8e1dc (33) blush-stone, #973415 (23) rust, #53423c (20) cocoa brown, #e8e4db (14) sand, and #c8beb2 for menu headings. This is the warmest palette here, from a south-Indian heritage resort brand. — [evolveback.com](https://www.evolveback.com/)
- **Mr & Mrs Smith, Confirmed (CSS):** `--c-blue-smith: #1A242E` (dark slate text and backgrounds), `--c-cultured: #F7F7EF`, `--c-old-lace: #F9F5E7`, `--c-gold-foil: #BC9313`, `--c-cayenne-orange: #EB5B0D`, with #ff5a00 (39) and #740316 burgundy (34) as accents. — [mrandmrssmith.com](https://www.mrandmrssmith.com/)
- **Soneva, Confirmed (CSS):** #19100D (dark warm brown-black text) and #FFFFFE background, plus a theme preset `--wp--preset--color--bronze: #996017` and `blue-light: #ecf7f8`. Most other hexes are WordPress default presets and are not brand colours. — [soneva.com](https://soneva.com/)
- **One&Only, Secondary (2014):** Cool Gray 11, Cool Gray 1 and white, with resort-specific accents. — [brand-genome summary](https://brand-genome.github.io/brands/oneonly-resorts/)
- **CGH Earth:** the extracted hexes are Bootstrap 3 defaults (#337ab7 and others), so the brand palette could not be determined from CSS. — [cghearth.com](https://www.cghearth.com/)

### Inferences
- A Corniche palette in this idiom: background a warm off-white (about #f6f1ea–#faf7f2); an alternate section a light stone or sand (about #ebe4d8); text a warm charcoal (about #2e2a26), not #000; a muted secondary (about #7d756c); and **one** earthy accent (terracotta, laterite red, or a sea-glass green drawn from the property photos). Use a deep brand colour or a full-bleed photo for the occasional dark band.
- Warm sites (Aman, Evolve Back, Rosewood, Smith) outnumber cool ones (Belmond, older One&Only) in this sample.

### Gaps
- Six Senses, Taj, The Postcard Hotel, Plum Guide and current One&Only palettes could not be measured because their bot protection refused the fetch. Hex frequency approximates which colours dominate, not on-screen area.

## Who uses texture, grain or paper, where, and at what intensity? Is flat colour the norm?

### Takeaway
**Flat colour is the norm.** None of the seven sites whose CSS was inspected references a grain, noise, paper or texture background image in its HTML or CSS. Texture comes from **photography** (sand, linen, stone, foliage in images) rather than overlays. That supports the owner's view that grain on every background is overkill.

### Cited Findings
- **Confirmed (CSS):** a search for `grain|noise|paper|texture` asset names and `background-image:url(...grain|noise|paper|texture...)` found **no matches** in aman.com, belmond.com, rosewoodhotels.com, mrandmrssmith.com, evolveback.com or cghearth.com. The only hits were unrelated: icon names like `glyphicon-grain` and `fa-paper-plane`, and Belmond's "newspaper" strings. Soneva had one stray "Noise" string, not a background asset. — [aman.com](https://www.aman.com/), [belmond.com](https://www.belmond.com/), [rosewoodhotels.com](https://www.rosewoodhotels.com/en/default), [mrandmrssmith.com](https://www.mrandmrssmith.com/), [evolveback.com](https://www.evolveback.com/), [cghearth.com](https://www.cghearth.com/), [soneva.com](https://soneva.com/)
- **The trend context:** grain and noise overlays are a widely discussed 2025–26 web trend, a reaction against flawless AI-generated visuals. — [Bubble: Web design trends 2026](https://bubble.io/blog/web-design-trends/); [2025 trends post](https://oberonlai.github.io/shikishi-demo/journal/web-design-trends-2025)
- **Intensity guidance:** one technical guide suggests noise overlay opacity of about 0.03–0.10 and notes that 0.20 and above starts to read as literal static. — [Visual Library: noise and grain backgrounds](https://visual-library-bcp.pages.dev/elements/backgrounds/noise-grain.html)
- **Restraint:** guides on texture stress that effective texture is "barely noticeable". — [Clay: website texture](https://clay.global/blog/web-design-guide/website-texture); [SitePoint: Using texture tastefully](https://www.sitepoint.com/textured-web-designs/)
- **Saturation:** a 2025 essay argues that the "quiet luxury" look has been repeated so often it has become wallpaper. This critique is about the clean aesthetic generally, not grain specifically. — reported in search results, original essay not fetched; treat as weak.

### Inferences
- If Corniche keeps any texture, follow the norm: flat backgrounds everywhere. At most, one very faint paper or grain layer (opacity ≤ 0.04–0.06) on a single feature, such as a pull-quote band, footer or illustration, or on a hero overlay to soften banding over a photograph. Otherwise let the photos (sand, palm, laterite, linen) supply the tactility.

### Gaps
- Grain can be inline SVG `feTurbulence`, a CSS gradient trick, or baked into hero images or video. The text search would miss these, so "no texture" is confirmed only for named assets and URL references, not visually. The sites blocked by bot protection (Six Senses, Taj, One&Only, Postcard, Plum Guide) were not checked at all.
