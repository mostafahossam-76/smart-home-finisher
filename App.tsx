import React from 'react';
import { StatusBar } from 'expo-status-bar';

import RootNavigator from '@/app/navigation/RootNavigator';
import { ThemeProvider } from '@/theme/ThemeContext';

// The app starts here. ThemeProvider shares light/dark mode with every screen,
// and all screens and menus are set up in RootNavigator.

export default function App() {
  return (
    <ThemeProvider>
      {/* The header is dark in both modes, so the status bar text stays light. */}
      <StatusBar style="light" />
      <RootNavigator />
    </ThemeProvider>
  );
}
