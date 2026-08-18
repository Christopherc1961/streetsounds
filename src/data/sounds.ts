export type SoundCategory = 'Traffic' | 'Nature' | 'People' | 'Transit' | 'Market';

export interface StreetSound {
  id: string;
  title: string;
  location: string;
  category: SoundCategory;
  /** Length of the clip in seconds. */
  durationSec: number;
  emoji: string;
}

export const CATEGORIES: readonly SoundCategory[] = [
  'Traffic',
  'Nature',
  'People',
  'Transit',
  'Market',
];

export const SOUNDS: readonly StreetSound[] = [
  {
    id: 'nyc-crosswalk',
    title: 'Crosswalk Countdown',
    location: 'Manhattan, New York',
    category: 'Traffic',
    durationSec: 42,
    emoji: '🚦',
  },
  {
    id: 'paris-fountain',
    title: 'Tuileries Fountain',
    location: 'Paris, France',
    category: 'Nature',
    durationSec: 58,
    emoji: '⛲',
  },
  {
    id: 'tokyo-subway',
    title: 'Yamanote Line Chime',
    location: 'Shibuya, Tokyo',
    category: 'Transit',
    durationSec: 33,
    emoji: '🚉',
  },
  {
    id: 'marrakech-souk',
    title: 'Souk at Dusk',
    location: 'Marrakech, Morocco',
    category: 'Market',
    durationSec: 71,
    emoji: '🧺',
  },
  {
    id: 'london-buskers',
    title: 'Underground Buskers',
    location: 'Camden, London',
    category: 'People',
    durationSec: 64,
    emoji: '🎸',
  },
  {
    id: 'rio-birds',
    title: 'Morning Birds, Lapa',
    location: 'Rio de Janeiro, Brazil',
    category: 'Nature',
    durationSec: 49,
    emoji: '🐦',
  },
  {
    id: 'rome-vespa',
    title: 'Vespa Alley',
    location: 'Trastevere, Rome',
    category: 'Traffic',
    durationSec: 37,
    emoji: '🛵',
  },
  {
    id: 'mumbai-platform',
    title: 'Platform No. 3',
    location: 'Mumbai, India',
    category: 'Transit',
    durationSec: 55,
    emoji: '🚂',
  },
];
