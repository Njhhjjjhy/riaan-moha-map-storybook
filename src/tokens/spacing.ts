/**
 * Moha Map Design System - Spacing Tokens
 *
 * Desktop-optimized spacing scale.
 * Minimum meaningful spacing: 8px
 */

// Raw spacing scale (8px base with 4px fine-tuning)
// Provides fine control at small sizes, larger jumps for sections
export const space = {
  0: '0px',
  1: '8px',    // Base minimum meaningful spacing
  2: '12px',   // +4px - fine adjustment
  3: '16px',   // +4px
  4: '20px',   // +4px
  5: '24px',   // +4px
  6: '32px',   // +8px - section level
  7: '40px',   // +8px
  8: '48px',   // +8px
  10: '64px',  // Large spacing
  12: '80px',  // Page-level
  16: '128px', // Maximum
} as const;

// Semantic spacing tokens (desktop-optimized)
export const spacing = {
  /** 8px - Minimum meaningful spacing */
  xxs: space[1],

  /** 12px - Small gaps between related items */
  xs: space[2],

  /** 16px - Default component padding */
  s: space[3],

  /** 20px - Medium spacing between elements */
  md: space[4],

  /** 24px - Standard section padding */
  l: space[5],

  /** 32px - Large section spacing */
  xl: space[6],

  /** 40px - Extra large spacing */
  xxl: space[7],

  /** 48px - Major section breaks */
  '3xl': space[8],

  /** 64px - Page-level spacing */
  '4xl': space[10],

  /** 80px - Maximum spacing */
  '5xl': space[12],
} as const;

// Component-specific spacing
export const componentSpacing = {
  // Button padding (vertical horizontal)
  buttonPaddingSm: `${space[1]} ${space[3]}`,   // 8px 16px
  buttonPaddingMd: `${space[2]} ${space[4]}`,   // 12px 20px
  buttonPaddingLg: `${space[3]} ${space[5]}`,   // 16px 24px

  // Input padding
  inputPaddingSm: `${space[1]} ${space[2]}`,    // 8px 12px
  inputPaddingMd: `${space[2]} ${space[3]}`,    // 12px 16px
  inputPaddingLg: `${space[3]} ${space[4]}`,    // 16px 20px

  // Card padding
  cardPaddingSm: space[3],   // 16px
  cardPaddingMd: space[5],   // 24px
  cardPaddingLg: space[6],   // 32px

  // Section spacing
  sectionGapSm: space[5],    // 24px
  sectionGapMd: space[6],    // 32px
  sectionGapLg: space[8],    // 48px

  // Stack spacing (vertical rhythm)
  stackXs: space[1],         // 8px
  stackSm: space[2],         // 12px
  stackMd: space[3],         // 16px
  stackLg: space[5],         // 24px
  stackXl: space[6],         // 32px

  // Inline spacing (horizontal)
  inlineXs: space[1],        // 8px
  inlineSm: space[2],        // 12px
  inlineMd: space[3],        // 16px
  inlineLg: space[5],        // 24px
} as const;

// Gap utilities
export const gap = {
  0: space[0],    // 0px
  1: space[1],    // 8px
  2: space[2],    // 12px
  3: space[3],    // 16px
  4: space[4],    // 20px
  5: space[5],    // 24px
  6: space[6],    // 32px
  7: space[7],    // 40px
  8: space[8],    // 48px
  10: space[10],  // 64px
  12: space[12],  // 80px
  16: space[16],  // 128px
} as const;

// Complete spacing system export
export const spacingSystem = {
  space,
  spacing,
  componentSpacing,
  gap,
} as const;

export type SpacingSystem = typeof spacingSystem;
