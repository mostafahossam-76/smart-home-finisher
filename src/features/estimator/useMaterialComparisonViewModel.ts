import { useState } from 'react';

import { compareMaterials, MATERIALS } from './model';

// ViewModel for the Material Comparison screen (MVVM).
// It keeps which two materials are chosen and works out the comparison
// with the rules from the estimator model.

export function useMaterialComparisonViewModel() {
  const [firstId, setFirstId] = useState(MATERIALS[0].id);
  const [secondId, setSecondId] = useState(MATERIALS[1].id);

  const first = MATERIALS.find(material => material.id === firstId) ?? MATERIALS[0];
  const second = MATERIALS.find(material => material.id === secondId) ?? MATERIALS[1];

  // Comparing a material with itself tells the user nothing,
  // so the screen shows a message instead of the results.
  const sameMaterial = first.id === second.id;
  const comparison = compareMaterials(first, second);

  return {
    materials: MATERIALS,
    firstId,
    secondId,
    selectFirst: setFirstId,
    selectSecond: setSecondId,
    first,
    second,
    sameMaterial,
    comparison,
  };
}
