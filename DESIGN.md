---
name: Corniche Beach Resort
description: Quiet coastal luxury for a small seaside holiday home on Muzhappilangad Drive-in Beach.
colors:
  sand: "#f3ede3"
  sand-deep: "#e9e1d3"
  shell: "#faf7f1"
  paper-white: "#fffdf9"
  navy: "#18203a"
  navy-2: "#232c4d"
  navy-veil: "#101628"
  ink: "#1f2433"
  ink-soft: "#5b5446"
  gold: "#b8955a"
  gold-text: "#7a5c28"
  gold-light: "#d4b98a"
  line: "rgb(31 36 51 / 0.14)"
typography:
  display-hero:
    fontFamily: "Libre Caslon Display, serif"
    fontSize: "clamp(3rem, 7.4vw, 6.6rem)"
    fontWeight: 400
    lineHeight: 1
    letterSpacing: "-0.012em"
  display:
    fontFamily: "Libre Caslon Display, serif"
    fontSize: "clamp(2.6rem, 5.8vw, 5.2rem)"
    fontWeight: 400
    lineHeight: 1.04
    letterSpacing: "-0.012em"
  headline:
    fontFamily: "Libre Caslon Display, serif"
    fontSize: "clamp(2.05rem, 3.9vw, 3.4rem)"
    fontWeight: 400
    lineHeight: 1.1
    letterSpacing: "-0.008em"
  title:
    fontFamily: "Libre Caslon Display, serif"
    fontSize: "1.75rem"
    fontWeight: 400
    lineHeight: 1.2
  lede:
    fontFamily: "Jost, sans-serif"
    fontSize: "clamp(1.12rem, 1.45vw, 1.3rem)"
    fontWeight: 300
    lineHeight: 1.7
  body:
    fontFamily: "Jost, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.75
  label:
    fontFamily: "Jost, sans-serif"
    fontSize: "0.78rem"
    fontWeight: 500
    lineHeight: 1
    letterSpacing: "0.22em"
  tag:
    fontFamily: "Jost, sans-serif"
    fontSize: "0.68rem"
    fontWeight: 500
    lineHeight: 1.2
    letterSpacing: "0.18em"
rounded:
  none: "0"
  sm: "2px"
  pin: "50%"
spacing:
  gutter: "clamp(20px, 5vw, 80px)"
  section-y: "clamp(96px, 12vw, 176px)"
  header-h: "84px"
  photo-gap: "clamp(14px, 2vw, 28px)"
  stack: "24px"
  stack-loose: "28px"
  actions-gap: "12px"
components:
  button-solid:
    backgroundColor: "{colors.shell}"
    textColor: "{colors.navy}"
    typography: "{typography.label}"
    rounded: "{rounded.sm}"
    padding: "0 1.9em"
    height: "54px"
  button-solid-hover:
    backgroundColor: "{colors.gold-light}"
    textColor: "{colors.navy}"
  button-navy:
    backgroundColor: "{colors.navy}"
    textColor: "{colors.paper-white}"
    typography: "{typography.label}"
    rounded: "{rounded.sm}"
    padding: "0 1.9em"
    height: "54px"
  button-navy-hover:
    backgroundColor: "{colors.navy-2}"
  button-line:
    textColor: "{colors.paper-white}"
    typography: "{typography.label}"
    rounded: "{rounded.sm}"
    padding: "0 1.9em"
    height: "54px"
  header-reserve:
    textColor: "{colors.paper-white}"
    typography: "{typography.label}"
    rounded: "{rounded.sm}"
    padding: "0 1.5em"
    height: "44px"
  text-link:
    textColor: "{colors.gold-text}"
    typography: "{typography.label}"
    padding: "10px 0"
  text-link-on-navy:
    textColor: "{colors.gold-light}"
  nav-link:
    typography: "{typography.label}"
    padding: "8px 0"
  print:
    backgroundColor: "{colors.paper-white}"
    rounded: "{rounded.none}"
    padding: "clamp(7px, 0.8vw, 12px)"
  print-tag:
    backgroundColor: "{colors.paper-white}"
    textColor: "{colors.navy}"
    typography: "{typography.tag}"
    padding: "0.55em 1em 0.5em"
  motion-toggle:
    textColor: "{colors.paper-white}"
    rounded: "{rounded.sm}"
    padding: "0 12px"
    height: "34px"
  contact-card:
    backgroundColor: "{colors.shell}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "clamp(28px, 4vw, 52px)"
---

# Design System: Corniche Beach Resort

