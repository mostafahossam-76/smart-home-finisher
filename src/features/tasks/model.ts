import { loadData, saveData } from '@/services/storage';

// Model: the finishing task data, how it is saved,
// the rules a new task must follow, and the progress calculation.

export const TASKS_KEY = '@smart_home_tasks_by_project';

export type FinishingTask = {
  id: string;
  projectId: string;
  title: string;
  deadline: string; // saved as YYYY-MM-DD, or '' when there is no deadline
  completed: boolean;
};

// Tasks are saved grouped by project id.
export type TasksByProject = Record<string, FinishingTask[]>;

export type Progress = {
  completed: number;
  total: number;
  percent: number;
};

export type TaskFormErrors = {
  title?: string;
  deadline?: string;
};

export const DEFAULT_TASKS = [
  'Measure rooms',
  'Choose floor tiles',
  'Paint walls',
  'Install lighting',
  'Install flooring',
  'Final inspection',
];

export function loadTasks(): Promise<TasksByProject> {
  return loadData<TasksByProject>(TASKS_KEY, {});
}

export function saveTasks(tasks: TasksByProject): Promise<void> {
  return saveData(TASKS_KEY, tasks);
}

export function calculateProgress(tasks: FinishingTask[]): Progress {
  const completed = tasks.filter(task => task.completed).length;
  const total = tasks.length;
  const percent = total === 0 ? 0 : Math.round((completed / total) * 100);

  return { completed, total, percent };
}

// Checks a date typed as 8 digits, e.g. 20261215.
export function isValidDate(value: string): boolean {
  if (!/^\d{8}$/.test(value)) return false;

  const year = Number(value.slice(0, 4));
  const month = Number(value.slice(4, 6));
  const day = Number(value.slice(6, 8));
  const date = new Date(year, month - 1, day);

  return (
    date.getFullYear() === year &&
    date.getMonth() === month - 1 &&
    date.getDate() === day
  );
}

// 20261215 -> 2026-12-15
export function formatDeadline(value: string): string {
  if (!/^\d{8}$/.test(value)) return value;

  return `${value.slice(0, 4)}-${value.slice(4, 6)}-${value.slice(6, 8)}`;
}

export function isOverdue(task: FinishingTask, today: Date = new Date()) {
  const digits = task.deadline.replace(/-/g, '');

  if (task.completed || !isValidDate(digits)) {
    return false;
  }

  const endOfDeadline = new Date(
    Number(digits.slice(0, 4)),
    Number(digits.slice(4, 6)) - 1,
    Number(digits.slice(6, 8)),
    23,
    59,
    59
  );

  return endOfDeadline < today;
}

export function validateTaskForm(
  title: string,
  deadline: string
): TaskFormErrors {
  const errors: TaskFormErrors = {};

  if (!title.trim()) {
    errors.title = 'Enter a task name.';
  } else if (title.trim().length > 60) {
    errors.title = 'The task name must be 60 characters or less.';
  }

  if (deadline && deadline.length !== 8) {
    errors.deadline = 'Enter 8 digits in YYYYMMDD format, e.g. 20261215.';
  } else if (deadline && !isValidDate(deadline)) {
    errors.deadline = 'This date does not exist. Example: 20261215.';
  }

  return errors;
}

export function createTask(
  projectId: string,
  title: string,
  deadline: string
): FinishingTask {
  return {
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    projectId,
    title: title.trim(),
    deadline: deadline ? formatDeadline(deadline) : '',
    completed: false,
  };
}

// Returns the suggested tasks that the project does not have yet.
export function buildSuggestedTasks(
  projectId: string,
  existingTasks: FinishingTask[]
): FinishingTask[] {
  const existing = new Set(
    existingTasks.map(task => task.title.toLowerCase())
  );

  return DEFAULT_TASKS.filter(
    title => !existing.has(title.toLowerCase())
  ).map((title, index) => ({
    ...createTask(projectId, title, ''),
    id: `${Date.now()}-${index}-${Math.random().toString(36).slice(2, 8)}`,
  }));
}

export type TaskFilter = 'All' | 'To do' | 'Done';

export const TASK_FILTERS: TaskFilter[] = ['All', 'To do', 'Done'];

// Keeps the tasks that match the filter, with unfinished tasks first
// and the closest deadline at the top. Tasks with no deadline go last.
export function filterAndSortTasks(
  tasks: FinishingTask[],
  filter: TaskFilter
): FinishingTask[] {
  const matching = tasks.filter(task => {
    if (filter === 'To do') return !task.completed;
    if (filter === 'Done') return task.completed;
    return true;
  });

  return [...matching].sort((a, b) => {
    if (a.completed !== b.completed) {
      return a.completed ? 1 : -1;
    }

    const aDeadline = a.deadline || '9999-99-99';
    const bDeadline = b.deadline || '9999-99-99';
    return aDeadline.localeCompare(bDeadline);
  });
}
