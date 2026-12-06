import { useCallback, useEffect, useState } from 'react';

import { confirmAction, showMessage } from '@/shared/messages';
import {
  calculateProgress,
  loadTasks,
  saveTasks,
  TasksByProject,
} from '@/features/tasks/model';
import { loadProjects, Project, saveProjects } from './model';

// ViewModel for the My Projects screen.
// It loads the data, works out the progress and handles deleting.
// The screen only shows what this hook returns.

export function useDashboardViewModel() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [tasksByProject, setTasksByProject] = useState<TasksByProject>({});
  const [loading, setLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const refresh = useCallback(async () => {
    setLoading(true);

    try {
      const [savedProjects, savedTasks] = await Promise.all([
        loadProjects(),
        loadTasks(),
      ]);

      setProjects(savedProjects);
      setTasksByProject(savedTasks);
      setErrorMessage(null);
    } catch {
      setErrorMessage('Could not load your projects. Please try again.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refresh();
  }, [refresh]);

  const getProgress = (projectId: string) =>
    calculateProgress(tasksByProject[projectId] || []);

  const completedTotal = projects.reduce(
    (sum, project) => sum + getProgress(project.id).completed,
    0
  );

  // Progress of all tasks in all projects together.
  const overall = calculateProgress(
    projects.flatMap(project => tasksByProject[project.id] || [])
  );

  const deleteProject = (project: Project) => {
    confirmAction(
      'Delete project?',
      `Delete "${project.name}" and its finishing tasks?`,
      'Delete',
      async () => {
        try {
          const updatedProjects = projects.filter(
            item => item.id !== project.id
          );

          const updatedTasks = { ...tasksByProject };
          delete updatedTasks[project.id];

          await Promise.all([
            saveProjects(updatedProjects),
            saveTasks(updatedTasks),
          ]);

          setProjects(updatedProjects);
          setTasksByProject(updatedTasks);
        } catch {
          showMessage(
            'Delete failed',
            'The project could not be deleted. Please try again.'
          );
        }
      }
    );
  };

  return {
    projects,
    loading,
    errorMessage,
    completedTotal,
    overall,
    getProgress,
    deleteProject,
    refresh,
  };
}
