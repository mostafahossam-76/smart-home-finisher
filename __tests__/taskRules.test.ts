import { describe, expect, it } from '@jest/globals';

import {
  buildSuggestedTasks,
  createTask,
  DEFAULT_TASKS,
  FinishingTask,
  isOverdue,
  validateTaskForm,
} from '../src/features/tasks/model';

// Test 2: the Finishing Tasks rules.
// "today" is fixed in the test, so the overdue result never depends
// on the day the test is run.

describe('finishing task rules', () => {
  const today = new Date(2026, 11, 15, 12, 0, 0); // 15 Dec 2026, midday

  function task(deadline: string, completed = false): FinishingTask {
    return { id: 't1', projectId: 'p1', title: 'Paint walls', deadline, completed };
  }

  it('checks the task form, saves the deadline, finds overdue tasks and suggests missing ones', () => {
    // 1. Task form: name required (max 60), deadline optional but must be a real date.
    expect(validateTaskForm('Paint walls', '')).toEqual({});
    expect(validateTaskForm('Paint walls', '20261215')).toEqual({});
    expect(validateTaskForm('   ', '').title).toBe('Enter a task name.');
    expect(validateTaskForm('a'.repeat(61), '').title).toBe(
      'The task name must be 60 characters or less.'
    );
    expect(validateTaskForm('Paint walls', '202612').deadline).toBe(
      'Enter 8 digits in YYYYMMDD format, e.g. 20261215.'
    );
    expect(validateTaskForm('Paint walls', '20260231').deadline).toBe(
      'This date does not exist. Example: 20261215.'
    );

    // 2. A new task trims the name, saves the deadline as YYYY-MM-DD and starts not done.
    const created = createTask('p1', '  Paint walls  ', '20261220');
    expect(created).toMatchObject({
      projectId: 'p1',
      title: 'Paint walls',
      deadline: '2026-12-20',
      completed: false,
    });
    expect(createTask('p1', 'No date', '').deadline).toBe('');

    // 3. Overdue: only unfinished tasks whose whole deadline day has passed.
    expect(isOverdue(task('2026-12-14'), today)).toBe(true); // yesterday
    expect(isOverdue(task('2026-12-15'), today)).toBe(false); // today is not late yet
    expect(isOverdue(task('2026-12-16'), today)).toBe(false); // tomorrow
    expect(isOverdue(task('2026-12-14', true), today)).toBe(false); // already done
    expect(isOverdue(task(''), today)).toBe(false); // no deadline

    // 4. Suggested tasks: only the ones the project does not have yet (any letter case).
    const existing = [task(''), { ...task(''), id: 't2', title: 'MEASURE ROOMS' }];
    const suggested = buildSuggestedTasks('p1', existing);
    const titles = suggested.map(item => item.title);

    expect(titles).not.toContain('Paint walls');
    expect(titles).not.toContain('Measure rooms');
    expect(titles).toHaveLength(DEFAULT_TASKS.length - 2);
    expect(new Set(suggested.map(item => item.id)).size).toBe(suggested.length); // unique ids
    expect(suggested.every(item => item.projectId === 'p1' && !item.completed)).toBe(true);
  });
});
