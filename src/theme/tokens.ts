// Design tokens: every colour, space and size used in the app lives here.
// There are two colour sets: light (white) mode and dark mode (Lab 03).

export type ThemeColors = {
  header: string; // top bar and tab bar background
  headerText: string; // text and icons on the header
  accent: string; // warm orange: buttons, active tab, highlights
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
  header: '#1E2A44',
  headerText: '#FFFFFF',
  accent: '#F28C38',
  accentLight: '#FDEBDC',
  background: '#F6F7FB',
  surface: '#FFFFFF',
  title: '#1E2A44',
  text: '#1F2937',
  muted: '#6B7280',
  border: '#E5E7EB',
  success: '#2E9E6B',
  successLight: '#E3F4EC',
  danger: '#D64545',
  dangerLight: '#FDECEC',
  white: '#FFFFFF',
  tabInactive: '#9AA5B8',
};

export const darkColors: ThemeColors = {
  header: '#111827',
  headerText: '#F9FAFB',
  accent: '#F59E4B',
  accentLight: '#3A2A1C',
  background: '#0B1120',
  surface: '#1A2233',
  title: '#F9FAFB',
  text: '#E5E7EB',
  muted: '#9CA3AF',
  border: '#2A3447',
  success: '#34C285',
  successLight: '#16352A',
  danger: '#F07070',
  dangerLight: '#3A1E22',
  white: '#FFFFFF',
  tabInactive: '#6B7280',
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
