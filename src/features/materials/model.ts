import { loadData, saveData } from '@/services/storage';

// Model for the Materials screens (Catalog / My List / Saved):
// the material data, the rules for the list, and how the list is saved.

export const LIST_KEY = '@smart_home_material_list';
export const FAVORITES_KEY = '@smart_home_favorite_materials';

// The most of one material that can be added to My List.
export const MAX_QUANTITY = 99;

export type Material = {
  id: number;
  name: string;
  category: string;
  price: number;
  unit: string;
  image: string;
};

// material id -> how many the user wants
export type Quantities = Record<number, number>;

export type Tab = 'Catalog' | 'My List' | 'Saved';

export const TABS: Tab[] = ['Catalog', 'My List', 'Saved'];

export const CATEGORIES = ['All', 'Tiles', 'Paint', 'Flooring', 'Lighting'];

export const MATERIALS: Material[] = [
  {
    id: 1,
    name: 'Ceramic Floor Tiles',
    category: 'Tiles',
    price: 280,
    unit: 'm²',
    image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800',
  },
  {
    id: 2,
    name: 'Interior Wall Paint',
    category: 'Paint',
    price: 650,
    unit: 'can',
    image: 'https://images.unsplash.com/photo-1562259949-e8e7689d7828?w=800',
  },
  {
    id: 3,
    name: 'Wooden Flooring',
    category: 'Flooring',
    price: 450,
    unit: 'm²',
    image: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=800',
  },
  {
    id: 4,
    name: 'Modern Ceiling Light',
    category: 'Lighting',
    price: 1200,
    unit: 'piece',
    image: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=800',
  },
  {
    id: 5,
    name: 'Bathroom Wall Tiles',
    category: 'Tiles',
    price: 320,
    unit: 'm²',
    image: 'https://images.unsplash.com/photo-1620626011761-996317b8d101?w=800',
  },
];

// Catalog search: matches the name, ignores capital letters and extra spaces.
export function filterMaterials(search: string, category: string): Material[] {
  const text = search.trim().toLowerCase();

  return MATERIALS.filter(material => {
    const matchesCategory = category === 'All' || material.category === category;
    const matchesSearch = material.name.toLowerCase().includes(text);

    return matchesCategory && matchesSearch;
  });
}

// Adds or removes an amount; at 0 the material leaves the list,
// and it never goes above MAX_QUANTITY.
export function changeQuantity(quantities: Quantities, id: number, amount: number): Quantities {
  const next = Math.min((quantities[id] ?? 0) + amount, MAX_QUANTITY);
  const updated = { ...quantities };

  if (next <= 0) {
    delete updated[id];
  } else {
    updated[id] = next;
  }

  return updated;
}

export function toggleFavorite(favorites: number[], id: number): number[] {
  return favorites.includes(id)
    ? favorites.filter(favoriteId => favoriteId !== id)
    : [...favorites, id];
}

export function calculateTotal(quantities: Quantities): number {
  return MATERIALS.reduce(
    (sum, material) => sum + material.price * (quantities[material.id] ?? 0),
    0
  );
}

export function formatPrice(price: number): string {
  return `EGP ${price.toLocaleString('en-US')}`;
}

export function loadQuantities(): Promise<Quantities> {
  return loadData<Quantities>(LIST_KEY, {});
}

export function saveQuantities(quantities: Quantities): Promise<void> {
  return saveData(LIST_KEY, quantities);
}

export function loadFavorites(): Promise<number[]> {
  return loadData<number[]>(FAVORITES_KEY, []);
}

export function saveFavorites(favorites: number[]): Promise<void> {
  return saveData(FAVORITES_KEY, favorites);
}
