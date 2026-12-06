import { describe, expect, it } from '@jest/globals';

import {
  calculateProgress,
  FinishingTask,
} from '../src/features/tasks/model';

// Test 2: the progress calculation used by the dashboard and the tasks screen.
// The 2-of-3 case is 66.6%, so it also proves the result is rounded, not cut.

function task(id: string, completed: boolean): FinishingTask {
  return {
    id,
    projectId: 'project-1',
    title: `Task ${id}`,
    deadline: '',
    completed,
  };
}

describe('calculateProgress', () => {
  it('counts completed tasks and rounds the percentage', () => {
    expect(calculateProgress([])).toEqual({
      completed: 0,
      total: 0,
      percent: 0,
    });

    expect(
      calculateProgress([task('a', true), task('b', false), task('c', false)])
    ).toEqual({ completed: 1, total: 3, percent: 33 });

    // 2 / 3 = 66.6%, so rounding gives 67 and cutting would give 66.
    expect(
      calculateProgress([task('a', true), task('b', true), task('c', false)])
    ).toEqual({ completed: 2, total: 3, percent: 67 });

    expect(
      calculateProgress([task('a', true), task('b', true), task('c', true)])
    ).toEqual({ completed: 3, total: 3, percent: 100 });

    expect(calculateProgress([task('a', false), task('b', false)])).toEqual({
      completed: 0,
      total: 2,
      percent: 0,
    });
  });
});
