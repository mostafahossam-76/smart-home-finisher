import { decode } from 'base64-arraybuffer';

import {
  buildPhotoPath,
  parsePhotoName,
  PHOTOS_BUCKET,
  PhotoLabel,
  ProjectPhoto,
  sortPhotosNewestFirst,
} from '@/features/photos/model';
import { supabase } from './supabase';

// Cloud storage for project photos (Supabase Storage, Lab 06).
// Every function throws an Error with a clear message if Supabase fails.

export async function loadProjectPhotos(projectId: string): Promise<ProjectPhoto[]> {
  const { data, error } = await supabase.storage
    .from(PHOTOS_BUCKET)
    .list(projectId, { limit: 100 });

  if (error) {
    throw new Error(`Could not load photos: ${error.message}`);
  }

  const photos: ProjectPhoto[] = [];

  for (const file of data ?? []) {
    const info = parsePhotoName(file.name);
    if (!info) continue; // skip files that are not our photos

    const path = `${projectId}/${file.name}`;
    const { data: link } = supabase.storage.from(PHOTOS_BUCKET).getPublicUrl(path);

    photos.push({ path, url: link.publicUrl, ...info });
  }

  return sortPhotosNewestFirst(photos);
}

// The camera gives the photo as base64 text; decode() turns it into bytes.
export async function uploadProjectPhoto(
  projectId: string,
  label: PhotoLabel,
  base64: string
): Promise<void> {
  const path = buildPhotoPath(projectId, label);

  const { error } = await supabase.storage
    .from(PHOTOS_BUCKET)
    .upload(path, decode(base64), { contentType: 'image/jpeg' });

  if (error) {
    throw new Error(`Could not upload the photo: ${error.message}`);
  }
}

export async function deleteProjectPhoto(path: string): Promise<void> {
  const { error } = await supabase.storage.from(PHOTOS_BUCKET).remove([path]);

  if (error) {
    throw new Error(`Could not delete the photo: ${error.message}`);
  }
}
