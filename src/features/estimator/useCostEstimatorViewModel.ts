import { useCallback, useEffect, useState } from 'react';

import { confirmAction, showMessage } from '@/shared/messages';
import {
  calculateTotal,
  createEstimate,
  Estimate,
  findMaterial,
  loadEstimates,
  saveEstimates,
  validateArea,
} from './model';

// ViewModel for the Cost Estimator (MVVM).
// It keeps what the user typed, checks the area, works out the total,
// and loads / saves / deletes the saved estimates.

export function useCostEstimatorViewModel() {
  const [materialId, setMaterialId] = useState('ceramic');
  const [areaText, setAreaText] = useState('50');
  const [estimates, setEstimates] = useState<Estimate[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);

  const material = findMaterial(materialId);
  const areaError = validateArea(areaText);
  const total = areaError ? 0 : calculateTotal(Number(areaText), material.price);

  const refresh = useCallback(async () => {
    setLoading(true);

    try {
      setEstimates(await loadEstimates());
      setLoadError(null);
    } catch {
      setLoadError('Your saved estimates could not be loaded.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refresh();
  }, [refresh]);

  // Only digits and one dot can be typed, as before.
  const updateArea = (value: string) => {
    setAreaText(value.replace(/[^0-9.]/g, '').replace(/(\..*)\./g, '$1'));
  };

  const saveEstimate = async () => {
    if (areaError) {
      showMessage('Check the area', areaError);
      return;
    }

    const updated = [createEstimate(material, Number(areaText)), ...estimates];

    try {
      await saveEstimates(updated);
      setEstimates(updated);
      showMessage('Estimate saved', `${material.name}: ${total.toLocaleString('en-US')} EGP`);
    } catch {
      showMessage('Save failed', 'The estimate could not be saved. Please try again.');
    }
  };

  const deleteEstimate = (estimate: Estimate) => {
    confirmAction(
      'Delete estimate?',
      `${estimate.materialName}, ${estimate.area} m² will be removed.`,
      'Delete',
      async () => {
        const updated = estimates.filter(item => item.id !== estimate.id);

        try {
          await saveEstimates(updated);
          setEstimates(updated);
        } catch {
          showMessage('Delete failed', 'The estimate could not be deleted. Please try again.');
        }
      }
    );
  };

  return {
    material,
    materialId,
    setMaterialId,
    areaText,
    areaError,
    updateArea,
    total,
    estimates,
    loading,
    loadError,
    refresh,
    saveEstimate,
    deleteEstimate,
  };
}
