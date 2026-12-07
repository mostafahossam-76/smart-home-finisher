import { PlaceResult } from '@/services/placesApi';

// Model: the store types the user can search for,
// how the search text is built, and the Store data shown on screen.

export type Store = {
  id: string;
  name: string;
  address: string;
  mapsUrl: string;
};

export type StoreCategory = {
  label: string;
  search: string; // what is sent to Google
};

export const STORE_CATEGORIES: StoreCategory[] = [
  { label: '🎨 Paint', search: 'paint store' },
  { label: '🧱 Tiles', search: 'ceramic and tiles store' },
  { label: '🔧 Hardware', search: 'hardware store' },
  { label: '💡 Lighting', search: 'lighting store' },
];

// e.g. "paint store in New Cairo"
export function buildStoreQuery(category: StoreCategory, location: string): string {
  return `${category.search} in ${location.trim()}`;
}

// Turns Google's answer into the simple Store type used by the screen.
export function toStore(place: PlaceResult): Store {
  return {
    id: place.id,
    name: place.displayName?.text ?? 'Unnamed store',
    address: place.formattedAddress ?? 'Address not available',
    mapsUrl: place.googleMapsUri ?? '',
  };
}
