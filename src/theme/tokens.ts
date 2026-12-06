// Design tokens: every colour, space and size used in the app lives here.
// There are two colour sets: light (white) mode and dark mode (Lab 03).

export type ThemeColors = {
  header: string; // top bar and tab bar background
  headerText: string; // text and icons on the header
  accent: string; // green: buttons, active tab, highlights
  accentLight: string;
  background: string; // screen background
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
  tabInactive: string;
};

export const lightColors: ThemeColors = {
  header: '#1F4D3A',
  headerText: '#FFFFFF',
  accent: '#2F855A',
  accentLight: '#E3F2EA',
  background: '#F3F6F4',
  surface: '#FFFFFF',
  title: '#1B3A2C',
  text: '#1F2937',
  muted: '#6B7A72',
  border: '#E1E8E4',
  success: '#2F855A',
  successLight: '#E3F2EA',
  danger: '#D64545',
  dangerLight: '#FDECEC',
  white: '#FFFFFF',
  tabInactive: '#A9C7B8',
};

export const darkColors: ThemeColors = {
  header: '#10231A',
  headerText: '#F1F5F3',
  accent: '#3FA66F',
  accentLight: '#1A3326',
  background: '#0B1511',
  surface: '#15221C',
  title: '#F1F5F3',
  text: '#E2E8E4',
  muted: '#9AAFA4',
  border: '#24362D',
  success: '#48BB78',
  successLight: '#1A3326',
  danger: '#F07070',
  dangerLight: '#3A1E22',
  white: '#FFFFFF',
  tabInactive: '#5F7A6C',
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
