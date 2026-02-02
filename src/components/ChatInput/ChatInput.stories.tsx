import React from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { ChatInput, type ChatInputProps } from './ChatInput';

/* ==================== Types ==================== */

type PlaygroundProps = ChatInputProps;

/* ==================== Meta ==================== */

const meta: Meta<PlaygroundProps> = {
  title: 'Components/Chat/ChatInput',
  component: ChatInput,
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component:
          'A chat text input with a send button. Supports Enter to send and disabled/loading states.',
      },
    },
  },
  tags: ['autodocs'],
  argTypes: {
    isLoading: { control: 'boolean' },
    placeholder: { control: 'text' },
    onSend: { action: 'onSend' },
  },
  args: {
    isLoading: false,
    placeholder: 'Ask about Kumamoto...',
  },
};

export default meta;
type Story = StoryObj<PlaygroundProps>;

/* ==================== Stories ==================== */

/**
 * The default playground for the ChatInput component.
 * Use the controls below to explore different configurations.
 */
export const Playground: Story = {
  render: ({ ...args }) => {
    return (
      <div style={{ maxWidth: 480 }}>
        <ChatInput {...args} />
      </div>
    );
  },
};
