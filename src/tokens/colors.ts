/**
 * Moha Map Design System - Color Tokens
 *
 * Color palette with semantic and scale-based colors.
 * Light mode only.
 */

// Brand Colors
export const brand = {
  amber: '#FBB931',
  orange: '#FF9424', // Minimal use in this project
} as const;

// Interaction Colors
export const interaction = {
  error: '#D03131',
  success: '#19B64E',
  disabled: '#8E8F8F',
  hyperlink: '#1282C0',
} as const;

// Base Colors
export const base = {
  black: '#1E1F20',
  white: '#FEFEFE',
  background: '#F9F9F9',
} as const;

// Neutral Scale (50-950)
export const neutral = {
  50: '#FFFFFF',
  100: '#EDEEF1',
  200: '#D8DBDF',
  300: '#B6BAC3',
  400: '#8E95A2',
  500: '#6B7280',
  600: '#5B616E',
  700: '#4A4E5A',
  800: '#40444C',
  900: '#383A42',
  950: '#25272C',
} as const;

// Amber Scale (50-950)
export const amber = {
  50: '#FFFBEC',
  100: '#FEF2C9',
  200: '#FCE590',
  300: '#FBD259',
  400: '#FBB931',
  500: '#FFB111',
  600: '#F5A500',
  700: '#E79B00',
  800: '#D79000',
  900: '#BB7D00',
  950: '#A36D00',
} as const;

// Orange Scale (50-950) - Minimal use
export const orange = {
  50: '#FFF7EE',
  100: '#FFEDD6',
  200: '#FDD6AD',
  300: '#FBB979',
  400: '#FF9424',
  500: '#FF8505',
  600: '#EF7A00',
  700: '#E37400',
  800: '#CF6A00',
  900: '#B95F00',
  950: '#A05200',
} as const;

// Green Scale (50-950)
export const green = {
  50: '#F0FDF4',
  100: '#DDFCE8',
  200: '#BDF6D1',
  300: '#8EE5AD',
  400: '#52DC83',
  500: '#19B64E',
  600: '#12A443',
  700: '#12953E',
  800: '#0F7D34',
  900: '#0C6C2D',
  950: '#0A5925',
} as const;

// Blue Scale (50-950) - Complementary to Amber
export const blue = {
  50: '#EFF6FF',
  100: '#DBEAFE',
  200: '#BFDBFE',
  300: '#93C5FD',
  400: '#60A5FA',
  500: '#3B82F6',
  600: '#2563EB',
  700: '#1D4ED8',
  800: '#1E40AF',
  900: '#1E3A8A',
  950: '#172554',
} as const;

// Semantic Color Aliases
export const semantic = {
  // Text
  textPrimary: base.black,
  textSecondary: neutral[600],
  textMuted: neutral[400],
  textInverse: base.white,

  // Backgrounds
  bgPrimary: base.white,
  bgSecondary: base.background,
  bgTertiary: neutral[100],

  // Borders
  borderDefault: neutral[200],
  borderMuted: neutral[100],
  borderStrong: neutral[300],

  // Interactive states
  linkDefault: interaction.hyperlink,
  linkHover: blue[700],

  // Status
  statusError: interaction.error,
  statusSuccess: interaction.success,
  statusWarning: amber[500],
  statusInfo: blue[500],
} as const;

// Complete color system export
export const colors = {
  brand,
  interaction,
  base,
  neutral,
  amber,
  orange,
  green,
  blue,
  semantic,
} as const;

export type Colors = typeof colors;
