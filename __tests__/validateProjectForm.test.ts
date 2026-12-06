import { describe, expect, it } from '@jest/globals';

import {
  hasErrors,
  validateProjectForm,
} from '../src/features/projects/model';

// Test 1: the project form rules.
// The boundary cases (40/41 characters, 10,000/10,001 m2, 50/51 rooms) are
// there so the test fails if a limit is moved by one in either direction.

describe('validateProjectForm', () => {
  const validForm = {
    name: 'My New Apartment',
    area: '120',
    rooms: '3',
    location: 'New Cairo',
  };

  it('accepts a complete form and rejects every invalid field with its message', () => {
    expect(validateProjectForm(validForm)).toEqual({});
    expect(hasErrors(validateProjectForm(validForm))).toBe(false);

    // Name: required, 40 characters at most.
    expect(validateProjectForm({ ...validForm, name: '   ' }).name).toBe(
      'Enter a project name.'
    );
    expect(
      validateProjectForm({ ...validForm, name: 'a'.repeat(40) }).name
    ).toBeUndefined();
    expect(
      validateProjectForm({ ...validForm, name: 'a'.repeat(41) }).name
    ).toBe('The name must be 40 characters or less.');

    // Area: a number greater than 0, 10,000 m2 at most.
    expect(validateProjectForm({ ...validForm, area: '0' }).area).toBe(
      'The area must be a number greater than 0.'
    );
    expect(validateProjectForm({ ...validForm, area: 'abc' }).area).toBe(
      'The area must be a number greater than 0.'
    );
    expect(
      validateProjectForm({ ...validForm, area: '10000' }).area
    ).toBeUndefined();
    expect(validateProjectForm({ ...validForm, area: '10001' }).area).toBe(
      'The area must be 10,000 m² or less.'
    );

    // Rooms: a whole number from 1 to 50.
    expect(validateProjectForm({ ...validForm, rooms: '2.5' }).rooms).toBe(
      'Rooms must be a whole number from 1 to 50.'
    );
    expect(validateProjectForm({ ...validForm, rooms: '0' }).rooms).toBe(
      'Rooms must be a whole number from 1 to 50.'
    );
    expect(
      validateProjectForm({ ...validForm, rooms: '50' }).rooms
    ).toBeUndefined();
    expect(validateProjectForm({ ...validForm, rooms: '51' }).rooms).toBe(
      'Rooms must be a whole number from 1 to 50.'
    );

    // Location: optional, 60 characters at most.
    expect(
      validateProjectForm({ ...validForm, location: 'x'.repeat(60) }).location
    ).toBeUndefined();
    expect(
      validateProjectForm({ ...validForm, location: 'x'.repeat(61) }).location
    ).toBe('The location must be 60 characters or less.');

    // hasErrors reports any single problem.
    expect(hasErrors(validateProjectForm({ ...validForm, rooms: '' }))).toBe(
      true
    );
  });
});
