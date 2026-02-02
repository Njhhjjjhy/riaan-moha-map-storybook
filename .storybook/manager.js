/**
 * Storybook Manager Configuration
 *
 * Applies the Moha Map custom theme to the Storybook UI.
 */
import { addons } from 'storybook/manager-api';
import mohaTheme from './mohaTheme';

addons.setConfig({
  theme: mohaTheme,
  sidebar: {
    showRoots: true,
  },
});
