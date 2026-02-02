/**
 * Moha Map Design System - Storybook Theme
 *
 * Custom Storybook theme using Moha design tokens.
 */
import { create } from 'storybook/theming';

export default create({
  base: 'light',

  // Brand
  brandTitle: 'Moha Map Design System',
  brandUrl: '/',
  brandTarget: '_self',

  // Colors - using Moha design tokens
  colorPrimary: '#FBB931', // --color-brand-amber
  colorSecondary: '#FF9424', // --color-brand-orange

  // UI
  appBg: '#F9F9F9', // --color-base-background
  appContentBg: '#FEFEFE', // --color-base-white
  appPreviewBg: '#FEFEFE', // --color-base-white
  appBorderColor: '#D8DBDF', // --color-neutral-200
  appBorderRadius: 8, // --radius-md

  // Text colors
  textColor: '#1E1F20', // --color-base-black
  textInverseColor: '#FEFEFE', // --color-base-white
  textMutedColor: '#6B7280', // --color-neutral-500

  // Toolbar
  barTextColor: '#5B616E', // --color-neutral-600
  barSelectedColor: '#FBB931', // --color-brand-amber
  barHoverColor: '#FF9424', // --color-brand-orange
  barBg: '#FEFEFE', // --color-base-white

  // Buttons
  buttonBg: '#FBB931', // --color-brand-amber
  buttonBorder: '#FBB931', // --color-brand-amber

  // Inputs
  inputBg: '#FEFEFE', // --color-base-white
  inputBorder: '#D8DBDF', // --color-neutral-200
  inputTextColor: '#1E1F20', // --color-base-black
  inputBorderRadius: 8, // --radius-md

  // Typography
  fontBase: '"Noto Sans JP", system-ui, -apple-system, sans-serif', // --font-family-body
  fontCode: 'ui-monospace, SFMono-Regular, "SF Mono", Menlo, Consolas, monospace', // --font-family-mono
});
