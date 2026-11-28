import { BedDouble, Car, CookingPot, Shirt, Snowflake, Sofa, Trees, Utensils, Waves, Wifi } from 'lucide-react';
import type { FacilityIcon, TourIcon } from '@/content/resort';

const ICONS = {
  waves: Waves,
  wifi: Wifi,
  snowflake: Snowflake,
  utensils: Utensils,
  car: Car,
  shirt: Shirt,
  bed: BedDouble,
  cooking: CookingPot,
  sofa: Sofa,
  trees: Trees,
} satisfies Record<FacilityIcon | TourIcon, typeof Waves>;

/** One thin line icon from the site's single set (Lucide, ISC licence). */
export function Icon({ name, size = 22 }: { name: FacilityIcon | TourIcon; size?: number }) {
  const Glyph = ICONS[name];
  return <Glyph size={size} strokeWidth={1.25} aria-hidden="true" />;
}
