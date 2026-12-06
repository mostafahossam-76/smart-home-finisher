import React, { createContext, useContext, useEffect, useState } from 'react';
import { useColorScheme } from 'react-native';

import { loadData, saveData } from '@/services/storage';
import { darkColors, lightColors, ThemeColors } from './tokens';

// Light / dark mode for the whole app, shared with React Context (Lecture 5).
// The user's choice is saved with AsyncStorage, so it is kept after closing.
// Until the user chooses, the app follows the phone's own setting.

const THEME_KEY = '@smart_home_theme';

type SavedMode = 'light' | 'dark' | 'system';

type ThemeValue = {
  colors: ThemeColors;
  isDark: boolean;
  toggleTheme: () => void;
};

const ThemeContext = createContext<ThemeValue>({
  colors: lightColors,
  isDark: false,
  toggleTheme: () => {},
});

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const phoneScheme = useColorScheme();
  const [mode, setMode] = useState<SavedMode>('system');

  // Load the saved choice once when the app starts.
  useEffect(() => {
    loadData<SavedMode>(THEME_KEY, 'system')
      .then(setMode)
      .catch(() => setMode('system'));
  }, []);

  const isDark = mode === 'system' ? phoneScheme === 'dark' : mode === 'dark';

  const toggleTheme = () => {
    const nextMode: SavedMode = isDark ? 'light' : 'dark';
    setMode(nextMode);

    saveData(THEME_KEY, nextMode).catch(() => {
      // The colours still change on screen; the choice is just not remembered.
    });
  };

  return (
    <ThemeContext.Provider
      value={{ colors: isDark ? darkColors : lightColors, isDark, toggleTheme }}
    >
      {children}
    </ThemeContext.Provider>
  );
}

// Any screen or component calls useTheme() to get the current colours.
export function useTheme() {
  return useContext(ThemeContext);
}
