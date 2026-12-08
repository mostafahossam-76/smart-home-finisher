import * as ImagePicker from 'expo-image-picker';

// Opens the phone's photo library and returns the local URI of the chosen
// photo, or null when the picker is closed without choosing one.
export async function pickProjectPhoto(): Promise<string | null> {
  const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();

  if (!permission.granted) {
    throw new Error('Photo access is needed to attach a picture of the room.');
  }

  const result = await ImagePicker.launchImageLibraryAsync({
    mediaTypes: ['images'],
    allowsEditing: true,
    quality: 0.5,
  });

  if (result.canceled) {
    return null;
  }

  return result.assets[0]?.uri ?? null;
}
