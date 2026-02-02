import React from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { ChatMessage, type ChatMessageProps } from './ChatMessage';

/* ==================== Types ==================== */

type PlaygroundProps = ChatMessageProps;

/* ==================== Meta ==================== */

const meta: Meta<PlaygroundProps> = {
  title: 'Components/Chat/ChatMessage',
  component: ChatMessage,
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component:
          'A chat message bubble component supporting user and assistant roles, markdown content, and action options.',
      },
    },
  },
  tags: ['autodocs'],
  argTypes: {
    onAction: { action: 'onAction' },
  },
  args: {
    message: {
      id: '1',
      role: 'assistant',
      content: 'This is an **assistant** message with a [link](https://example.com).',
      timestamp: new Date(),
    },
  },
};

export default meta;
type Story = StoryObj<PlaygroundProps>;

/* ==================== Stories ==================== */

/**
 * The default playground for the ChatMessage component.
 * Use the controls below to explore different configurations.
 */
export const Playground: Story = {
  render: ({ ...args }) => {
    return (
      <div style={{ maxWidth: 480 }}>
        <ChatMessage {...args} />
      </div>
    );
  },
};
