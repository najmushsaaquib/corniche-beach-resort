import type { HeroFiles } from '@/lib/film';
/**
 * Everything the page says, in one place, kept apart from how it looks, so a second
 * visual direction can be built from the same content. Every fact here comes from the
 * current site (reference/copy.md and its About, Facilities and Contact pages). Don't add
 * room counts, rates or timings: the owners haven't confirmed any. Guest reviews are copied
 * exactly as the old site shows them, spelling included; never edit their words.
 */
import photoSizes from './photo-sizes.json';

export type PhotoId = keyof typeof photoSizes;

export interface Credit {
  author: string;
  license: string;
  licenseUrl: string;
  source: string;
}

export interface Photo {
  id: PhotoId;
  alt: string;
  /** The short painted tag pinned to the photo. */
  label: string;
  /** Present only for photos that aren't the resort's own. */
  credit?: Credit;
}

const commons = (author: string, version: '3.0' | '4.0', file: string): Credit => ({
  author,
  license: `CC BY-SA ${version}`,
  licenseUrl: `https://creativecommons.org/licenses/by-sa/${version}/`,
  source: `https://commons.wikimedia.org/wiki/File:${file}`,
});

export const PHOTOS = {
  'sunset-palms': { alt: 'Sunset over the sea through coconut palms', label: 'Sunset, palms' },
  'sea-dusk': {
    alt: 'The Arabian Sea at dusk, deep blue under a pale band of light',
    label: 'The sea at dusk',
  },
  'sea-waves': { alt: 'Small evening waves rolling onto the sand', label: 'Evening waves' },
  'sunset-shore': {
    alt: 'An orange sunset sky reflected on the wet shore',
    label: 'Sunset on the shore',
  },
  'palms-path': {
    alt: 'Coconut palms over a paved garden path, with the sea behind',
    label: 'Palms and sea',
  },
  'balcony-swing': {
    alt: 'A hanging cane swing chair on a balcony that looks out over palms to the sea',
    label: 'Balcony swing',
  },
  sitout: {
    alt: 'A tiled sit-out terrace with stools, open on three sides to palms and the sea',
    label: 'Sit-out terrace',
  },
  'house-day': {
    alt: 'The white two-storey house on a green lawn among coconut palms',
    label: 'The house by day',
  },
  porch: {
    alt: 'The front porch seen from under the thatched gazebo, a car parked beside it',
    label: 'The porch',
  },
  'house-dusk': {
    alt: 'The house lit up at dusk above a paved courtyard',
    label: 'The house at dusk',
  },
  'house-night': {
    alt: 'The courtyard and house lit at night, with the gazebo beyond',
    label: 'The courtyard at night',
  },
  'house-lights': {
    alt: 'Strip lights on the trees and the house at night',
    label: 'Garden at night',
  },
  parking: { alt: 'A car parked on the paved drive beside the house', label: 'Parking' },
  'garden-gazebo': {
    alt: 'A thatched gazebo with stools on the lawn, a garden swing beside it',
    label: 'Gazebo and swing',
  },
  'garden-swing': {
    alt: 'The garden swing and gazebo on the lawn, with the sea beyond the palms',
    label: 'Garden swing',
  },
  'garden-lawn': { alt: 'The lawn leading to the thatched gazebo', label: 'The lawn' },
  'garden-path': { alt: 'A paved path beside the lawn under coconut palms', label: 'Garden path' },
  'bedroom-sea': {
    alt: 'A bedroom with two windows looking out to palms and the sea',
    label: 'Sea-view bedroom',
  },
  'bedroom-ac': {
    alt: 'An air-conditioned bedroom with a wooden bed and ceiling fan',
    label: 'Bedroom',
  },
  'bedroom-twin': { alt: 'A bedroom with a wooden double bed and wooden blinds', label: 'Bedroom' },
  'bedroom-bright': { alt: 'A bright bedroom with a wooden bed and two windows', label: 'Bedroom' },
  'bedroom-wardrobe': {
    alt: 'A bedroom with a double bed, wardrobe and dressing mirror',
    label: 'Bedroom',
  },
  'kitchenette-stove': {
    alt: 'A kitchenette with a stove, sink, cabinets and a fridge',
    label: 'Kitchenette',
  },
  'kitchenette-fridge': {
    alt: 'A kitchenette with a tall fridge, sink and wooden cabinets',
    label: 'Kitchenette',
  },
  sitting: { alt: 'A sitting area with a wooden bench and wooden blinds', label: 'Sitting area' },
  terrace: {
    alt: 'A wide tiled terrace with two stools, open to coconut palms and the sea',
    label: 'The terrace',
  },
  'shore-road': {
    alt: 'The beach road between green verges, running towards the sea at sunset',
    label: 'The beach road',
  },
  'sea-fence': {
    alt: 'The sea at sunset beyond a white fence, the beach road and coconut palms',
    label: 'The sea over the fence',
  },
  'kitchenette-counter': {
    alt: 'A kitchenette counter with a sink and wooden cabinets beside a panelled door',
    label: 'Kitchenette',
  },
  'sitting-room': {
    alt: 'A bright room with a wooden bench, and a bed seen through the doorway',
    label: 'Sitting area',
  },
  'bedroom-panel': {
    alt: 'A bedroom with a carved wooden bed, a wood-panelled wall and wooden blinds',
    label: 'Bedroom',
  },
  'beach-drive': {
    alt: 'Cars driving on the wide, flat sand of Muzhappilangad beach under a blue sky',
    label: 'Drive-in beach',
    credit: commons('Shagil Kannur', '4.0', 'Muzhappilangad_Beach_by_Shahil_Kannur.jpg'),
  },
  'beach-fisherman': {
    alt: 'A fisherman pushing his boat into the sea at sunset',
    label: 'Fisherman at sunset',
    credit: commons('Shagil Kannur', '4.0', 'Fisherman_at_Muzhappilangad_Beach.jpg'),
  },
  'beach-sunset': {
    alt: 'People standing in the shallows as the sun sets over Muzhappilangad beach',
    label: 'Beach at sunset',
    credit: commons('Shagil Kannur', '4.0', 'Muzhappilangad_Beach_3.jpg'),
  },
  'fort-walls': {
    alt: 'The laterite walls of Fort St. Angelo among coconut palms',
    label: 'Fort St. Angelo',
    credit: commons('Rajesh Kakkanatt', '3.0', 'Kannur-Fort-22.jpg'),
  },
  'fort-corridor': {
    alt: 'A long arched corridor inside Fort St. Angelo',
    label: 'Inside the fort',
    credit: commons('Mujeebcpy', '4.0', 'St._Angelo_Fort_kannur.jpg'),
  },
  'pythal-ridge': {
    alt: 'Green grassy ridges of Pythal Mala under monsoon clouds',
    label: 'Pythal Mala',
    credit: commons('Nativeplants garden', '4.0', 'Paithalmala_(92361).jpg'),
  },
} satisfies Record<PhotoId, Omit<Photo, 'id'>>;

