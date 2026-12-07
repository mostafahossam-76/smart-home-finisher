import React, { useRef, useState } from 'react';
import {
  ActivityIndicator,
  Image,
  Linking,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { CameraView, useCameraPermissions, type CameraType } from 'expo-camera';

import { AppButton } from '@/components/ui/AppButton';
import { Card } from '@/components/ui/Card';
import { ScreenHeader } from '@/components/ui/ScreenHeader';
import { labelText, PHOTO_LABELS } from '@/features/photos/model';
import { useProjectPhotosViewModel } from '@/features/photos/useProjectPhotosViewModel';
import { Project } from '@/features/projects/model';
import { useTheme } from '@/theme/ThemeContext';
import { ThemeColors } from '@/theme/tokens';

// View: before/after photos of a project.
// Device feature: the phone camera (expo-camera, Lab 07).
// Cloud storage: Supabase Storage (Lab 06), handled by the ViewModel.

type Props = {
  project: Project;
};

export default function ProjectPhotosScreen({ project }: Props) {
  const { colors } = useTheme();
  const styles = createStyles(colors);

  const [permission, requestPermission] = useCameraPermissions();
  const [facing, setFacing] = useState<CameraType>('back');
  const [cameraError, setCameraError] = useState<string | null>(null);
  const cameraRef = useRef<CameraView>(null);

  const {
    photos,
    label,
    setLabel,
    cameraOpen,
    openCamera,
    closeCamera,
    loading,
    uploading,
    errorMessage,
    refresh,
    savePhoto,
    deletePhoto,
  } = useProjectPhotosViewModel(project);

  const takePhoto = async () => {
    try {
      // base64 is needed to upload the photo to Supabase (Lab 06).
      const photo = await cameraRef.current?.takePictureAsync({ quality: 0.5, base64: true });
      await savePhoto(photo?.base64);
    } catch {
      setCameraError('The photo could not be taken. Please try again.');
    }
  };

  // Asks for camera permission first (the phone shows its own "Allow" popup),
  // then opens the camera.
  const startCamera = async () => {
    setCameraError(null);

    if (permission && !permission.granted && permission.canAskAgain) {
      await requestPermission();
    }

    openCamera();
  };

  // ----- Camera mode -----
  if (cameraOpen) {
    if (!permission) {
      return (
        <View style={styles.center}>
          <Text style={styles.muted}>Checking camera permission...</Text>
        </View>
      );
    }

    if (!permission.granted) {
      return (
        <View style={styles.screen}>
          <View style={styles.container}>
            <Card>
              <Text style={styles.cardTitle}>Camera permission needed</Text>
              <Text style={styles.muted}>
                Allow the camera to take before and after photos of your project.
              </Text>
              {permission.canAskAgain ? (
                <AppButton title="Allow camera" onPress={requestPermission} />
              ) : (
                <AppButton title="Open settings" onPress={() => Linking.openSettings()} />
              )}
              <AppButton title="Cancel" variant="secondary" onPress={closeCamera} />
            </Card>
          </View>
        </View>
      );
    }

    return (
      <View style={styles.cameraScreen}>
        <CameraView
          ref={cameraRef}
          style={styles.camera}
          facing={facing}
          onMountError={error => setCameraError(error.message)}
        />

        {cameraError ? <Text style={styles.cameraError}>{cameraError}</Text> : null}

        <View style={styles.cameraBar}>
          <TouchableOpacity style={styles.cameraSideButton} onPress={closeCamera}>
            <Text style={styles.cameraSideText}>Cancel</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.shutter}
            onPress={takePhoto}
            accessibilityRole="button"
            accessibilityLabel={`Take ${labelText(label)} photo`}
          />

          <TouchableOpacity
            style={styles.cameraSideButton}
            onPress={() => setFacing(current => (current === 'back' ? 'front' : 'back'))}
          >
            <Text style={styles.cameraSideText}>Flip</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  // ----- Photo list -----
  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.container}>
      <ScreenHeader
        title="Project photos"
        subtitle={`Before and after photos of ${project.name}, saved in the cloud.`}
      />

      <Card>
        <Text style={styles.label}>This photo is</Text>
        <View style={styles.labelRow}>
          {PHOTO_LABELS.map(item => (
            <TouchableOpacity
              key={item}
              style={[styles.labelChip, label === item && styles.labelChipActive]}
              onPress={() => setLabel(item)}
              accessibilityRole="button"
              accessibilityState={{ selected: label === item }}
            >
              <Text style={[styles.labelChipText, label === item && styles.labelChipTextActive]}>
                {labelText(item)}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        <AppButton
          title={uploading ? 'Uploading...' : `📷 Take ${labelText(label)} photo`}
          onPress={startCamera}
          loading={uploading}
          disabled={!!errorMessage && photos.length === 0 && !loading}
        />
      </Card>

      {loading ? (
        <View style={styles.center}>
          <ActivityIndicator size="large" color={colors.accent} />
          <Text style={styles.muted}>Loading photos...</Text>
        </View>
      ) : errorMessage ? (
        <Card>
          <Text style={styles.cardTitle}>Could not load photos</Text>
          <Text style={styles.muted}>{errorMessage}</Text>
          <AppButton title="Try again" onPress={refresh} />
        </Card>
      ) : photos.length === 0 ? (
        <Card>
          <Text style={styles.cardTitle}>No photos yet</Text>
          <Text style={styles.muted}>
            Take a "Before" photo now, and an "After" photo when the work is finished.
          </Text>
        </Card>
      ) : (
        photos.map(photo => (
          <Card key={photo.path} style={styles.photoCard}>
            <Image source={{ uri: photo.url }} style={styles.photo} resizeMode="cover" />

            <View style={styles.photoInfo}>
              <View>
                <Text style={styles.photoLabel}>{labelText(photo.label)}</Text>
                <Text style={styles.muted}>{photo.takenAt.toLocaleString()}</Text>
              </View>

              <TouchableOpacity
                onPress={() => deletePhoto(photo)}
                accessibilityRole="button"
                accessibilityLabel={`Delete ${labelText(photo.label)} photo`}
              >
                <Text style={styles.deleteText}>Delete</Text>
              </TouchableOpacity>
            </View>
          </Card>
        ))
      )}
    </ScrollView>
  );
}

// Styles are built from the theme colours, so they follow light/dark mode.
function createStyles(colors: ThemeColors) {
  return StyleSheet.create({
    screen: {
      flex: 1,
      backgroundColor: colors.background,
    },
    container: {
      padding: 20,
      paddingBottom: 40,
    },
    center: {
      flex: 1,
      alignItems: 'center',
      justifyContent: 'center',
      paddingVertical: 40,
      backgroundColor: colors.background,
    },
    cardTitle: {
      color: colors.title,
      fontSize: 17,
      fontWeight: '800',
    },
    muted: {
      color: colors.muted,
      fontSize: 13,
      lineHeight: 19,
      marginTop: 6,
    },
    label: {
      color: colors.title,
      fontSize: 13,
      fontWeight: '700',
      marginBottom: 8,
    },
    labelRow: {
      flexDirection: 'row',
      marginBottom: 4,
    },
    labelChip: {
      flex: 1,
      alignItems: 'center',
      paddingVertical: 10,
      borderRadius: 12,
      borderWidth: 1,
      borderColor: colors.border,
      backgroundColor: colors.background,
      marginRight: 8,
    },
    labelChipActive: {
      backgroundColor: colors.accent,
      borderColor: colors.accent,
    },
    labelChipText: {
      color: colors.text,
      fontWeight: '700',
    },
    labelChipTextActive: {
      color: colors.white,
    },
    photoCard: {
      padding: 0,
      overflow: 'hidden',
    },
    photo: {
      width: '100%',
      height: 220,
      backgroundColor: colors.border,
    },
    photoInfo: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      padding: 14,
    },
    photoLabel: {
      color: colors.accent,
      fontSize: 15,
      fontWeight: '800',
    },
    deleteText: {
      color: colors.danger,
      fontWeight: '700',
    },
    cameraScreen: {
      flex: 1,
      backgroundColor: '#000000',
    },
    camera: {
      flex: 1,
    },
    cameraError: {
      color: '#FFFFFF',
      backgroundColor: colors.danger,
      padding: 10,
      textAlign: 'center',
    },
    cameraBar: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-around',
      paddingVertical: 24,
      backgroundColor: '#000000',
    },
    cameraSideButton: {
      padding: 12,
    },
    cameraSideText: {
      color: '#FFFFFF',
      fontSize: 16,
      fontWeight: '700',
    },
    shutter: {
      width: 72,
      height: 72,
      borderRadius: 36,
      backgroundColor: '#FFFFFF',
      borderWidth: 5,
      borderColor: colors.accent,
    },
  });
}