## Overview

**Creative North Star: "Arriving at a Private Villa by the Sea"**

The site is a slow walk from the surf to the door. Every page opens on a full-bleed moving or still image of the place under a soft navy veil, with a Caslon title set low and left; below it the page settles onto warm sand and shell grounds, wide margins and long, quiet paragraphs. Deep-sea navy closes the walk in bands for film and for the reservation, and the logo's muted gold appears only as a thread: hairlines, small caps, outlines and the hover of the main button. Density is low on purpose. Sections breathe on a 96 to 176px vertical rhythm and photographs are allowed to be large.

The world was pinned by the user as quiet coastal luxury, measured against Aman and Six Senses, and it replaces a rejected hand-painted signboard direction that read as loud and not luxurious. What survived from that earlier direction is the one thing the user liked: the gallery print, a white-bordered photograph with a small pinned label. Here it is a keepsake object inside a calm system, not the voice of the whole site.

Photographs and films carry the drama; the interface stays still. Every photo passes through one warm, slightly desaturated grade so the resort's phone shots and the borrowed area photos read as one set. There is exactly one scroll-driven entrance (the home drone film), page titles rise once on first paint, and every looping video can be paused.

**Key Characteristics:**
- Full-bleed, veiled opening image on every page; Caslon title low left.
- Sand, shell and sand-deep light grounds; navy for film bands, the reserve band and the footer.
- Gold as a thread, never a field.
- Libre Caslon Display for headings at one weight; Jost for text and wide-tracked small caps.
- One warm photo grade across all imagery.
- Motion is rare, slow (0.5 to 1.6s) and on a single expo-out curve.
- The pinned white print is reserved for the Gallery and its previews.

## Colors

A warm, sun-bleached palette: three sand-to-shell grounds, one deep-sea navy, and the logo's gold split into a decorative tone and a readable text tone.

### Primary
- **Deep-Sea Navy** (navy): the logo's navy deepened. Dark bands (home film band, reserve band), the footer, page-head fallbacks behind photos, the navy button, the tag's text and headings on scrolled header. Its lighter sibling **Navy Dusk** (navy-2) is the navy button's hover only.
- **Navy Veil** (navy-veil): the shade used at 28 to 78% opacity in the gradient veil over hero and page-head images, and at 35 to 60% behind the motion toggle. Never a solid fill.

### Secondary
- **Logo Gold** (gold): the decorative gold. Scrollbar thumb, accent-color, the scrolled header's Reserve outline, contact-card icons and the pin's metal. Never used to set text or as a focus ring: it does not reach a readable contrast on sand. Focus rings are a 2px navy outline on light grounds and a 2px gold-light outline on navy and over images.
- **Antique Gold Ink** (gold-text): gold for text on light grounds. Text links and the small-caps location line under Explore headings.
- **Pale Brass** (gold-light): gold on navy. Text links and film captions in navy bands, footer icons, the hero Reserve outline, text selection, and the solid button's hover fill.

### Neutral
- **Sand** (sand): the page ground and the scrolled header and phone menu.
- **Shell** (shell): the alternate section ground, the solid button fill and the contact card.
- **Sand Deep** (sand-deep): the third ground, used for gallery and film sections so prints sit on something slightly darker than their white border.
- **Paper White** (paper-white): the print border and tag, and all text on navy or over images. Never a page ground.
- **Ink** (ink): body text and headings on light grounds.
- **Driftwood** (ink-soft): ledes on light grounds, captions, facility details.
- **Hairline** (line): header shadow-rule when scrolled and contact-card row dividers. Facility rows use gold at 45% instead.

### Named Rules
**The Gold Thread Rule.** Gold is a thread, never a field: hairlines, outlines, small caps, icons and one hover fill. No gold section grounds, no gold headings. Set gold text with gold-text on light grounds and gold-light on navy; logo gold itself never carries text.

**The Two Shores Rule.** Light pages alternate sand, shell and sand-deep section by section; navy is reserved for the film band, the closing reserve band and the footer. Pages never open on a flat colour field; they open on the place.

## Typography

**Display Font:** Libre Caslon Display (with serif), self-hosted, weight 400 only.
**Body Font:** Jost (with sans-serif), self-hosted variable 300 to 600, italic 300 to 500.

**Character:** A high-contrast old-style display cut at large sizes with tight leading, against a geometric sans that is light for ledes and wide-tracked in small caps. The pairing reads as a hotel's printed stationery, not a web template.