export function photo(id: PhotoId): Photo {
  return { id, ...PHOTOS[id] };
}

export const PHONE_DISPLAY = '+91 89518 47310';
const PHONE_E164 = '918951847310';
/** Pre-filled so the first message already carries what the host needs to answer. */
const WHATSAPP_TEXT =
  "Hello, I'd like to ask about a stay at Corniche Beach Resort.\nDates: \nNumber of guests: ";

export const CONTACT = {
  name: 'Corniche Beach Resort',
  addressLines: ['Drive in beach, Muzhappilangad', 'Edakkad, Kerala 670662'],
  email: 'admin@cornichebeachresort.com',
  phoneDisplay: PHONE_DISPLAY,
  tel: `tel:+${PHONE_E164}`,
  whatsapp: `https://wa.me/${PHONE_E164}?text=${encodeURIComponent(WHATSAPP_TEXT)}`,
  map: 'https://www.google.com/maps/search/?api=1&query=Corniche+Beach+Resort+Muzhappilangad',
};

export const HERO = {
  name: 'Corniche Beach Resort',
  line: 'A seaside getaway on Muzhappilangad Drive-in Beach, Kannur.',
};

export interface Film {
  src: string;
  poster: string;
  title: string;
  description: string;
}

/** The resort's own videos (reference/videos), compressed and muted for the web. */
export const FILMS = {
  // Clear water meeting sand, from straight above: a 4K stock clip (Pexels 4782594, Jess Loiterton,
  // Pexels licence, no credit required), flipped so the sea sits behind the words, slowed to 0.8x.
  // A 13 s loop whose last 4 s dissolve into its first, at the closest surf match in the clip
  // (encode script: .cache/stock/encode-bloop.sh). Never presented as the resort's own beach.
  hero: {
    files: {
      tall: {
        av1: '/video/hero-tall.av1.mp4',
        hevc: '/video/hero-tall.hevc.mp4',
        h264: '/video/hero-tall.mp4',
      },
      wideLarge: {
        av1: '/video/hero-1440.av1.mp4',
        hevc: '/video/hero-1440.hevc.mp4',
        h264: '/video/hero-1440.mp4',
      },
      wide: {
        av1: '/video/hero-1080.av1.mp4',
        hevc: '/video/hero-1080.hevc.mp4',
        h264: '/video/hero-1080.mp4',
      },
      wideSmall: {
        av1: '/video/hero-720.av1.mp4',
        hevc: '/video/hero-720.hevc.mp4',
        h264: '/video/hero-720.mp4',
      },
    },
    poster: '/video/hero-poster.webp',
  },
  seaToDoor: {
    src: '/video/sea-to-door.mp4',
    poster: '/video/sea-to-door-poster.webp',
    title: 'From the surf to the house',
    description: 'A drone flight from the waves, over the beach road and the palms, to the house.',
  },
  balcony: {
    src: '/video/balcony.mp4',
    poster: '/video/balcony-poster.webp',
    title: 'The balcony',
    description: 'A walk along the balcony, with the sea beyond the palms.',
  },
} satisfies {
  hero: { files: HeroFiles; poster: string };
  seaToDoor: Film;
  balcony: Film;
};

