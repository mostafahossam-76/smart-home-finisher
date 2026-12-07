import { loadData, saveData } from '@/services/storage';

// Model for Mostafa's planning tools (Cost Estimator and Material Comparison):
// the materials, the rules for the area, the cost maths and the saved estimates.

export const ESTIMATES_KEY = '@smart_home_estimates';

export type FinishingMaterial = {
  id: string;
  name: string; // full name, e.g. "Ceramic Tiles"
  shortName: string; // short name used on the estimator buttons
  price: number; // EGP per m²
  durability: number; // out of 10
  maintenance: 'Easy' | 'Medium' | 'High';
};

// One list for both screens, so a price is changed in one place only.
export const MATERIALS: FinishingMaterial[] = [
  { id: 'ceramic', name: 'Ceramic Tiles', shortName: 'Ceramic', price: 350, durability: 7, maintenance: 'Easy' },
  { id: 'porcelain', name: 'Porcelain Tiles', shortName: 'Porcelain', price: 550, durability: 9, maintenance: 'Easy' },
  { id: 'marble', name: 'Marble', shortName: 'Marble', price: 1200, durability: 9, maintenance: 'High' },
];

export const MAX_AREA = 10000;

// A saved estimate (Cost Estimator's "Save estimate" button).
export type Estimate = {
  id: string;
  materialId: string;
  materialName: string;
  area: number;
  pricePerM2: number;
  total: number;
  createdAt: string;
};

export function findMaterial(id: string): FinishingMaterial {
  return MATERIALS.find(material => material.id === id) ?? MATERIALS[0];
}

// Returns an error message for the area box, or undefined when it is fine.
export function validateArea(text: string): string | undefined {
  if (!text.trim()) {
    return 'Enter the area in m².';
  }

  const area = Number(text);

  if (!Number.isFinite(area) || area <= 0) {
    return 'The area must be a number greater than 0.';
  }

  if (area > MAX_AREA) {
    return `The area must be ${MAX_AREA.toLocaleString('en-US')} m² or less.`;
  }

  return undefined;
}

export function calculateTotal(area: number, pricePerM2: number): number {
  return Math.round(area * pricePerM2);
}

// Compares two materials by price, e.g. "Ceramic Tiles is cheaper."
export function compareMaterials(a: FinishingMaterial, b: FinishingMaterial) {
  return {
    priceDifference: Math.abs(a.price - b.price),
    cheaperName: a.price === b.price ? null : a.price < b.price ? a.name : b.name,
  };
}

export function createEstimate(material: FinishingMaterial, area: number): Estimate {
  return {
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    materialId: material.id,
    materialName: material.name,
    area,
    pricePerM2: material.price,
    total: calculateTotal(area, material.price),
    createdAt: new Date().toISOString(),
  };
}

export function loadEstimates(): Promise<Estimate[]> {
  return loadData<Estimate[]>(ESTIMATES_KEY, []);
}

export function saveEstimates(estimates: Estimate[]): Promise<void> {
  return saveData(ESTIMATES_KEY, estimates);
}