### Hierarchy
- **Display Hero** (400, clamp(3rem, 7.4vw, 6.6rem), 1): the home title over the hero film only.
- **Display** (400, clamp(2.6rem, 5.8vw, 5.2rem), 1.04): inner page titles and the home welcome statement. Balanced wrap.
- **Headline** (400, clamp(2.05rem, 3.9vw, 3.4rem), 1.1): section headings. Balanced wrap.
- **Title** (400, 1.45 to 2.4rem, 1.2 to 1.3): place names, facility names, the contact card name, the footer name and phone menu links (2.3rem). All Caslon.
- **Lede** (300, clamp(1.12rem, 1.45vw, 1.3rem), 1.7): the paragraph under a heading, 34 to 52ch. On light grounds it switches to weight 400 in Driftwood.
- **Body** (400, 1.0625rem, 1.75): running text and lists.
- **Label** (500, 0.78rem, 0.22em tracking, uppercase): buttons, text links, nav links, film captions, location lines.
- **Tag** (500, 0.68rem, 0.18em, uppercase): print tags and the motion toggle (0.2em) only.

### Named Rules
**The Single Cut Rule.** Caslon ships at one weight. Hierarchy comes from size and leading, never bold.

**The Heading Leads Rule.** Nothing sits above a heading. Small-caps location lines sit beneath the heading or name they qualify.

## Layout

A centred container (max 1360px) with fluid gutters (gutter token) holds everything except deliberate bleeds. Sections use the section-y rhythm top and bottom; section heads take 40 to 72px below them. The fixed header is 84px tall.

Compositions are asymmetric two-column splits on 5fr/7fr or 7fr/5fr (4fr/8fr for the home film band), alternating sides down a page and collapsing to one column below 960px. Photos pair unequally: a 7fr image beside a 5fr image dropped lower by 64 to 180px. The home stay teaser lets its image run to the left viewport edge. The home statement is the one centred composition, followed by an edge-to-edge photograph 420 to 860px tall.

The gallery grid is two columns on phones and four from 1100px; landscape prints span two columns at 8:5 and portraits take one at 4:5 so rows align. The home gallery preview is five prints across from 900px with odd prints dropped 18px; on phones the fifth is hidden. Facilities are a definition list in one column, two from 1100px.

Breakpoints in use: 640, 760, 900, 960 and 1100px. The header collapses to a full-height phone menu below 900px.

## Elevation & Depth

Flat grounds, lifted paper. Pages, bands and buttons carry no shadow; depth comes from photography and the navy veil. Shadows belong only to physical paper objects: the print, its tag, the pin and the contact card. All shadows are soft, navy-tinted and long, never hard or offset.

### Shadow Vocabulary
- **Print rest** (`box-shadow: 0 1px 2px rgb(24 32 58 / 0.08), 0 18px 34px -20px rgb(24 32 58 / 0.4)`): a print lying on the ground.
- **Print lifted** (`box-shadow: 0 1px 2px rgb(24 32 58 / 0.08), 0 26px 44px -22px rgb(24 32 58 / 0.5)`): on hover, with a 4px rise.
- **Tag** (`box-shadow: 0 4px 10px -4px rgb(24 32 58 / 0.35)`): the label held off the print.
- **Pin** (`box-shadow: 1px 3px 3px -1px rgb(24 32 58 / 0.45), inset -1px -1px 1px rgb(0 0 0 / 0.2)`): the brass head's cast and its rim.
- **Card** (`box-shadow: 0 24px 48px -32px rgb(24 32 58 / 0.4)`): the contact card.
- **Header rule** (`box-shadow: 0 1px 0 var(--line)`): a hairline, not a lift, once the header settles onto sand.

### Named Rules
**The Paper Only Rule.** If it is not a piece of paper, it does not cast a shadow.

## Shapes

Square and nearly square. Buttons and the motion toggle have a 2px corner, prints and the card are fully square, and the only round thing on the site is the brass pin. Edges are drawn with 1px lines: currentColor outlines on line buttons, gold hairlines on facility rows, a gold-light hairline offset 10px around the home drone film, and underline rules grown from the left on nav links. Gallery prints sit slightly askew (-0.8deg or 0.7deg on every first and third of three) and straighten as they lift; tags tilt -1.2deg.

## Components

