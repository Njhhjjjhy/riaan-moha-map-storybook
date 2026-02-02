import React from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { EmptyState, type EmptyStateProps } from './EmptyState';

/* ==================== Types ==================== */

type PlaygroundProps = EmptyStateProps;

/* ==================== Meta ==================== */

const meta: Meta<PlaygroundProps> = {
  title: 'Components/Details/EmptyState',
  component: EmptyState,
  parameters: {
    layout: 'centered',
    backgrounds: {
      default: 'dark',
      values: [
        { name: 'dark', value: '#1E1F20' },
        { name: 'light', value: '#F9F9F9' },
      ],
    },
    docs: {
      description: {
        component: 'An empty state component displayed when no region or landmark is selected. Prompts users to interact with the map.',
      },
    },
  },
  tags: ['autodocs'],
  argTypes: {
    logoSrc: {
      control: 'text',
      description: 'Logo image source URL',
    },
    logoAlt: {
      control: 'text',
      description: 'Alt text for the logo',
    },
    title: {
      control: 'text',
      description: 'Main title text',
    },
    description: {
      control: 'text',
      description: 'Description text',
    },
  },
  args: {
    title: 'Select a Region or Landmark',
    description: 'Click on a town region or landmark marker on the map to view detailed statistics.',
  },
  decorators: [
    (Story) => (
      <div style={{ width: '280px', backgroundColor: 'var(--color-neutral-900)', padding: '24px', borderRadius: '8px' }}>
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<PlaygroundProps>;

/* ==================== Stories ==================== */

/**
 * The default playground for the EmptyState component.
 */
export const Playground: Story = {
  render: (args) => <EmptyState {...args} />,
};

/**
 * EmptyState with custom content for a different context.
 */
export const NoPropertiesFound: Story = {
  args: {
    title: 'No Properties Found',
    description: 'Try adjusting your search filters or zoom out to see more properties.',
  },
};

/**
 * EmptyState for loading context.
 */
export const LoadingComplete: Story = {
  args: {
    title: 'Select a Property',
    description: 'Choose a property from the list to view investment details and analysis.',
  },
};
