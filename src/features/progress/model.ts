import { loadData, saveData } from '@/services/storage';

// Model for the Progress Tracker: the room checklist, how it is saved,
// and the progress maths for the whole home and for each room.

export const CHECKLIST_KEY = '@smart_home_room_checklist';

export const ROOMS = ['Living Room', 'Kitchen', 'Bathroom'];

export type RoomTask = {
  id: number;
  title: string;
  room: string;
  done: boolean;
};

export type RoomProgress = {
  completed: number;
  total: number;
  percent: number;
};

// The starting checklist, used the first time the screen is opened.
export const DEFAULT_CHECKLIST: RoomTask[] = [
  { id: 1, title: 'Choose floor tiles', room: 'Living Room', done: true },
  { id: 2, title: 'Paint the walls', room: 'Living Room', done: true },
  { id: 3, title: 'Install lighting', room: 'Living Room', done: false },
  { id: 4, title: 'Choose kitchen cabinets', room: 'Kitchen', done: true },
  { id: 5, title: 'Install kitchen flooring', room: 'Kitchen', done: false },
  { id: 6, title: 'Choose bathroom tiles', room: 'Bathroom', done: false },
];

// Works for any list; an empty list is 0% instead of dividing by zero.
export function calculateProgress(tasks: RoomTask[]): RoomProgress {
  const completed = tasks.filter(task => task.done).length;
  const total = tasks.length;

  return {
    completed,
    total,
    percent: total === 0 ? 0 : Math.round((completed / total) * 100),
  };
}

export function getRoomProgress(tasks: RoomTask[], room: string): RoomProgress {
  return calculateProgress(tasks.filter(task => task.room === room));
}

// Returns a new list with one task ticked or unticked (the old list is not changed).
export function toggleTask(tasks: RoomTask[], id: number): RoomTask[] {
  return tasks.map(task => (task.id === id ? { ...task, done: !task.done } : task));
}

export function loadChecklist(): Promise<RoomTask[]> {
  return loadData<RoomTask[]>(CHECKLIST_KEY, DEFAULT_CHECKLIST);
}

export function saveChecklist(tasks: RoomTask[]): Promise<void> {
  return saveData(CHECKLIST_KEY, tasks);
}
