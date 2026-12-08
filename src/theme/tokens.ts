// Design tokens: every colour, space and size used in the app lives here.
// There are two colour sets: light (white) mode and dark mode (Lab 03).

export type ThemeColors = {
  header: string; // top bar and tab bar background (dark green)
  headerText: string; // text and icons on the header
  accent: string; // burgundy: buttons, selected items, highlights
  accentLight: string;
  background: string; // screen background (cream)
  surface: string; // cards and input boxes
  title: string; // headings
  text: string; // normal text
  muted: string; // secondary text
  border: string;
  success: string;
  successLight: string;
  danger: string;
  dangerLight: string;
  white: string;
  tabActive: string; // selected tab on the green tab bar
  tabInactive: string;
};

// Colours: dark green + burgundy + cream (Home Finisher design).
export const lightColors: ThemeColors = {
  header: '#163B29',
  headerText: '#FFFFFF',
  accent: '#6E1C2A',
  accentLight: '#F3E6E4',
  background: '#F4F0E5',
  surface: '#FFFCF6',
  title: '#2A1D1A',
  text: '#3B302C',
  muted: '#857870',
  border: '#E6DED1',
  success: '#2E6B4E',
  successLight: '#E1EDE4',
  danger: '#B42318',
  dangerLight: '#FBE8E6',
  white: '#FFFFFF',
  tabActive: '#F4F0E5',
  tabInactive: '#8FAE9E',
};

export const darkColors: ThemeColors = {
  header: '#0E2419',
  headerText: '#F4F0E5',
  accent: '#B5475A',
  accentLight: '#3A1D24',
  background: '#0C1611',
  surface: '#16231C',
  title: '#F4F0E5',
  text: '#E6DFD4',
  muted: '#A2988C',
  border: '#28362F',
  success: '#4CAF7A',
  successLight: '#1A3326',
  danger: '#F07070',
  dangerLight: '#3A1E22',
  white: '#FFFFFF',
  tabActive: '#F4F0E5',
  tabInactive: '#6E8B7C',
};

export const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
} as const;

export const radius = {
  sm: 8,
  md: 14,
  lg: 20,
  pill: 999,
} as const;

export const fontSizes = {
  small: 13,
  body: 15,
  title: 18,
  heading: 26,
} as const;

// Soft shadow for cards (iOS uses shadow*, Android uses elevation).
export const shadow = {
  shadowColor: '#000000',
  shadowOpacity: 0.08,
  shadowRadius: 10,
  shadowOffset: { width: 0, height: 4 },
  elevation: 2,
} as const;
