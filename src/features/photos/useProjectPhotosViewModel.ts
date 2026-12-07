import { useCallback, useEffect, useState } from 'react';

import { Project } from '@/features/projects/model';
import {
  deleteProjectPhoto,
  loadProjectPhotos,
  uploadProjectPhoto,
} from '@/services/photoStorage';
import { isSupabaseConfigured } from '@/services/supabase';
import { confirmAction, showMessage } from '@/shared/messages';
import { PhotoLabel, ProjectPhoto } from './model';

// ViewModel for the Project Photos screen.
// It loads the project's photos from the cloud, uploads new camera photos
// and deletes photos after the user confirms.

export function useProjectPhotosViewModel(project: Project) {
  const [photos, setPhotos] = useState<ProjectPhoto[]>([]);
  const [label, setLabel] = useState<PhotoLabel>('before');
  const [cameraOpen, setCameraOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const refresh = useCallback(async () => {
    if (!isSupabaseConfigured) {
      setErrorMessage('Cloud storage is not set up. Add the Supabase URL and key to the .env file.');
      setLoading(false);
      return;
    }

    setLoading(true);

    try {
      setPhotos(await loadProjectPhotos(project.id));
      setErrorMessage(null);
    } catch (error) {
      setErrorMessage(
        error instanceof Error ? error.message : 'Could not load photos. Check your internet.'
      );
    } finally {
      setLoading(false);
    }
  }, [project.id]);

  useEffect(() => {
    refresh();
  }, [refresh]);

  // Called by the screen with the photo the camera just took.
  const savePhoto = async (base64: string | undefined) => {
    setCameraOpen(false);

    if (!base64) {
      showMessage('No photo', 'The camera did not return a photo. Please try again.');
      return;
    }

    setUploading(true);

    try {
      await uploadProjectPhoto(project.id, label, base64);
      await refresh();
    } catch (error) {
      showMessage(
        'Upload failed',
        error instanceof Error ? error.message : 'The photo could not be uploaded.'
      );
    } finally {
      setUploading(false);
    }
  };

  const deletePhoto = (photo: ProjectPhoto) => {
    confirmAction(
      'Delete photo?',
      'This photo will be removed from the cloud.',
      'Delete',
      async () => {
        try {
          await deleteProjectPhoto(photo.path);
          setPhotos(current => current.filter(item => item.path !== photo.path));
        } catch (error) {
          showMessage(
            'Delete failed',
            error instanceof Error ? error.message : 'The photo could not be deleted.'
          );
        }
      }
    );
  };

  return {
    photos,
    label,
    setLabel,
    cameraOpen,
    openCamera: () => setCameraOpen(true),
    closeCamera: () => setCameraOpen(false),
    loading,
    uploading,
    errorMessage,
    refresh,
    savePhoto,
    deletePhoto,
  };
}
