import React from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { MarkdownText, type MarkdownTextProps } from './MarkdownText';

/* ==================== Types ==================== */

type PlaygroundProps = MarkdownTextProps;

/* ==================== Meta ==================== */

const meta: Meta<PlaygroundProps> = {
  title: 'Components/Chat/MarkdownText',
  component: MarkdownText,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component:
          'A simple markdown renderer for chat messages. Supports **bold** text and [links](url).',
      },
    },
  },
  tags: ['autodocs'],
  argTypes: {
    content: {
      control: 'text',
    },
    className: {
      control: 'text',
    },
  },
  args: {
    content: 'This is **bold text** and a [link](https://example.com).',
  },
};

export default meta;
type Story = StoryObj<PlaygroundProps>;

/* ==================== Stories ==================== */

/**
 * The default playground for the MarkdownText component.
 * Use the controls below to explore different configurations.
 */
export const Playground: Story = {
  render: ({ ...args }) => {
    return <MarkdownText {...args} />;
  },
};
