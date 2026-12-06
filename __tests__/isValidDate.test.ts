import { describe, expect, it } from '@jest/globals';

import { formatDeadline, isValidDate } from '../src/features/tasks/model';

// Test 3: the deadline checks.
// Feb 31 and month 13 only fail if the code compares the parsed date back
// to the numbers the user typed, which is the point of the test.

describe('isValidDate and formatDeadline', () => {
  it('accepts real calendar dates, rejects impossible ones, and formats them for storage', () => {
    // Real dates, including a leap day.
    expect(isValidDate('20261215')).toBe(true);
    expect(isValidDate('20240229')).toBe(true);

    // Impossible dates.
    expect(isValidDate('20260231')).toBe(false); // February has no 31st
    expect(isValidDate('20250229')).toBe(false); // 2025 is not a leap year
    expect(isValidDate('20261301')).toBe(false); // month 13
    expect(isValidDate('20261200')).toBe(false); // day 0

    // Wrong shape: 8 digits exactly.
    expect(isValidDate('2026121')).toBe(false);
    expect(isValidDate('202612155')).toBe(false);
    expect(isValidDate('')).toBe(false);

    // Stored form.
    expect(formatDeadline('20261215')).toBe('2026-12-15');
    expect(formatDeadline('2026-12-15')).toBe('2026-12-15');
    expect(formatDeadline('')).toBe('');
  });
});
