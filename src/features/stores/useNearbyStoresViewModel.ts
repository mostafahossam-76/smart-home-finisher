import { useCallback, useEffect, useState } from 'react';
import { Linking } from 'react-native';

import { Project } from '@/features/projects/model';
import { searchPlaces } from '@/services/placesApi';
import { showMessage } from '@/shared/messages';
import { buildStoreQuery, Store, STORE_CATEGORIES, StoreCategory, toStore } from './model';

// ViewModel for the Nearby Stores screen.
// It searches Google Places for finishing stores in the project's location.

export function useNearbyStoresViewModel(project: Project) {
  const [category, setCategory] = useState<StoreCategory>(STORE_CATEGORIES[0]);
  const [stores, setStores] = useState<Store[]>([]);
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const hasLocation = project.location.trim().length > 0;

  const search = useCallback(async () => {
    if (!hasLocation) return;

    setLoading(true);
    setErrorMessage(null);

    try {
      const places = await searchPlaces(buildStoreQuery(category, project.location));
      setStores(places.map(toStore));
    } catch (error) {
      setStores([]);
      setErrorMessage(
        error instanceof Error
          ? error.message
          : 'Could not load stores. Check your internet connection.'
      );
    } finally {
      setLoading(false);
    }
  }, [category, hasLocation, project.location]);

  // Search again every time the user picks another store type.
  useEffect(() => {
    search();
  }, [search]);

  const openInMaps = async (store: Store) => {
    if (!store.mapsUrl) {
      showMessage('No map link', 'Google Maps has no link for this store.');
      return;
    }

    try {
      await Linking.openURL(store.mapsUrl);
    } catch {
      showMessage('Could not open', 'Google Maps could not be opened.');
    }
  };

  return {
    category,
    setCategory,
    stores,
    loading,
    errorMessage,
    hasLocation,
    search,
    openInMaps,
  };
}
