import { loadData, saveData } from '@/services/storage';

// Model: the project data, how it is saved,
// and the rules a project form must follow.

export const PROJECTS_KEY = '@smart_home_projects';

export type Project = {
  id: string;
  name: string;
  area: number;
  rooms: number;
  location: string;
  budget?: number;
  spent?: number;
  createdAt?: string;
  photos?: string[];
};

// What the user types in the form (always text).
export type ProjectForm = {
  name: string;
  area: string;
  rooms: string;
  location: string;
};

export type ProjectFormErrors = {
  name?: string;
  area?: string;
  rooms?: string;
  location?: string;
};

export const EMPTY_PROJECT_FORM: ProjectForm = {
  name: '',
  area: '',
  rooms: '',
  location: '',
};

export function loadProjects(): Promise<Project[]> {
  return loadData<Project[]>(PROJECTS_KEY, []);
}

export function saveProjects(projects: Project[]): Promise<void> {
  return saveData(PROJECTS_KEY, projects);
}

export function validateProjectForm(form: ProjectForm): ProjectFormErrors {
  const errors: ProjectFormErrors = {};
  const area = Number(form.area);
  const rooms = Number(form.rooms);

  if (!form.name.trim()) {
    errors.name = 'Enter a project name.';
  } else if (form.name.trim().length > 40) {
    errors.name = 'The name must be 40 characters or less.';
  }

  if (!form.area.trim()) {
    errors.area = 'Enter the apartment area.';
  } else if (!Number.isFinite(area) || area <= 0) {
    errors.area = 'The area must be a number greater than 0.';
  } else if (area > 10000) {
    errors.area = 'The area must be 10,000 m² or less.';
  }

  if (!form.rooms.trim()) {
    errors.rooms = 'Enter the number of rooms.';
  } else if (!Number.isInteger(rooms) || rooms < 1 || rooms > 50) {
    errors.rooms = 'Rooms must be a whole number from 1 to 50.';
  }

  if (form.location.trim().length > 60) {
    errors.location = 'The location must be 60 characters or less.';
  }

  return errors;
}

export function hasErrors(errors: ProjectFormErrors): boolean {
  return Object.values(errors).some(message => Boolean(message));
}

export function createProject(form: ProjectForm): Project {
  return {
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    name: form.name.trim(),
    area: Number(form.area),
    rooms: Number(form.rooms),
    location: form.location.trim(),
    budget: 0,
    spent: 0,
    createdAt: new Date().toISOString(),
  };
}

// Keeps the same id, so the project's tasks stay linked to it.
export function updateProject(project: Project, form: ProjectForm): Project {
  return {
    ...project,
    name: form.name.trim(),
    area: Number(form.area),
    rooms: Number(form.rooms),
    location: form.location.trim(),
  };
}

// Adds one photo to a project, keeping the ones it already has.
export function addPhoto(project: Project, uri: string): Project {
  const photos = project.photos ?? [];

  if (photos.includes(uri)) {
    return project;
  }

  return { ...project, photos: [...photos, uri] };
}

// Removes one photo from a project.
export function removePhoto(project: Project, uri: string): Project {
  return {
    ...project,
    photos: (project.photos ?? []).filter(photo => photo !== uri),
  };
}
