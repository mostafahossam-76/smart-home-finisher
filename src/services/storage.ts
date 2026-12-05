import AsyncStorage from '@react-native-async-storage/async-storage';

// Shared data layer for the whole app.
// AsyncStorage only keeps text, so objects are saved as JSON text
// and turned back into objects when they are read (Lab 06).

export async function loadData<T>(key: string, fallback: T): Promise<T> {
  const text = await AsyncStorage.getItem(key);

  if (text === null) {
    return fallback;
  }

  return JSON.parse(text) as T;
}

export async function saveData<T>(key: string, value: T): Promise<void> {
  await AsyncStorage.setItem(key, JSON.stringify(value));
}