export const WELCOME = {
  heading: 'Experience tranquility',
  body: 'Situated in front of Muzhappilangad Drive-in Beach, Corniche Beach Resort is a holiday home with a garden, a terrace and room service for your convenience. WiFi and private parking are free.',
  photos: ['house-dusk'] as PhotoId[],
};

export const STAY = {
  heading: 'Quality stay with us',
  lines: [
    'Units are air conditioned and include a seating and/or dining area.',
    'Every unit has a fully equipped kitchenette, so you can cook your own meals.',
    'Asian and halal breakfast options are served each morning.',
    'Garden, terrace and room service.',
    'Diving and fishing are possible nearby, and we can arrange a rental car to explore the area.',
  ],
  photos: ['bedroom-sea', 'kitchenette-stove', 'sitout'] as PhotoId[],
};

export type FacilityIcon = 'waves' | 'wifi' | 'snowflake' | 'utensils' | 'car' | 'shirt';

export const FACILITIES: { name: string; detail: string[]; icon: FacilityIcon }[] = [
  {
    name: 'Sea view',
    detail: ['Watch the sea through your room window.', 'A garden and a terrace to sit out in.'],
    icon: 'waves',
  },
  {
    name: 'WiFi with power backup',
    detail: ['High-speed WiFi, free of charge.', 'Full-time power backup.'],
    icon: 'wifi',
  },
  {
    name: 'Air conditioning',
    detail: ['Air conditioning in every unit.', 'Each unit has a seating and/or dining area.'],
    icon: 'snowflake',
  },
  {
    name: 'Homely food',
    detail: [
      'Asian and halal breakfast options each morning, and room service.',
      'A fully equipped kitchenette in every unit.',
    ],
    icon: 'utensils',
  },
  {
    name: 'Parking',
    detail: ['Large, comfortable private parking, free of charge.', 'Car rental can be arranged.'],
    icon: 'car',
  },
  {
    name: 'Laundry service',
    detail: ['We provide laundry service.'],
    icon: 'shirt',
  },
];

