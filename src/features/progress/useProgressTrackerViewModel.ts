import { useCallback, useEffect, useState } from 'react';

import { showMessage } from '@/shared/messages';
import {
  calculateProgress,
  getRoomProgress,
  loadChecklist,
  RoomTask,
  ROOMS,
  saveChecklist,
  toggleTask,
} from './model';

// ViewModel for the Progress Tracker (MVVM).
// It loads the saved checklist, works out the progress,
// and saves every tick so it is kept after the app is closed.

export function useProgressTrackerViewModel() {
  const [tasks, setTasks] = useState<RoomTask[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);

  const refresh = useCallback(async () => {
    setLoading(true);

    try {
      setTasks(await loadChecklist());
      setLoadError(null);
    } catch {
      setLoadError('Your checklist could not be loaded.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refresh();
  }, [refresh]);

  const overall = calculateProgress(tasks);
  const rooms = ROOMS.map(room => ({ room, ...getRoomProgress(tasks, room) }));

  const toggle = async (id: number) => {
    const previous = tasks;
    const updated = toggleTask(tasks, id);
    setTasks(updated); // show the tick straight away

    try {
      await saveChecklist(updated);
    } catch {
      setTasks(previous); // undo the tick if it could not be saved
      showMessage('Save failed', 'Your change could not be saved. Please try again.');
    }
  };

  return { tasks, overall, rooms, loading, loadError, refresh, toggle };
}
