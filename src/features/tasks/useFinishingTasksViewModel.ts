import { useCallback, useEffect, useState } from 'react';

import { confirmAction, showMessage } from '@/shared/messages';
import { loadProjects, Project } from '@/features/projects/model';
import {
  buildSuggestedTasks,
  calculateProgress,
  createTask,
  filterAndSortTasks,
  FinishingTask,
  isOverdue,
  loadTasks,
  saveTasks,
  TaskFilter,
  TaskFormErrors,
  TasksByProject,
  validateTaskForm,
} from './model';

// ViewModel for the Finishing Tasks screen.
// It loads projects and tasks, checks and saves new tasks,
// and handles ticking, deleting and suggested tasks.

export function useFinishingTasksViewModel(initialProjectId?: string) {
  const [projects, setProjects] = useState<Project[]>([]);
  const [tasksByProject, setTasksByProject] = useState<TasksByProject>({});
  const [selectedProjectId, setSelectedProjectId] = useState(
    initialProjectId || ''
  );
  const [taskTitle, setTaskTitle] = useState('');
  const [deadline, setDeadline] = useState('');
  const [errors, setErrors] = useState<TaskFormErrors>({});
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [filter, setFilter] = useState<TaskFilter>('All');

  const refresh = useCallback(async () => {
    setLoading(true);

    try {
      const [savedProjects, savedTasks] = await Promise.all([
        loadProjects(),
        loadTasks(),
      ]);

      setProjects(savedProjects);
      setTasksByProject(savedTasks);
      setLoadError(null);

      setSelectedProjectId(current => {
        const requested = initialProjectId || current;
        return savedProjects.some(project => project.id === requested)
          ? requested
          : savedProjects[0]?.id || '';
      });
    } catch {
      setLoadError('Could not load your projects and tasks. Please try again.');
    } finally {
      setLoading(false);
    }
  }, [initialProjectId]);

  useEffect(() => {
    refresh();
  }, [refresh]);

  const tasks = selectedProjectId ? tasksByProject[selectedProjectId] || [] : [];
  const progress = calculateProgress(tasks);
  const visibleTasks = filterAndSortTasks(tasks, filter);
  const overdueCount = tasks.filter(task => isOverdue(task)).length;

  // Saves first, then updates the screen, so the screen never shows
  // a change that was not saved.
  const persist = async (updatedTasks: FinishingTask[]) => {
    const updated = { ...tasksByProject, [selectedProjectId]: updatedTasks };
    await saveTasks(updated);
    setTasksByProject(updated);
  };

  const selectProject = (projectId: string) => {
    setSelectedProjectId(projectId);
  };

  const updateTitle = (value: string) => {
    setTaskTitle(value);
    setErrors(previous => ({ ...previous, title: undefined }));
  };

  // Only digits are allowed, at most 8 (YYYYMMDD).
  const updateDeadline = (value: string) => {
    setDeadline(value.replace(/[^0-9]/g, '').slice(0, 8));
    setErrors(previous => ({ ...previous, deadline: undefined }));
  };

  const addTask = async () => {
    if (!selectedProjectId) {
      showMessage('No project', 'Please create a project first.');
      return;
    }

    const foundErrors = validateTaskForm(taskTitle, deadline);
    setErrors(foundErrors);

    if (foundErrors.title || foundErrors.deadline) {
      return;
    }

    try {
      await persist([createTask(selectedProjectId, taskTitle, deadline), ...tasks]);
      setTaskTitle('');
      setDeadline('');
    } catch {
      showMessage('Save failed', 'The task could not be saved. Please try again.');
    }
  };

  const toggleTask = async (taskId: string) => {
    try {
      await persist(
        tasks.map(task =>
          task.id === taskId ? { ...task, completed: !task.completed } : task
        )
      );
    } catch {
      showMessage('Update failed', 'The task could not be updated. Please try again.');
    }
  };

  const deleteTask = (task: FinishingTask) => {
    confirmAction(
      'Delete task?',
      `Are you sure you want to delete "${task.title}"?`,
      'Delete',
      async () => {
        try {
          await persist(tasks.filter(item => item.id !== task.id));
        } catch {
          showMessage('Delete failed', 'The task could not be deleted. Please try again.');
        }
      }
    );
  };

  const addSuggestedTasks = async () => {
    if (!selectedProjectId) {
      showMessage('No project', 'Please create a project first.');
      return;
    }

    const suggestions = buildSuggestedTasks(selectedProjectId, tasks);

    if (suggestions.length === 0) {
      showMessage('Already added', 'All suggested tasks are already in the list.');
      return;
    }

    try {
      await persist([...tasks, ...suggestions]);
    } catch {
      showMessage('Save failed', 'The suggested tasks could not be added.');
    }
  };

  return {
    projects,
    selectedProjectId,
    tasks,
    visibleTasks,
    filter,
    setFilter,
    overdueCount,
    progress,
    taskTitle,
    deadline,
    errors,
    loading,
    loadError,
    refresh,
    selectProject,
    updateTitle,
    updateDeadline,
    addTask,
    toggleTask,
    deleteTask,
    addSuggestedTasks,
  };
}