/**
 * What guests wrote, exactly as the old site's About page shows it (spelling and all).
 * The site gives a name, sometimes a country, and no stars or source, so neither do we.
 */
export const REVIEWS: { quote: string; name: string; from?: string }[] = [
  {
    quote:
      'Amazing place for a comfortable stay. The location is beautiful, you can hear and watch the sea from the room/balcony. The place might not be very luxiourous, but it is neat, safe and comfortable. The host is very cordial, the folks at the property who got us tea and arranged for meals were also very hospitable. Even the food was authentic and hygienic. Would definitely recommend and visit again!',
    name: 'Chandini M',
    from: 'India',
  },
  {
    quote:
      'A very good home stay.. the caretaker is good and the food provided is homely. Muzhapilangad is a small place and no good eateries in the place otherwise. One have to go thalaserry or kannur.. the place has got one room in the ground abd upper floor with a sea view. The beach is about 4 kms length and Asia’s longest drive in Beach.. an unique beach',
    name: 'Franklin S',
    from: 'India',
  },
  {
    quote:
      'The very best home stay at the Asia’s longest drive in beach. The hosts were awesome, very beautiful view from the balcony, the very best place for family enjoyment at the beach which is so child friendly that even a 3 year old can swim in the sea safely with floats. Food is heavenly, home cooked, hygienic and very affordable. Sea food is the best, caught fresh from the sea and served fresh immediately. Must visit for any beach lover with a drive in option not available any where else in India I think. Kudos to the owner for a pleasant serene stay',
    name: 'M S',
  },
];

/** Distances from the old site's About page. */
export const GETTING_HERE: { place: string; distance: string }[] = [
  { place: 'Thalassery Railway Station', distance: '10 km' },
  { place: 'Kannur Railway Station', distance: '16 km' },
  { place: 'Kannur International Airport', distance: '30 km' },
];

export const PLACES: { id: string; name: string; where: string; text: string; photo: PhotoId }[] = [
  {
    id: 'beach',
    name: 'Muzhappilangad Beach',
    where: 'Right in front',
    text: 'Considered the longest drive-in beach in Asia, and featured among the top six beaches for driving in the world.',
    photo: 'beach-sunset',
  },
  {
    id: 'fort',
    name: 'Fort St. Angelo',
    where: 'Kannur',
    text: 'Built in 1505 by the first Portuguese Viceroy, Dom Francisco de Almeida, with the permission of the Kolathiris, on a promontory jutting into the Lakshadweep Sea.',
    photo: 'fort-walls',
  },
  {
    id: 'pythal',
    name: 'Pythal Mala',
    where: 'Kerala–Karnataka border',
    text: 'An enchanting hill station 4,500 ft above sea level, rich in flora and fauna. It is a 6 km trek to the top.',
    photo: 'pythal-ridge',
  },
];

