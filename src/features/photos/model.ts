// Model: the rules for project photos.
// Each photo is saved in the cloud as  <projectId>/<label>-<time>.jpg
// e.g.  1712345678-ab12cd/before-1765100000000.jpg

export const PHOTOS_BUCKET = 'project-photos';

export type PhotoLabel = 'before' | 'after';

export const PHOTO_LABELS: PhotoLabel[] = ['before', 'after'];

export type ProjectPhoto = {
  path: string; // where the file is in the bucket
  url: string; // public link used to show the image
  label: PhotoLabel;
  takenAt: Date;
};

// Builds the file path for a new photo.
export function buildPhotoPath(
  projectId: string,
  label: PhotoLabel,
  time: number = Date.now()
): string {
  return `${projectId}/${label}-${time}.jpg`;
}

// Reads the label and time back from a file name like "after-1765100000000.jpg".
// Returns null for files that do not follow the rule.
export function parsePhotoName(
  fileName: string
): { label: PhotoLabel; takenAt: Date } | null {
  const match = /^(before|after)-(\d+)\.jpg$/.exec(fileName);

  if (!match) return null;

  return {
    label: match[1] as PhotoLabel,
    takenAt: new Date(Number(match[2])),
  };
}

// Newest photos first.
export function sortPhotosNewestFirst(photos: ProjectPhoto[]): ProjectPhoto[] {
  return [...photos].sort((a, b) => b.takenAt.getTime() - a.takenAt.getTime());
}

export function labelText(label: PhotoLabel): string {
  return label === 'before' ? 'Before' : 'After';
}
