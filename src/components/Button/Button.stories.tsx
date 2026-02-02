import React from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { Button, type ButtonProps } from './Button';

/* ==================== Icons ==================== */

const ArrowIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M6 12L10 8L6 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const PlusIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M8 3V13M3 8H13" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
  </svg>
);

/* ==================== Types ==================== */

type PlaygroundProps = ButtonProps & {
  hasLeadingIcon: boolean;
  hasTrailingIcon: boolean;
  state: 'default' | 'hover' | 'focus' | 'disabled';
};

/* ==================== Meta ==================== */

const meta: Meta<PlaygroundProps> = {
  title: 'Components/UI/Button',
  component: Button,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: 'A versatile button component with multiple variants, sizes, and states. Uses the Moha design tokens for consistent styling.',
      },
    },
  },
  tags: ['autodocs'],
  argTypes: {
    children: {
      control: 'text',
    },
    variant: {
      control: 'select',
      options: ['primary', 'secondary', 'border', 'ghost', 'warning'],
    },
    size: {
      control: 'select',
      options: ['sm', 'md'],
    },
    state: {
      control: 'select',
      options: ['default', 'hover', 'focus', 'disabled'],
    },
    hasLeadingIcon: {
      control: 'boolean',
    },
    hasTrailingIcon: {
      control: 'boolean',
    },
    fullWidth: {
      control: 'boolean',
    },
    isLoading: {
      control: 'boolean',
    },
    // Hide these - controlled by other args
    disabled: { table: { disable: true } },
    iconLeft: { table: { disable: true } },
    iconRight: { table: { disable: true } },
    className: { table: { disable: true } },
  },
  args: {
    children: 'Click me',
    variant: 'primary',
    size: 'md',
    state: 'default',
    hasLeadingIcon: false,
    hasTrailingIcon: false,
    fullWidth: false,
    isLoading: false,
  },
};

export default meta;
type Story = StoryObj<PlaygroundProps>;

/* ==================== Stories ==================== */

/**
 * The default playground for the Button component.
 * Use the controls below to explore different configurations.
 */
export const Playground: Story = {
  render: ({ hasLeadingIcon, hasTrailingIcon, state, ...args }) => {
    const stateClass = state === 'hover' ? 'force-hover' : state === 'focus' ? 'force-focus' : '';
    const isDisabled = state === 'disabled';

    return (
      <Button
        {...args}
        disabled={isDisabled}
        className={stateClass}
        iconLeft={hasLeadingIcon ? <PlusIcon /> : undefined}
        iconRight={hasTrailingIcon ? <ArrowIcon /> : undefined}
      />
    );
  },
};
