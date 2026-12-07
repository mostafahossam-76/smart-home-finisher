import { describe, expect, it } from '@jest/globals';

import {
  buildPhotoPath,
  labelText,
  parsePhotoName,
  ProjectPhoto,
  sortPhotosNewestFirst,
} from '../src/features/photos/model';

// Test 3: the project photo rules.
// Photos are saved in the cloud as  <projectId>/<label>-<time>.jpg
// and the app reads the label and the time back from that name,
// so building and reading the name must match exactly.

describe('project photo rules', () => {
  it('builds the cloud path, reads it back, and sorts photos newest first', () => {
    // 1. Building the path: project folder + label + time.
    expect(buildPhotoPath('project-1', 'before', 1765000000000)).toBe(
      'project-1/before-1765000000000.jpg'
    );
    expect(buildPhotoPath('project-1', 'after', 1765000000001)).toBe(
      'project-1/after-1765000000001.jpg'
    );

    // 2. Reading a name back gives the same label and time.
    const info = parsePhotoName('after-1765000000001.jpg');
    expect(info?.label).toBe('after');
    expect(info?.takenAt.getTime()).toBe(1765000000001);

    // Building then reading gives back what went in.
    const fileName = buildPhotoPath('p2', 'before', 1765123456789).split('/')[1];
    expect(parsePhotoName(fileName)?.label).toBe('before');
    expect(parsePhotoName(fileName)?.takenAt.getTime()).toBe(1765123456789);

    // 3. Files that do not follow the rule are ignored (null).
    expect(parsePhotoName('during-1765000000000.jpg')).toBeNull(); // unknown label
    expect(parsePhotoName('before-abc.jpg')).toBeNull(); // time is not a number
    expect(parsePhotoName('before-1765000000000.png')).toBeNull(); // not .jpg
    expect(parsePhotoName('.emptyFolderPlaceholder')).toBeNull(); // Supabase folder file

    // 4. Newest photo first, without changing the original list.
    const photo = (label: 'before' | 'after', time: number): ProjectPhoto => ({
      path: `p1/${label}-${time}.jpg`,
      url: `https://example.com/${time}.jpg`,
      label,
      takenAt: new Date(time),
    });
    const photos = [photo('before', 1000), photo('after', 3000), photo('before', 2000)];
    const sorted = sortPhotosNewestFirst(photos);

    expect(sorted.map(item => item.takenAt.getTime())).toEqual([3000, 2000, 1000]);
    expect(photos.map(item => item.takenAt.getTime())).toEqual([1000, 3000, 2000]);

    // 5. Labels shown on screen.
    expect(labelText('before')).toBe('Before');
    expect(labelText('after')).toBe('After');
  });
});
