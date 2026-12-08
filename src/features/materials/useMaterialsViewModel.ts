import { useCallback, useEffect, useState } from 'react';

import { showMessage } from '@/shared/messages';
import {
  calculateTotal,
  changeQuantity,
  filterMaterials,
  loadFavorites,
  loadQuantities,
  MATERIALS,
  MAX_QUANTITY,
  Quantities,
  saveFavorites,
  saveQuantities,
  Tab,
  toggleFavorite,
} from './model';

// ViewModel for the Materials screens (MVVM).
// It keeps the tab, search and category, and loads and saves
// My List and Saved so they are kept after the app is closed.

export function useMaterialsViewModel() {
  const [tab, setTab] = useState<Tab>('Catalog');
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [quantities, setQuantities] = useState<Quantities>({});
  const [favorites, setFavorites] = useState<number[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);

  const refresh = useCallback(async () => {
    setLoading(true);

    try {
      const [savedQuantities, savedFavorites] = await Promise.all([
        loadQuantities(),
        loadFavorites(),
      ]);
      setQuantities(savedQuantities);
      setFavorites(savedFavorites);
      setLoadError(null);
    } catch {
      setLoadError('Your material list could not be loaded.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refresh();
  }, [refresh]);

  const filteredMaterials = filterMaterials(search, category);
  const selectedMaterials = MATERIALS.filter(material => (quantities[material.id] ?? 0) > 0);
  const savedMaterials = MATERIALS.filter(material => favorites.includes(material.id));
  const total = calculateTotal(quantities);

  const displayedMaterials =
    tab === 'Catalog' ? filteredMaterials : tab === 'My List' ? selectedMaterials : savedMaterials;

  const updateQuantity = async (id: number, amount: number) => {
    if (amount > 0 && (quantities[id] ?? 0) >= MAX_QUANTITY) {
      showMessage('Limit reached', `You can add up to ${MAX_QUANTITY} of one material.`);
      return;
    }

    const previous = quantities;
    const updated = changeQuantity(quantities, id, amount);
    setQuantities(updated); // show the change straight away

    try {
      await saveQuantities(updated);
    } catch {
      setQuantities(previous); // undo it if it could not be saved
      showMessage('Save failed', 'Your list could not be saved. Please try again.');
    }
  };

  const updateFavorite = async (id: number) => {
    const previous = favorites;
    const updated = toggleFavorite(favorites, id);
    setFavorites(updated);

    try {
      await saveFavorites(updated);
    } catch {
      setFavorites(previous);
      showMessage('Save failed', 'Your saved materials could not be saved. Please try again.');
    }
  };

  return {
    tab,
    setTab,
    search,
    setSearch,
    category,
    setCategory,
    quantities,
    favorites,
    selectedMaterials,
    savedMaterials,
    displayedMaterials,
    total,
    loading,
    loadError,
    refresh,
    changeQuantity: updateQuantity,
    toggleFavorite: updateFavorite,
  };
}
