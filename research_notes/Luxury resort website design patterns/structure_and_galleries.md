# Luxury resort website design patterns: page structure, room presentation and galleries

Method note: pages were fetched as text and markup with WebFetch on 2026-11-28. That shows section order, headings, card contents and carousel controls. It does **not** show rendered spacing, image sizes or touch behaviour, so anything about whitespace or mobile swipe is either cited from UX research or listed under Inferences/Gaps. Sites that could not be loaded are listed in each Gaps section.

## 1. Property homepage section order (hero to footer), how soon rooms appear, how location is introduced

### Takeaway
The big brands follow a short, repeatable spine: hero (image carousel or video) + one-paragraph intro, then **accommodation as the first or second content block**, then dining/wellness/experiences cards, then location ("Getting here") near the bottom, then newsletter and footer. Location is told mostly in words (a place label above the H1, intro copy, a distances list or map lower down), not in a big map section. The Indian brands fetched (CGH Earth Marari, Evolve Back) are much thinner and less structured.

### Cited Findings
- **Aman, Amanpuri** (scroll order): global nav and booking → a brand promo block for another resort → **sticky resort sub-nav** (Accommodation, Dining, Wellness, Experiences, Residences) → hero: small place label "Phuket, Thailand", H1 "Amanpuri", one short paragraph, with an **above-the-fold image carousel of about 30 photos** (spa, dining, pavilions, villas, beach, sunsets). No video. → **"Accommodation": just two cards (Pavilions, Villas)**, each a large photo, short description and "Read more", plus "View all accommodation" and "Book now" → experiences and events card grid (eyebrow label, title, blurb, "Discover more") → dining card "Global gastronomy" → **"Getting here"**: peninsula on Phuket's west coast, about 30 minutes from HKT airport, interactive map with pin, address, transfers, "Get directions" → sister-property promo → "Nearby resorts" carousel → contact block → "Get inspired" sign-up → link lists → footer. — [Aman Amanpuri](https://www.aman.com/resorts/amanpuri)
- **Soneva Fushi**: nav → static hero image with a booking widget on top, heading "The Soulful Playground" and a short paragraph → **feature tabs** (Gastronomy, Stewardship, Soneva Stars, Generous, Villas) with headlines like "Nourish the Senses" and "Space to be Together" → **"Our Villas": three stacked tall cards** → experience tabs (Discovery, Family, Wellbeing, Dining, Seasonal Moments), each with an image grid → **"Your Hosts": photo cards of three named staff with job titles** → seasonal collage ("Festive at Soneva", four images) → awards logos → the booking widget again under "Just What Matters." → social → footer with phone, WhatsApp, WeChat and email. **No location section or map.** Location is carried by the page title ("Baa Atoll, Maldives") and the hero copy ("The original barefoot island built around nature… meet the reef where the Indian Ocean begins"). — [Soneva Fushi](https://soneva.com/resorts/soneva-fushi/)
- **Belmond Hotel Caruso (Ravello)**: seasonal closure notice → nav with a resort sub-menu ending in **"Gallery"** → cross-promo slider → hero: title "Caruso", "Amalfi Coast, Italy", **looping background video**, H2 "The haven beyond sky and sea", paragraph and a bullet list of highlights ("50 rooms and suites…") → **"Accommodation", H2 "Stay in Ravello's Haven"**, then a carousel of four room categories → "What's New" (two cards) → pool club → restaurant → "Celebrations" (Weddings, Honeymoons) → **"The Hotel": a fact sheet of bullet lists** (Accommodation, Dining, Features, Wellness, Private Events, Location) → location given as text: Ravello street address, Naples Airport 65 km / about 1.25 h, Amalfi 17 min, Positano 1 h → footer. — [Belmond Caruso](https://www.belmond.com/hotels/europe/italy/amalfi-coast/belmond-hotel-caruso/)
- **CGH Earth, Marari Beach (Kerala)**: nav (about, living, Dining, Facilities, Experiences, Weddings, Location) with BOOK NOW and ENQUIRE NOW → hero: one large pool-villa image, headline "The fine art of being", "Unwind and Relax the Marari Way", a short seaside-village paragraph → **one full-width image banner (the natural ponds) with no caption** → guest reviews (stars, one featured review, "More Reviews") → Instagram ("Holiday AT Marari Beach") → quick links → **"Experiencing Marari Beach": three image+text cards** ("Like a fishing village", "Organic kitchen garden", "Medicinal herbs for Ayurveda") → share buttons → footer. **No room cards on the homepage.** The cottages appear only as a sentence saying they echo local fisherfolk homes. Location comes through the nav link, the hero paragraph (Mararikulam) and the fishing-village card. — [CGH Earth Marari Beach](https://www.cghearth.com/marari-beach)
- **Evolve Back** (India, brand homepage; the /kabini/ URL returned the brand page): no single hero. **Five stacked full-width property blocks**, each one static image, the property name, an uppercase location line ("COORG, KARNATAKA, INDIA"), a paragraph and Stay / Experiences / Offers links. Then brand statement, offers, "WHY BOOK DIRECT WITH US?", gifting, travel access, EV charging, stories, footer. No gallery grid or embedded video. — [Evolve Back](https://www.evolveback.com/kabini/)
- **Rosewood**: the Mayakoba URL resolved to the **brand homepage**, not the resort page. That page is a five-slide hero carousel (video or image per slide, pause/play controls) → property carousel of tall cards (name, city/country line) → promos, an experiences grid of portrait cards, a video feature, editorial and offer carousels, a shop product grid, newsletter and footer. No room types and no standalone gallery. — [Rosewood](https://www.rosewoodhotels.com/en/mayakoba)
- **Small-property counterexample: Alma Hospitality** (a B&B with two rooms plus one apartment in Alba, Italy; Awwwards Honorable Mention, 22 Jul 2025, agency CROMA; tags include "Big Background Images", "Minimal", "Photo & Video", GSAP; palette #6e7759 / #fffaf0). Order: nav (Bed & Breakfast, Appartamento, Esperienze, Contatti, "Prenota") → full-width hero image with a "Scopri Alma" scroll link, no video → **split image + intro that does the location in prose** (the noble floor of a Renaissance palace on Via Maestra, facing the truffle museum and market) → **one booking CTA, "Prenota il tuo soggiorno"** → Bed & Breakfast section: heading, **anchor list of named spaces (Camera verde, Camera blu, Sala colazioni, Soggiorno)**, and **12 images, three per space** → Appartamento section (heading and link, one background image) → region/experiences section ("Che siate qui per esplorare la bellezza di Alba e delle Langhe") over a background image with a zoom-style image → footer with addresses, contacts, Instagram and registration codes. — [Alma Hospitality](https://www.almahospitality.it/); [Awwwards entry](https://www.awwwards.com/sites/alma-hospitality)

### Inferences
- Rooms usually come **directly after the hero and intro**: block 1 at Aman and Belmond, block 2 at Soneva (after the tabs), and block 2 at Alma. A small house can show its rooms or spaces on the first or second scroll.
- Location is introduced in three registers: (a) a small place label above the name (Aman "Phuket, Thailand", Belmond "Amalfi Coast, Italy", Evolve Back uppercase lines); (b) sensory intro prose (Soneva, Marari, Alma); (c) a practical "Getting here" or distances block near the footer (Aman map, Belmond distances). For Corniche that maps neatly onto "Muzhappilangad, Kannur, Kerala" as a label, beach and drive-in prose in the intro, and airport/rail distances near the foot.
- CGH Earth Marari's local-life cards (fishing village, kitchen garden, herbs) are the closest regional analogue for introducing a Kerala coastal place through what is around it.
- Soneva's "Your Hosts" and Marari's reviews block show that people and trust signals sit mid-page. A small house could use its host or caretaker in the same way.

### Gaps
- **Six Senses Laamu** and **Taj Bekal** returned HTTP 403. **One&Only Reethi Rah** timed out. **The Postcard Hotel** domain did not resolve (thepostcardhotel.com, both with and without www). The **Rosewood** resort URL redirected to the brand homepage. I have no section order for these.
- WebFetch cannot show which sections are full-bleed and which are inset, or the visual weight of each.

## 2. How rooms and villas are presented, and what information sits alongside

### Takeaway
On the homepage, luxury brands show **room categories, not individual rooms**, as a few large image cards (2 at Aman, 3 at Soneva, 4 at Belmond) with a name and a one-line evocative description. Hard facts are sparse: Belmond shows size and maximum guests, while Aman and Soneva show no size, capacity or price on cards. On the accommodation page, each card gets its **own image carousel (3–7 photos)**, a short description, and two CTAs.

### Cited Findings
- Aman Amanpuri homepage: two cards (Pavilions, Villas), each with a large photo, a short description ("sea-view terraces", "personal chefs") and "Read more". **No sizes, rates or room counts.** — [Aman Amanpuri](https://www.aman.com/resorts/amanpuri)
- Aman accommodation page: intro → "Featured" row of three cards → **"All stays include" list** (airport transfers, breakfast, afternoon tea, wellness access) → sort control (Recommended, number of rooms, size) → one card per room type. Each card has a **horizontal image carousel with Prev/Next arrows (3, 4 and 7 images in the examples)**, category label, title, and a one-sentence description of view and features. CTAs are "Check availability" (or **"Make an enquiry" for the large villas**) plus "Discover more". **No m², guests or bed type on cards.** Example: "Two-Bedroom Partial Ocean Pool Pavilion — Offering expansive outdoor living space with a private pool and partial Andaman Sea views." — [Aman accommodation](https://www.aman.com/resorts/amanpuri/accommodation)
- Soneva Fushi: three tall vertical cards, each a tall photo, **two short feature tags**, a name and a one-line tagline. For example, Beach Villas: "Beach access, jungle setting" with "Tucked into the jungle, a haven revealed only to you". No m² or bedroom counts. — [Soneva Fushi](https://soneva.com/resorts/soneva-fushi/)
- Belmond Caruso: a carousel of four categories. **Each card has its own image carousel, the name, size and maximum guests** (Signature Suites 90–95 m², up to 4 guests; Suites 50–65 m², up to 4; Junior Suites 45–60 m², up to 3; Double Rooms 35–50 m², up to 3). Each links to booking pre-filtered by category. No prices. — [Belmond Caruso](https://www.belmond.com/hotels/europe/italy/amalfi-coast/belmond-hotel-caruso/)
- Alma (small B&B): rooms are named by colour ("Camera verde", "Camera blu") and **shown alongside shared spaces** (breakfast room, lounge), three photos each, with an anchor list. No specs on the homepage. — [Alma Hospitality](https://www.almahospitality.it/)
- Airbnb's model for whole-home listings is a room-by-room "photo tour". Photos are grouped by room or space (auto-sorted by AI, then reorderable), each space can carry a description ("sleeping arrangements, amenities, and accessibility features"), and "every room or space should have at least one photo". — [Airbnb: organise photos into a home tour](https://airbnb.com/resources/hosting-homes/a/how-to-organize-listing-photos-into-a-home-tour-456); [Airbnb help 477](https://airbnb.com/help/article/477)
- Airbnb guidance on capturing rooms says to show how rooms connect, so the gallery reads as a guided walk through the floor plan. — [Airbnb phone-photo guide](https://www.airbnb.cz/resources/hosting-homes/a/take-quality-photos-on-your-smartphone-221) (via search summary)

### Inferences
- With only a few rooms in one house, Corniche fits the **Alma/Airbnb pattern** (each named room or space, with 2–4 photos and a one-line description) better than the brand pattern of category cards.
- A good compromise between Belmond and Aman is a tiny fact line per room (sleeps 2 · sea-facing · ensuite) under an evocative line. Belmond proves facts can sit quietly. Aman and Soneva prove they can be left to a detail page.
- Aman's "All stays include" list is a neat way to state shared inclusions once (breakfast, garden, terrace, parking on the beach) rather than repeating them on every card.

### Gaps
- No rendered view of the card proportions (portrait vs landscape) except where the text said "tall" (Soneva, Rosewood).
- I did not fetch a room detail page, so its layout is unverified.

## 3. Photo galleries: grid, carousel, lightbox, tabs, and mobile behaviour

### Takeaway
Big brands rarely put a gallery grid on the homepage. Photos live **inside hero carousels and per-room carousels**, with a separate "Gallery" modal or page reached from the nav (Belmond). Tabs group imagery by theme (Soneva). On mobile, research shows people **swipe by default**. Dots are a fallback, and thumbnails or a visible peek of the next image give better "information scent".

### Cited Findings
- Aman: a hero carousel of about 30 photos spanning all categories, and per-room carousels with Prev/Next arrows. — [Aman Amanpuri](https://www.aman.com/resorts/amanpuri); [Aman accommodation](https://www.aman.com/resorts/amanpuri/accommodation)
- Belmond Caruso: "Gallery" is a **nav item that opens a modal**. No gallery grid on the page itself. — [Belmond Caruso](https://www.belmond.com/hotels/europe/italy/amalfi-coast/belmond-hotel-caruso/)
- Soneva: **tabbed sections, each with an image grid** (Discovery, Family, Wellbeing, Dining…), plus a four-image collage block. — [Soneva Fushi](https://soneva.com/resorts/soneva-fushi/)
- Rosewood: imagery in carousels, card grids and overlay banners, with video in the hero and a feature block. No standalone gallery. — [Rosewood](https://www.rosewoodhotels.com/en/mayakoba)
- CGH Marari and Evolve Back: single full-width images, no gallery grid or embedded video. — [CGH Earth Marari](https://www.cghearth.com/marari-beach); [Evolve Back](https://www.evolveback.com/kabini/)
- Alma: 12 images grouped by space (3 per room or space) under an anchor list. Awwwards flags its **mobile thumbnail** element as a "Great element" and lists "Dynamic Background Transition" on scroll. — [Alma](https://www.almahospitality.it/); [Awwwards](https://www.awwwards.com/sites/alma-hospitality)
- Baymard: mobile users "almost universally" swipe galleries and use dots only as a fallback when swiping fails. Thumbnails appear on 100% of benchmarked desktop sites but only 24% of mobile sites. Baymard calls thumbnails a "safe bet" on any platform and notes that dots give "inherently poorer information scent". **Hidden thumbnails are riskier on mobile than dots.** The suggested fixes are arrow carousels or a clearly truncated "partial thumbnail" row. — [Baymard: always use thumbnails](https://baymard.com/blog/always-use-thumbnails-additional-images); [Baymard: hidden thumbnails](https://baymard.com/guidelines/2875-hidden-thumbnails-in-image-galleries); [Baymard: mobile gestures](https://baymard.com/blog/mobile-image-gestures) (via search summaries; this is e-commerce research)
- Baymard guideline #2884, "Thumbnails in Image Galleries on Mobile" (first observed Feb 2025, updated Jul 2026): **mobile users assume there are more images and swipe even when no thumbnails are shown.** The full recommendations are paywalled. — [Baymard #2884](https://baymard.com/guidelines/2884-thumbnails-in-image-galleries-on-mobile)
- Airbnb: the first 5 photos form the cover collage and are **cropped to squares**, so vertical shots lose content there. The first photo is the search image and should be the strongest. — [Airbnb: how to take great photos](https://www.airbnb.com/resources/hosting-homes/a/how-to-get-more-bookings-14); [Airbnb home tour](https://airbnb.com/resources/hosting-homes/a/how-to-organize-listing-photos-into-a-home-tour-456)

### Inferences
- For mobile: a horizontal scroll-snap strip with a **visible peek of the next image** (Baymard's "truncated" cue), plus a small "3 / 12" counter, matches the research better than dots alone. Tapping opens a full-screen swipeable lightbox.
- Grouping photos by space (Alma, Airbnb photo tour) suits a house better than theme tabs, which suit resorts with many outlets.
- Keep a separate "all photos" view (Belmond modal, Airbnb tour) for guests who want everything, and keep the homepage curated.

### Gaps
- I could not observe real touch behaviour (snap, peek width, counters versus dots) on any brand site, because text fetching does not render. A real-device or Chrome check would be needed.
- Baymard's findings come from e-commerce product galleries, not hotel sites. Applying them to hotels is my inference.

## 4. Whitespace, image-to-text ratio, photos per screen

### Takeaway
I could not measure these directly. What the markup shows is consistently **short text against large imagery**: one-line taglines, one-paragraph intros, two or three feature tags, and "Read more" links that push detail to sub-pages.

### Cited Findings
- Copy length per block is short: Soneva villa cards carry two tags and one line. Aman cards have one sentence. The Marari hero has a headline, sub-line and short paragraph with "Read More". — [Soneva](https://soneva.com/resorts/soneva-fushi/); [Aman accommodation](https://www.aman.com/resorts/amanpuri/accommodation); [Marari](https://www.cghearth.com/marari-beach)
- Image-led tags on award sites: Alma is tagged "Big Background Images" and "Minimal" with a two-colour palette (olive #6e7759, cream #fffaf0). — [Awwwards Alma](https://www.awwwards.com/sites/alma-hospitality)
- Full-width single-image interludes with no caption appear at Marari (the ponds banner) and Evolve Back (one image per property). — [Marari](https://www.cghearth.com/marari-beach); [Evolve Back](https://www.evolveback.com/kabini/)

### Inferences
- The typical rhythm is a full-bleed interlude image, then a text block of 1–3 sentences, then a group of 2–4 framed images. Uncaptioned full-bleed "breather" images are an accepted luxury device.

### Gaps
- No pixel, viewport or spacing measurements. That needs screenshots at 390 px and 1440 px widths.

## 5. Small properties vs big brands

### Takeaway
Small properties strip the spine down to: hero, intro that doubles as location, **named rooms and spaces with grouped photos**, the region and experiences, a booking CTA, and a footer with address and registration codes. They drop offers, cross-promos, awards and newsletters. The big-brand clutter (promo sliders, sister properties, shops) is exactly what a single house can leave out.

### Cited Findings
- Alma has one body CTA ("Prenota il tuo soggiorno") right after the intro, plus header and footer "Prenota". It has no offers, awards or newsletter. Named rooms and shared spaces each get three photos, and the region is told through one image-led section. — [Alma](https://www.almahospitality.it/)
- By contrast, Aman puts a brand promo for another resort above its own sub-nav and ends with sister-property carousels. Rosewood's homepage includes a gift guide and a shop product grid. Belmond opens with a cross-promo slider. Evolve Back runs offers, gifting and EV-charging blocks. — [Aman](https://www.aman.com/resorts/amanpuri); [Rosewood](https://www.rosewoodhotels.com/en/mayakoba); [Belmond](https://www.belmond.com/hotels/europe/italy/amalfi-coast/belmond-hotel-caruso/); [Evolve Back](https://www.evolveback.com/kabini/)
- Airbnb's whole-home pattern: a 5-photo cover collage, then a room-by-room photo tour with a description per space. — [Airbnb home tour](https://airbnb.com/resources/hosting-homes/a/how-to-organize-listing-photos-into-a-home-tour-456)
- Other small-hotel Awwwards entries for reference (not fetched): Hotel Jägerhof (Honorable Mention, 26 Dec 2025) and 11 Mirrors (Site of the Day, 7.24). — [Awwwards Jägerhof](https://www.awwwards.com/sites/hotel-jagerhof); [Awwwards 11 Mirrors](https://Www.Awwwards.com/sites/11-mirrors)
- Agency claims, unverified and self-reported: Horizoners Design reports "+38% increase in direct bookings (first 3 months)" after a redesign built on immersive galleries and mobile-first layout. — [Creativepool Horizoners](https://creativepool.com/horizoners-design/projects/web-design-for-luxury-hotel-website)

### Inferences
- The Corniche homepage can follow Alma almost one to one: hero → intro with Muzhappilangad location → rooms and spaces (each bedroom, plus garden, terrace and beach) with 2–4 photos each → the beach and Kannur surroundings (in the style of Marari's local-life cards) → reviews → a single "Enquire / Book" CTA → footer with address and contacts.

### Gaps
- **Plum Guide, Airbnb Luxe and Mr & Mrs Smith listings were not fetched.** The Mr & Mrs Smith Postcard Cuelim URL returned 404, and I ran out of my research budget before I could try the others.
- No SiteInspire, Godly or Land-book entries were reviewed.
