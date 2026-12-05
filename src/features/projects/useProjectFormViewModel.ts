import { useState } from 'react';

import { showMessage } from '@/shared/messages';
import {
  createProject,
  EMPTY_PROJECT_FORM,
  hasErrors,
  loadProjects,
  Project,
  ProjectForm,
  ProjectFormErrors,
  saveProjects,
  updateProject,
  validateProjectForm,
} from './model';

// ViewModel for the Create / Edit Project screen.
// It keeps what the user typed, checks it with the model's rules,
// and saves a new project or updates an existing one.

export function useProjectFormViewModel(
  projectToEdit: Project | undefined,
  onSaved?: (project: Project) => void
) {
  const isEditing = projectToEdit !== undefined;

  const [form, setForm] = useState<ProjectForm>(
    projectToEdit
      ? {
          name: projectToEdit.name,
          area: String(projectToEdit.area),
          rooms: String(projectToEdit.rooms),
          location: projectToEdit.location,
        }
      : EMPTY_PROJECT_FORM
  );
  const [errors, setErrors] = useState<ProjectFormErrors>({});
  const [saving, setSaving] = useState(false);

  // Updates one field and clears its error while the user types.
  const updateField = (field: keyof ProjectForm, value: string) => {
    setForm(previous => ({ ...previous, [field]: value }));
    setErrors(previous => ({ ...previous, [field]: undefined }));
  };

  const save = async () => {
    const foundErrors = validateProjectForm(form);
    setErrors(foundErrors);

    if (hasErrors(foundErrors)) {
      return;
    }

    setSaving(true);

    try {
      const current = await loadProjects();
      let savedProject: Project;

      if (projectToEdit) {
        savedProject = updateProject(projectToEdit, form);
        await saveProjects(
          current.map(item =>
            item.id === projectToEdit.id ? savedProject : item
          )
        );
      } else {
        savedProject = createProject(form);
        await saveProjects([savedProject, ...current]);
      }

      setSaving(false);
      onSaved?.(savedProject);
    } catch {
      setSaving(false);
      showMessage(
        'Save failed',
        'The project could not be saved. Please try again.'
      );
    }
  };

  return { form, errors, saving, isEditing, updateField, save };
}
