import { describe, expect, it } from '@jest/globals';

import {
  createProject,
  EMPTY_PROJECT_FORM,
  hasErrors,
  updateProject,
  validateProjectForm,
} from '../src/features/projects/model';

// Test 1: the Create / Edit Project form rules.
// Each limit is tested on both sides (e.g. 40 and 41 characters),
// so the test fails if a limit is moved by one.

describe('project form', () => {
  const validForm = {
    name: '  My New Apartment  ',
    area: '120',
    rooms: '3',
    location: ' New Cairo ',
  };

  it('checks every field, then creates and edits a project correctly', () => {
    // 1. A correct form has no errors.
    expect(validateProjectForm(validForm)).toEqual({});
    expect(hasErrors(validateProjectForm(validForm))).toBe(false);

    // 2. An empty form shows a message for every required field.
    expect(validateProjectForm(EMPTY_PROJECT_FORM)).toEqual({
      name: 'Enter a project name.',
      area: 'Enter the apartment area.',
      rooms: 'Enter the number of rooms.',
    });

    // 3. Name: 40 characters is fine, 41 is too long.
    expect(validateProjectForm({ ...validForm, name: 'a'.repeat(40) }).name).toBeUndefined();
    expect(validateProjectForm({ ...validForm, name: 'a'.repeat(41) }).name).toBe(
      'The name must be 40 characters or less.'
    );

    // 4. Area: must be a number above 0 and at most 10,000.
    expect(validateProjectForm({ ...validForm, area: '-5' }).area).toBe(
      'The area must be a number greater than 0.'
    );
    expect(validateProjectForm({ ...validForm, area: 'abc' }).area).toBe(
      'The area must be a number greater than 0.'
    );
    expect(validateProjectForm({ ...validForm, area: '10000' }).area).toBeUndefined();
    expect(validateProjectForm({ ...validForm, area: '10001' }).area).toBe(
      'The area must be 10,000 m² or less.'
    );

    // 5. Rooms: a whole number from 1 to 50.
    expect(validateProjectForm({ ...validForm, rooms: '1' }).rooms).toBeUndefined();
    expect(validateProjectForm({ ...validForm, rooms: '50' }).rooms).toBeUndefined();
    for (const rooms of ['0', '51', '2.5']) {
      expect(validateProjectForm({ ...validForm, rooms }).rooms).toBe(
        'Rooms must be a whole number from 1 to 50.'
      );
    }

    // 6. Location is optional, but at most 60 characters.
    expect(validateProjectForm({ ...validForm, location: '' }).location).toBeUndefined();
    expect(validateProjectForm({ ...validForm, location: 'x'.repeat(61) }).location).toBe(
      'The location must be 60 characters or less.'
    );

    // 7. Creating a project trims the text and turns numbers into numbers.
    const project = createProject(validForm);
    expect(project.name).toBe('My New Apartment');
    expect(project.location).toBe('New Cairo');
    expect(project.area).toBe(120);
    expect(project.rooms).toBe(3);

    // 8. Editing keeps the same id, so the project's tasks stay linked.
    const edited = updateProject(project, { ...validForm, name: 'Renamed Flat', rooms: '4' });
    expect(edited.id).toBe(project.id);
    expect(edited.name).toBe('Renamed Flat');
    expect(edited.rooms).toBe(4);
  });
});
