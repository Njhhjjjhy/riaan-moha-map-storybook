/**
 * Moha Map Design System - Motion Tokens
 *
 * Desktop-optimized animation and transition system.
 * Following best practices for smooth, purposeful motion.
 */

// Duration tokens
export const duration = {
  /** 0ms - Instant, no animation */
  instant: '0ms',

  /** 75ms - Micro interactions (button press feedback) */
  fastest: '75ms',

  /** 150ms - Quick transitions (hover states, focus) */
  fast: '150ms',

  /** 200ms - Standard transitions (most UI interactions) */
  normal: '200ms',

  /** 300ms - Deliberate transitions (panels, expansions) */
  slow: '300ms',

  /** 500ms - Complex animations (page transitions, modals) */
  slower: '500ms',

  /** 700ms - Dramatic animations (onboarding, celebrations) */
  slowest: '700ms',
} as const;

// Easing curves
export const easing = {
  /** Linear - Constant speed, use sparingly */
  linear: 'linear',

  /** Ease - Default browser easing */
  default: 'ease',

  /** Ease-in - Slow start, for exits */
  in: 'cubic-bezier(0.4, 0, 1, 1)',

  /** Ease-out - Slow end, for entrances */
  out: 'cubic-bezier(0, 0, 0.2, 1)',

  /** Ease-in-out - Smooth start and end */
  inOut: 'cubic-bezier(0.4, 0, 0.2, 1)',

  /** Spring-like bounce */
  bounce: 'cubic-bezier(0.34, 1.56, 0.64, 1)',

  /** Emphasized - More dramatic ease-out */
  emphasized: 'cubic-bezier(0.2, 0, 0, 1)',

  /** Decelerate - Quick start, gentle end */
  decelerate: 'cubic-bezier(0, 0, 0.3, 1)',

  /** Accelerate - Gentle start, quick end */
  accelerate: 'cubic-bezier(0.3, 0, 1, 1)',
} as const;

// Transition presets
export const transition = {
  /** Quick color/opacity changes */
  colors: `color ${duration.fast} ${easing.inOut}, background-color ${duration.fast} ${easing.inOut}, border-color ${duration.fast} ${easing.inOut}`,

  /** Standard hover effect */
  hover: `all ${duration.fast} ${easing.out}`,

  /** Focus ring appearance */
  focus: `box-shadow ${duration.fast} ${easing.out}, outline ${duration.fast} ${easing.out}`,

  /** Transform animations */
  transform: `transform ${duration.normal} ${easing.out}`,

  /** Opacity fades */
  opacity: `opacity ${duration.normal} ${easing.inOut}`,

  /** General all properties */
  all: `all ${duration.normal} ${easing.inOut}`,

  /** Smooth expansion/collapse */
  expand: `height ${duration.slow} ${easing.emphasized}, opacity ${duration.normal} ${easing.inOut}`,

  /** Modal/dialog appearance */
  modal: `opacity ${duration.normal} ${easing.out}, transform ${duration.slow} ${easing.emphasized}`,

  /** Slide animations */
  slide: `transform ${duration.slow} ${easing.out}`,
} as const;

// Animation keyframes (CSS custom properties format)
export const keyframes = {
  fadeIn: {
    from: { opacity: '0' },
    to: { opacity: '1' },
  },
  fadeOut: {
    from: { opacity: '1' },
    to: { opacity: '0' },
  },
  slideInUp: {
    from: { transform: 'translateY(16px)', opacity: '0' },
    to: { transform: 'translateY(0)', opacity: '1' },
  },
  slideInDown: {
    from: { transform: 'translateY(-16px)', opacity: '0' },
    to: { transform: 'translateY(0)', opacity: '1' },
  },
  slideInLeft: {
    from: { transform: 'translateX(-16px)', opacity: '0' },
    to: { transform: 'translateX(0)', opacity: '1' },
  },
  slideInRight: {
    from: { transform: 'translateX(16px)', opacity: '0' },
    to: { transform: 'translateX(0)', opacity: '1' },
  },
  scaleIn: {
    from: { transform: 'scale(0.95)', opacity: '0' },
    to: { transform: 'scale(1)', opacity: '1' },
  },
  scaleOut: {
    from: { transform: 'scale(1)', opacity: '1' },
    to: { transform: 'scale(0.95)', opacity: '0' },
  },
  pulse: {
    '0%, 100%': { opacity: '1' },
    '50%': { opacity: '0.5' },
  },
  spin: {
    from: { transform: 'rotate(0deg)' },
    to: { transform: 'rotate(360deg)' },
  },
} as const;

// Animation presets
export const animation = {
  /** Fade in */
  fadeIn: `fadeIn ${duration.normal} ${easing.out} forwards`,

  /** Fade out */
  fadeOut: `fadeOut ${duration.normal} ${easing.in} forwards`,

  /** Slide up into view */
  slideInUp: `slideInUp ${duration.slow} ${easing.emphasized} forwards`,

  /** Slide down into view */
  slideInDown: `slideInDown ${duration.slow} ${easing.emphasized} forwards`,

  /** Slide in from left */
  slideInLeft: `slideInLeft ${duration.slow} ${easing.emphasized} forwards`,

  /** Slide in from right */
  slideInRight: `slideInRight ${duration.slow} ${easing.emphasized} forwards`,

  /** Scale in (modals, popovers) */
  scaleIn: `scaleIn ${duration.slow} ${easing.bounce} forwards`,

  /** Scale out */
  scaleOut: `scaleOut ${duration.normal} ${easing.in} forwards`,

  /** Pulsing effect (loading, attention) */
  pulse: `pulse 2s ${easing.inOut} infinite`,

  /** Spinning (loading indicators) */
  spin: `spin 1s ${easing.linear} infinite`,
} as const;

// Reduced motion alternatives
export const reducedMotion = {
  /** Use for prefers-reduced-motion media query */
  duration: '0ms',
  transition: 'none',
  animation: 'none',
} as const;

// Complete motion system export
export const motion = {
  duration,
  easing,
  transition,
  keyframes,
  animation,
  reducedMotion,
} as const;

export type Motion = typeof motion;