### Buttons
Quiet, wide-tracked and generous; they read as engraved labels rather than pills.
- **Shape:** gently squared corners (2px), 54px tall, 1.9em side padding, a 1px border slot.
- **Solid (primary on dark):** Shell fill with navy label over images and navy bands; warms to Pale Brass on hover. Carries the WhatsApp mark.
- **Navy (primary on light):** navy fill with Paper White label; deepens to Navy Dusk on hover.
- **Line:** transparent with a currentColor border; a 10% white wash on hover. Used for the phone number beside the primary.
- **Header Reserve:** a 44px line button outlined in Pale Brass over images and Logo Gold once the header is on sand.
- **Transitions:** 0.5s on the house curve for fill, colour and border.

### Text Link
Gold small caps on a 1px underline drawn under the full width, with a 1.5-stroke arrow. On hover the gap to the arrow widens from 0.9em to 1.3em. Antique Gold Ink on light grounds, Pale Brass on navy.

### Navigation
A fixed bar that sits transparent in Paper White over each page's opening image, then settles onto sand with navy text and a hairline after 48px of scroll. Logo (42px) and the name in Caslon at left; label-style links with an underline that grows from the left on hover and stays for the current page; the Reserve line button at right. Below 900px the links and Reserve give way to a 44px menu toggle that opens a full-height sand panel with Caslon links at 2.3rem and a Reserve on WhatsApp button; the page behind stops scrolling and Escape closes it.

### Page Head
Every page opens full-bleed: the home hero is 100svh over the muted waves loop, inner pages are 520 to 820px over a graded photo. A two-part navy veil (bottom 78% fading out by 70%, top 45% fading by 22%) keeps white type legible. Title and lede sit low left and rise in once on first paint (1.3s, staggered 0.18s).

### Gallery Print (signature)
The element the user chose to keep. A Paper White mount (7 to 12px border) around a 4:5 or 8:5 photo, a soft paper shadow, a slight tilt, and a one-line small-caps tag hung over the lower-left edge, pinned through its top with a 12px brass push-pin (a radial gradient from highlight through brass to shadow). Credits for borrowed photos sit as a small navy chip in the top-right corner. On films the tag hangs from the top so the Pause control stays clear. On hover the print rises 4px, straightens and its shadow lengthens over 0.9s.

### Film
Looping, muted, inline films that play only while on screen and pause when they leave, unless the visitor paused them. On navy the film stands unframed inside a gold-light hairline offset 10px, with a Pale Brass small-caps caption; in gallery contexts it is mounted as a print.

### Motion Toggle
A small Pause/Play control on every looping video: 34px tall, 2px corner, translucent navy veil with a 6px backdrop blur, a half-white hairline border, tag-sized small caps and a 14px line icon. Bottom-right of the film or hero.

### Facility List
A definition list on gold hairlines: Caslon names at 1.45rem on the left, Driftwood details on the right, 26px row padding. No icons, no cards.

### Contact Card
A shell card with the card shadow, a Caslon name, and rows split by hairlines with gold 1.5-stroke line icons beside real, copyable contact text.

## Do's and Don'ts

### Do:
- **Do** open every page on the place itself: a full-bleed graded photo or film under the navy veil, title low left.
- **Do** run every photograph through the warm grade in the photo pipeline (saturation 0.88, blue 0.93, lift 8 for the resort's own; saturation 0.6, blue 0.86, lift 14 for borrowed area photos) and credit borrowed photos on the page.
- **Do** keep the gallery print (white border, one-line tag, brass pin) for the Gallery page and previews of it: the home "A look around" strip and film prints in gallery-style sections.
- **Do** give every looping video a Pause/Play toggle, and leave it paused under reduced motion until the visitor presses Play.
- **Do** keep motion slow and on the one curve, cubic-bezier(0.22, 1, 0.36, 1): 0.5s for controls, 0.9s for prints, 1.3 to 1.6s for entrances and image drift (scale 1.03 on hover).
- **Do** set gold text in gold-text on light grounds and gold-light on navy.
- **Do** separate list items with 1px hairlines, not boxes.

### Don't:
- **Don't** add a second scroll-driven entrance; the home drone film is the only one. Other sections are simply there.
- **Don't** build icon-card grids, sliders, badges or rating stars; facilities and places are lists and photographs.
- **Don't** put an eyebrow or kicker above a heading.
- **Don't** use loud colour: no saturated accents, no gold or coloured section fields, no ungraded photo beside graded ones.
- **Don't** use the print, the pin or the tilt outside the gallery and its previews; elsewhere photos are plain or full bleed.
- **Don't** cast shadows from anything that is not paper, and never use hard or offset shadows.
- **Don't** bold Libre Caslon Display or set headings in Jost.
