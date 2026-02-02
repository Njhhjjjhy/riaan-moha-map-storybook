import '../src/styles/global.css';
import mohaTheme from './mohaTheme';

/** @type { import('@storybook/react-vite').Preview } */
const preview = {
  parameters: {
    docs: {
      theme: mohaTheme,
    },
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
    backgrounds: {
      default: 'light',
      values: [
        { name: 'light', value: '#FEFEFE' },
        { name: 'background', value: '#F9F9F9' },
        { name: 'dark', value: '#1E1F20' },
      ],
    },
    a11y: {
      // 'todo' - show a11y violations in the test UI only
      // 'error' - fail CI on a11y violations
      // 'off' - skip a11y checks entirely
      test: "todo"
    },
    options: {
      storySort: {
        order: [
          'Introduction',
          'Foundations',
          ['Color', 'Typography', 'Spacing', 'Shadows', 'Motion', 'Animation', 'Interaction'],
          'Guidelines',
          ['Design Principles', 'Accessibility'],
          'Components',
        ],
      },
    },
  },
};

export default preview;
