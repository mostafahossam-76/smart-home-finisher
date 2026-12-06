// Design tokens: every colour, space and size used in the app lives here.
// Change a value once and the whole app updates (Lab 03).

export const colors = {
  primary: '#1E2A44', // dark navy: headers, tab bar, main text on cards
  accent: '#F28C38', // warm orange: buttons, active tab, highlights
  accentLight: '#FDEBDC',
  background: '#F6F7FB',
  surface: '#FFFFFF',
  text: '#1F2937',
  muted: '#6B7280',
  border: '#E5E7EB',
  success: '#2E9E6B',
  successLight: '#E3F4EC',
  danger: '#D64545',
  dangerLight: '#FDECEC',
  white: '#FFFFFF',
} as const;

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
  shadowOpacity: 0.06,
  shadowRadius: 10,
  shadowOffset: { width: 0, height: 4 },
  elevation: 2,
} as const;
