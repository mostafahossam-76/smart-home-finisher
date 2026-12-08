import { useCallback, useEffect, useState } from 'react';

import { confirmAction, showMessage } from '@/shared/messages';
import { pickProjectPhoto } from './photos';
import {
  calculateProgress,
  loadTasks,
  saveTasks,
  TasksByProject,
} from '@/features/tasks/model';
import { addPhoto, loadProjects, Project, removePhoto, saveProjects } from './model';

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

  // Opens the photo library, saves the chosen photo with the project,
  // and keeps the screen in step with what was saved.
  const addPhotoToProject = async (project: Project) => {
    try {
      const uri = await pickProjectPhoto();

      if (!uri) {
        return;
      }

      const updated = projects.map(item =>
        item.id === project.id ? addPhoto(item, uri) : item
      );

      await saveProjects(updated);
      setProjects(updated);
    } catch (error) {
      showMessage(
        'Photo not added',
        error instanceof Error
          ? error.message
          : 'The photo could not be added. Please try again.'
      );
    }
  };

  // Removes one photo from a project.
  const removePhotoFromProject = async (project: Project, uri: string) => {
    try {
      const updated = projects.map(item =>
        item.id === project.id ? removePhoto(item, uri) : item
      );

      await saveProjects(updated);
      setProjects(updated);
    } catch {
      showMessage(
        'Photo not removed',
        'The photo could not be removed. Please try again.'
      );
    }
  };

  return {
    projects,
    loading,
    errorMessage,
    completedTotal,
    getProgress,
    deleteProject,
    addPhotoToProject,
    removePhotoFromProject,
    refresh,
  };
}
