<p align="center">
  <img src="site/public/og/corniche.jpg" width="720" alt="The share card: 'Corniche Beach Resort' in white and gold italic over the sun setting through the palms onto the sea, the palm logo, 'Muzhappilangad · Kannur · Kerala', 'A seaside getaway on Muzhappilangad Drive-in Beach.' and 'Sea views · Garden · Halal breakfast · Plan your stay on WhatsApp'.">
</p>

<h1 align="center">Corniche Beach Resort</h1>

<p align="center">
  <img src="https://img.shields.io/badge/status-proposal-b8955a?labelColor=33241c" alt="Proposal">
  <img src="https://img.shields.io/badge/Next.js-16-f3e9d8?labelColor=33241c&logo=nextdotjs&logoColor=f3e9d8" alt="Next.js 16">
  <img src="https://img.shields.io/badge/React-19-f3e9d8?labelColor=33241c&logo=react&logoColor=f3e9d8" alt="React 19">
  <img src="https://img.shields.io/badge/TypeScript-strict-f3e9d8?labelColor=33241c&logo=typescript&logoColor=f3e9d8" alt="TypeScript">
</p>

A redesign of [cornichebeachresort.com](https://cornichebeachresort.com/), a small resort facing
Muzhappilangad Drive-in Beach in Kannur, Kerala, made as a proposal for its owners. Their own
place, words and photos, made calmer, warmer and easy to book from a phone. Six pages open on the sea,
show the house as it is, and lead to one thing: a message on WhatsApp or a call.

**Preview:** [resort.najmushsaaquib.com](https://resort.najmushsaaquib.com)

<p align="center">
  <img src="docs/screenshots/home.webp" width="820" alt="The home page on a laptop: clear turquoise water meeting sand seen from straight above, 'Corniche Beach Resort' in white and gold italic, 'A seaside getaway on Muzhappilangad Drive-in Beach, Kannur.', the Ask about dates and Call buttons, and a frosted glass table of four facts: in front of the drive-in beach, sea-view air-conditioned rooms, Asian and halal breakfast, free WiFi and parking.">
</p>

## 📸 A look around

<table>
  <tr>
    <th>On a phone: the sea first</th>
    <th>Then the surf runs into the sand</th>
    <th>Around Muzhappilangad</th>
  </tr>
  <tr>
    <td align="center"><img src="docs/screenshots/home-mobile.webp" width="250" alt="The home page on a phone: sand and surf at the top, blue water behind the title, the four facts in a frosted glass table, and the Ask about dates and Call buttons at the foot of the screen."></td>
    <td align="center"><img src="docs/screenshots/shore-mobile.webp" width="250" alt="Just below the first screen: the sea ends in a lacy line of foam and wet sand, giving way to the sand-coloured page with a sea star and a few crab holes, then 'A white house among the palms, facing the sea'."></td>
    <td align="center"><img src="docs/screenshots/explore-mobile.webp" width="250" alt="The Explore page on a phone: 'Around Muzhappilangad' over a hazy sunset on the beach, 'A drive-in beach at the gate, a Portuguese fort, and a hill station in the clouds', with the photo credit."></td>
  </tr>
</table>

<table>
  <tr>
    <th>Inside the house</th>
    <th>Around the resort</th>
  </tr>
  <tr>
    <td align="center"><img src="docs/screenshots/rooms.webp" width="400" alt="'Inside the house': tabs for Bedrooms, Kitchenette, Balcony and terrace, Garden and grounds, a line about the air-conditioned rooms, and pinned prints of the bedrooms."></td>
    <td align="center"><img src="docs/screenshots/around.webp" width="400" alt="'Around the resort': the beach at sunset as a large mounted print, with Fort St. Angelo pinned over its right edge."></td>
  </tr>
  <tr>
    <th>Rooms by the sea</th>
    <th>The gallery</th>
  </tr>
  <tr>
    <td align="center"><img src="docs/screenshots/stay.webp" width="400" alt="The Stay page: 'Rooms by the sea' over the balcony's hanging swing chair with palms and the sea beyond."></td>
    <td align="center"><img src="docs/screenshots/gallery.webp" width="400" alt="The Gallery page: 'Gallery' over the sun setting through the palms onto the sea: the sea, the house and garden, and the rooms, as they are."></td>
  </tr>
</table>

## ✨ What's on it

- 🌊 **A hero that's the sea:** a seamless 13 s loop in AV1, HEVC and H.264; reduced motion,
  Save-Data and slow connections get a still.
- 🐚 **The beach carries on** below it: lapping foam, wet sand, a sea star and crab holes.
- 📱 **Phone first:** Ask about dates and Call sit within thumb's reach on the first screen, and
  a WhatsApp and Call bar rises later.
- 🖼️ **Pinned prints** that become a draggable drying line on phones, with a photo viewer for each.
- 🛏️ **A room tour** with small animated icons, and guests' reviews word for word.
- 🧭 **Honest by rule:** no invented rates, room counts or reviews; every area photo is credited.

## 🚀 Run it

```bash
cd site
bun install
bun run dev        # http://localhost:3000
```

Before a change is done: `bun run lint && bun run type-check && bun run test && bun run build`.
The site exports statically to `site/out/`.

## 🗂️ Where things live

| Path | What |
| --- | --- |
| `site/app/` | The six pages |
| `site/components/` | Hero film, shore, menu, room tour, prints, viewer, footer |
| `site/content/resort.ts` | Every word, fact, photo and film the site shows |
| `site/lib/` | Small tested logic: film choice, dock timing, drying-line physics |
| `site/styles/site.css` | Styles by section (tokens in `app/globals.css`) |
| `docs/HANDOFF.md` | Where the design stands, working rules, deploy, what's next |

## 🙏 Credits

- **Photos and films of the resort, and the guest reviews:** the owners and their guests, from
  cornichebeachresort.com. They are not licensed for reuse.
- **Area photos:** Wikimedia Commons (CC BY-SA), credited on the page where they appear.
- **Hero film:** Pexels 4782594 by Jess Loiterton (Pexels licence).
- **Fonts:** Playfair Display and Jost (SIL OFL).
- **Code:** PhotoSwipe (MIT); tour icons adapted from lucide-animated (MIT).
