/**
 * Moha Map Design System - Typography Tokens
 *
 * Base: 18px
 * Scale: 1.250 (Major Third)
 *
 * Font assignments:
 * - Rem: Headlines, Labels, Menu items, CTAs
 * - Noto Sans JP: Body text
 */

// Font Families
export const fontFamily = {
  heading: '"Rem", system-ui, sans-serif',
  body: '"Noto Sans JP", system-ui, sans-serif',
  mono: 'ui-monospace, SFMono-Regular, "SF Mono", Menlo, Consolas, monospace',
} as const;

// Font Weights
export const fontWeight = {
  regular: 400,
  medium: 500,
  semibold: 600,
  bold: 700,
} as const;

// Base size and scale
const BASE_SIZE = 18; // px
const SCALE_RATIO = 1.25; // Major Third

// Helper to calculate scale step
const scaleStep = (step: number): number =>
  Math.round(BASE_SIZE * Math.pow(SCALE_RATIO, step) * 100) / 100;

// Font Sizes (calculated from 18px base with 1.250 ratio)
export const fontSize = {
  // Downscale
  xs: `${scaleStep(-2)}px`, // ~11.5px (0.64rem)
  sm: `${scaleStep(-1)}px`, // ~14.4px (0.8rem)

  // Base
  base: `${BASE_SIZE}px`, // 18px (1rem)

  // Upscale
  lg: `${scaleStep(1)}px`, // ~22.5px (1.25rem)
  xl: `${scaleStep(2)}px`, // ~28.1px (1.56rem)
  '2xl': `${scaleStep(3)}px`, // ~35.2px (1.95rem)
  '3xl': `${scaleStep(4)}px`, // ~43.9px (2.44rem)
  '4xl': `${scaleStep(5)}px`, // ~54.9px (3.05rem)
} as const;

// Font Sizes in rem (for responsive scaling)
export const fontSizeRem = {
  xs: '0.64rem',
  sm: '0.8rem',
  base: '1rem',
  lg: '1.25rem',
  xl: '1.56rem',
  '2xl': '1.95rem',
  '3xl': '2.44rem',
  '4xl': '3.05rem',
} as const;

// Line Heights
export const lineHeight = {
  tight: '125%', // Headlines, Labels
  normal: '150%', // Body text
  relaxed: '175%', // Long-form content
} as const;

// Letter Spacing
export const letterSpacing = {
  tight: '-0.02em',
  normal: '0.0025em', // 0.25%
  wide: '0.05em',
} as const;

// Typography Presets - Headlines (Rem font)
export const headline = {
  h1: {
    fontFamily: fontFamily.heading,
    fontSize: fontSize['3xl'], // ~44px
    fontSizeRem: fontSizeRem['3xl'],
    lineHeight: lineHeight.tight,
    letterSpacing: letterSpacing.normal,
    fontWeight: fontWeight.semibold,
    clamp: 'clamp(2.2rem, 4vw, 2.44rem)',
  },
  h2: {
    fontFamily: fontFamily.heading,
    fontSize: fontSize['2xl'], // ~35px
    fontSizeRem: fontSizeRem['2xl'],
    lineHeight: lineHeight.tight,
    letterSpacing: letterSpacing.normal,
    fontWeight: fontWeight.semibold,
    clamp: 'clamp(1.8rem, 3.5vw, 1.95rem)',
  },
  h3: {
    fontFamily: fontFamily.heading,
    fontSize: fontSize.xl, // ~28px
    fontSizeRem: fontSizeRem.xl,
    lineHeight: lineHeight.tight,
    letterSpacing: letterSpacing.normal,
    fontWeight: fontWeight.semibold,
    clamp: 'clamp(1.4rem, 3vw, 1.56rem)',
  },
  h4: {
    fontFamily: fontFamily.heading,
    fontSize: fontSize.lg, // ~22.5px
    fontSizeRem: fontSizeRem.lg,
    lineHeight: lineHeight.tight,
    letterSpacing: letterSpacing.normal,
    fontWeight: fontWeight.semibold,
    clamp: 'clamp(1.15rem, 2.5vw, 1.25rem)',
  },
  h5: {
    fontFamily: fontFamily.heading,
    fontSize: fontSize.base, // 18px
    fontSizeRem: fontSizeRem.base,
    lineHeight: lineHeight.tight,
    letterSpacing: letterSpacing.normal,
    fontWeight: fontWeight.semibold,
    clamp: 'clamp(0.95rem, 2vw, 1rem)',
  },
} as const;

// Typography Presets - Body (Noto Sans JP)
export const body = {
  lg: {
    fontFamily: fontFamily.body,
    fontSize: fontSize.lg, // ~22.5px
    fontSizeRem: fontSizeRem.lg,
    lineHeight: lineHeight.normal,
    letterSpacing: letterSpacing.normal,
    fontWeight: fontWeight.regular,
    clamp: 'clamp(1.15rem, 1.5vw, 1.25rem)',
  },
  md: {
    fontFamily: fontFamily.body,
    fontSize: fontSize.base, // 18px (base)
    fontSizeRem: fontSizeRem.base,
    lineHeight: lineHeight.normal,
    letterSpacing: letterSpacing.normal,
    fontWeight: fontWeight.regular,
    clamp: 'clamp(0.95rem, 1vw, 1rem)',
  },
  sm: {
    fontFamily: fontFamily.body,
    fontSize: fontSize.sm, // ~14.4px
    fontSizeRem: fontSizeRem.sm,
    lineHeight: lineHeight.normal,
    letterSpacing: letterSpacing.normal,
    fontWeight: fontWeight.regular,
    clamp: 'clamp(0.75rem, 0.8vw, 0.8rem)',
  },
  xs: {
    fontFamily: fontFamily.body,
    fontSize: fontSize.xs, // ~11.5px
    fontSizeRem: fontSizeRem.xs,
    lineHeight: lineHeight.normal,
    letterSpacing: letterSpacing.normal,
    fontWeight: fontWeight.regular,
    clamp: 'clamp(0.6rem, 0.7vw, 0.64rem)',
  },
} as const;

// Typography Presets - Labels (Rem font)
export const label = {
  lg: {
    fontFamily: fontFamily.heading,
    fontSize: fontSize.base, // 18px
    fontSizeRem: fontSizeRem.base,
    lineHeight: lineHeight.tight,
    letterSpacing: letterSpacing.normal,
    fontWeight: fontWeight.medium,
  },
  md: {
    fontFamily: fontFamily.heading,
    fontSize: fontSize.sm, // ~14.4px
    fontSizeRem: fontSizeRem.sm,
    lineHeight: lineHeight.tight,
    letterSpacing: letterSpacing.normal,
    fontWeight: fontWeight.medium,
  },
  sm: {
    fontFamily: fontFamily.heading,
    fontSize: fontSize.xs, // ~11.5px
    fontSizeRem: fontSizeRem.xs,
    lineHeight: lineHeight.tight,
    letterSpacing: letterSpacing.normal,
    fontWeight: fontWeight.medium,
  },
} as const;

// Complete typography system export
export const typography = {
  fontFamily,
  fontWeight,
  fontSize,
  fontSizeRem,
  lineHeight,
  letterSpacing,
  headline,
  body,
  label,
  baseSize: BASE_SIZE,
  scaleRatio: SCALE_RATIO,
} as const;

export type Typography = typeof typography;
