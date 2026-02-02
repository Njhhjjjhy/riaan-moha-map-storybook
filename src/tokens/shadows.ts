/**
 * Moha Map Design System - Shadow Tokens
 *
 * Desktop-optimized elevation system.
 * Shadows use neutral tones for a clean, professional look.
 */

// Shadow color base (using neutral palette)
const shadowColor = 'rgba(30, 31, 32, 0.1)'; // Based on base.black
const shadowColorMedium = 'rgba(30, 31, 32, 0.15)';
const shadowColorStrong = 'rgba(30, 31, 32, 0.2)';

// Elevation shadows
export const shadow = {
  /** No shadow */
  none: 'none',

  /** Subtle lift - cards, buttons resting state */
  xs: `0 1px 2px 0 ${shadowColor}`,

  /** Small elevation - hover states, dropdowns */
  sm: `0 1px 3px 0 ${shadowColor}, 0 1px 2px -1px ${shadowColor}`,

  /** Medium elevation - floating elements, active cards */
  md: `0 4px 6px -1px ${shadowColorMedium}, 0 2px 4px -2px ${shadowColor}`,

  /** Large elevation - modals, popovers */
  lg: `0 10px 15px -3px ${shadowColorMedium}, 0 4px 6px -4px ${shadowColor}`,

  /** Extra large elevation - dialogs, overlays */
  xl: `0 20px 25px -5px ${shadowColorStrong}, 0 8px 10px -6px ${shadowColorMedium}`,

  /** Maximum elevation - critical overlays */
  '2xl': `0 25px 50px -12px ${shadowColorStrong}`,
} as const;

// Focus ring shadows (for accessibility)
export const focusRing = {
  /** Default focus ring - blue */
  default: '0 0 0 2px #FEFEFE, 0 0 0 4px #3B82F6',

  /** Error focus ring - red */
  error: '0 0 0 2px #FEFEFE, 0 0 0 4px #D03131',

  /** Success focus ring - green */
  success: '0 0 0 2px #FEFEFE, 0 0 0 4px #19B64E',
} as const;

// Inner shadows (for inset effects)
export const innerShadow = {
  /** Subtle inset - pressed buttons, inputs */
  sm: 'inset 0 1px 2px 0 rgba(0, 0, 0, 0.05)',

  /** Medium inset - depressed areas */
  md: 'inset 0 2px 4px 0 rgba(0, 0, 0, 0.1)',
} as const;

// Colored shadows (for special cases)
export const coloredShadow = {
  /** Amber glow - brand highlights */
  amber: '0 4px 14px 0 rgba(251, 185, 49, 0.25)',

  /** Blue glow - interactive highlights */
  blue: '0 4px 14px 0 rgba(59, 130, 246, 0.25)',

  /** Green glow - success states */
  green: '0 4px 14px 0 rgba(25, 182, 78, 0.25)',

  /** Error glow - error states */
  error: '0 4px 14px 0 rgba(208, 49, 49, 0.25)',
} as const;

// Complete shadow system export
export const shadows = {
  shadow,
  focusRing,
  innerShadow,
  coloredShadow,
} as const;

export type Shadows = typeof shadows;