export const GALLERY: { title: string; photos: PhotoId[] }[] = [
  {
    title: 'The sea',
    photos: [
      'sea-dusk',
      'sea-fence',
      'sunset-shore',
      'sunset-palms',
      'shore-road',
      'sea-waves',
      'palms-path',
      'beach-fisherman',
    ],
  },
  {
    title: 'The house and garden',
    photos: [
      'house-dusk',
      'house-day',
      'garden-gazebo',
      'porch',
      'garden-lawn',
      'garden-swing',
      'garden-path',
      'house-lights',
      'parking',
    ],
  },
  {
    title: 'Rooms and terraces',
    photos: [
      'bedroom-sea',
      'terrace',
      'bedroom-ac',
      'balcony-swing',
      'kitchenette-stove',
      'sitout',
      'bedroom-twin',
      'bedroom-panel',
      'bedroom-wardrobe',
      'sitting',
      'sitting-room',
      'kitchenette-counter',
      'kitchenette-fridge',
      'bedroom-bright',
    ],
  },
];

export const NAV = [
  { href: '/about', label: 'About' },
  { href: '/stay', label: 'Stay' },
  { href: '/gallery', label: 'Gallery' },
  { href: '/explore', label: 'Explore' },
  { href: '/contact', label: 'Contact' },
];

/** Every credited photo the page uses, for the footer's credits list. */
export function credits(): Photo[] {
  return (Object.keys(PHOTOS) as PhotoId[]).map(photo).filter((p) => p.credit);
}

/** The four facts on the hero's glass strip: what a family checks first. */
/** The hero's facts; `short` is the phone's wording, the same fact in fewer words. */
export const QUICK_FACTS: { label: string; short: string; icon: FacilityIcon }[] = [
  { label: 'In front of the drive-in beach', short: 'Facing the beach', icon: 'waves' },
  { label: 'Sea-view, air-conditioned rooms', short: 'Sea-view AC rooms', icon: 'snowflake' },
  { label: 'Asian and halal breakfast', short: 'Halal breakfast', icon: 'utensils' },
  { label: 'Free WiFi and parking', short: 'Free WiFi, parking', icon: 'wifi' },
];

/** Home, second screen: the house itself, as a wall of pinned prints. */
export const GLANCE = {
  heading: 'A white house among the palms, facing the sea',
  body: 'A holiday home in front of Muzhappilangad Drive-in Beach, with a garden, a terrace and room service. Air-conditioned rooms, a kitchenette in every unit, and breakfast each morning.',
  photos: [
    'house-dusk',
    'balcony-swing',
    'bedroom-sea',
    'garden-gazebo',
    'sunset-palms',
  ] as PhotoId[],
};

export type TourIcon = 'bed' | 'cooking' | 'sofa' | 'trees';

/** Home and Stay: the house room by room, one tab per part of it. */
export const TOUR: {
  key: string;
  title: string;
  text: string;
  icon: TourIcon;
  photos: PhotoId[];
}[] = [
  {
    key: 'bedrooms',
    title: 'Bedrooms',
    text: 'Air-conditioned, with a seating and/or dining area. Watch the sea through your room window.',
    icon: 'bed',
    photos: [
      'bedroom-sea',
      'bedroom-panel',
      'bedroom-wardrobe',
      'bedroom-ac',
      'bedroom-twin',
      'bedroom-bright',
    ],
  },
  {
    key: 'kitchen',
    title: 'Kitchenette',
    text: 'A fully equipped kitchenette in every unit, so you can cook your own meals. Asian and halal breakfast is served each morning.',
    icon: 'cooking',
    photos: [
      'kitchenette-stove',
      'kitchenette-counter',
      'kitchenette-fridge',
      'sitting-room',
      'sitting',
    ],
  },
  {
    key: 'terraces',
    title: 'Balcony and terrace',
    text: 'A balcony swing and a sit-out terrace, open to the palms and the sea.',
    icon: 'sofa',
    photos: ['terrace', 'balcony-swing', 'sitout', 'sea-fence', 'palms-path'],
  },
  {
    key: 'garden',
    title: 'Garden and grounds',
    text: 'A lawn with a thatched gazebo and garden swing, lit up at night, and large private parking, free of charge.',
    icon: 'trees',
    photos: ['garden-gazebo', 'garden-swing', 'house-night', 'garden-lawn', 'parking'],
  },
];
