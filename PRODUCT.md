# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack
Next.js 16 App Router, statically exported, with custom CSS (no Tailwind, no CSS-in-JS), bun, deployed through Openship. It is ported from `../najmushsaaquib.com`, along with that project's gates (lint, type-check, test, build). The site lives in `site/`.

## Users
Families and small groups, mostly from Kerala and Bangalore, planning a quiet weekend beach staycation. They want somewhere calm, safe, clean and halal-friendly near Muzhappilangad beach. They usually check the place on a phone, then message or call to reserve.

A secondary audience is the resort's owners. This redesign is a proposal built to show them (the repo is public; the site is not yet theirs), so it must read as clearly *their* place, made better.

## Product Purpose
This is a one-page website for Corniche Beach Resort, a small seaside holiday home at Muzhappilangad, Kannur, Kerala. It has to make a family feel the calm of the place, show what the stay includes and what's nearby, and get them to message on WhatsApp or call to reserve. Success means more direct enquiries and owners who say "yes, use this".

## Positioning
It sits directly in front of Muzhappilangad Drive-in Beach, described on the current site as the longest drive-in beach in Asia. It offers homely Asian and halal food, kitchenette units and a garden with a terrace. It feels like a quiet holiday home, not a hotel. The current tagline is "A Sea Side Gateway – Experience Tranquility".

## Operating Context
Visitors mostly use phones, often on mobile data. They reserve directly by WhatsApp or phone (+91 89518 47310, `wa.me/918951847310`, `tel:+918951847310`), with email as a fallback (admin@cornichebeachresort.com). There is no online booking engine.

## Capabilities and Constraints
- The site has separate pages (the user's decision on 2026-11-28; the live site is one page whose nav only scrolls): Home, About, Stay (rooms and facilities), Gallery (photos and films), Explore (Muzhappilangad beach, Fort St. Angelo, Pythal Mala) and Contact.
- The primary action is "Message on WhatsApp". The secondary action is calling.
- All content and contact details come from `reference/copy.md`. Copy may be tightened, but facts stay the same.
- **Undecided or unknown, so never state them:** number of rooms or units, rates, check-in and check-out times, ratings or reviews.

## Brand Commitments
- Name: Corniche Beach Resort. The existing logo (gold palms and serif lettering on navy) is in `reference/photos/logo.png` and `logo.jpg`. Its navy and gold are brand colours.
- Address: Drive in beach, Muzhappilangad, Edakkad, Kerala 670662.
- Tagline: "A Sea Side Gateway · Experience Tranquility". It may be kept or refined, but its meaning stays.
- **Standing preference (user, 2026-11-28): quiet coastal luxury.** The site must feel luxurious, warm and calm at first glance, like a private seaside villa you would want to stay in, with refined typography. It sits alongside high-end beach retreats such as Aman and Six Senses. The user rejected a loud, local hand-painted-signboard direction as "not exclusive or luxurious". The pinned photo prints (white borders, pins) in the gallery were the one part the user liked.

## Evidence on Hand
- The resort's own photos are in `reference/photos/`. They are phone shots at 1280px or less. They show sea views (sunset through palms, dusk, the balcony swing chair and the sit-out terrace facing the sea), the garden, the building by day and at night, bedrooms, kitchenettes and the sitting room.
- Openly licensed photos of Muzhappilangad beach, Fort St. Angelo and Pythal Mala are in `reference/area/`, with credits in `credits.json` (all CC BY-SA). Each must be credited on the page.
- The resort's own videos are in `reference/videos/`:
  - `cbr.mp4`: 1080p, 15 s overhead drone shot of waves breaking on sand. It isn't confirmed to be Muzhappilangad, so make no location claim on it.
  - `videoplayback.mp4`: 360p, 23 s drone flight from the surf over the promenade to the house among the palms.
  - `videoplayback-1.mp4`: 360p, 20 s walk along a balcony with a sea view.
- There are no testimonials, reviews, awards or press, so none may be fabricated. The site's current social links point at the theme vendor's demo accounts, so the resort has no confirmed social accounts.

## Product Principles
1. Their place, truthfully. Don't fake luxury, and use no invented facts or stock photos passed off as the resort.
2. Phone first. A family on mobile data should feel the place and reach WhatsApp in seconds.
3. Calm over clutter. The page should feel like the tranquility it promises.
4. Let the surroundings carry the drama. The beach and the region are the strongest story the resort has.

## Accessibility & Inclusion
- Meet WCAG 2.2 AA.
- Use readable type for older family members.
- The contact details must be real, copyable text, not only inside images.
