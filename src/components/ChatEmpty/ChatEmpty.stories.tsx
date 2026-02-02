import React from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { ChatEmpty, type ChatEmptyProps } from './ChatEmpty';

/* ==================== Types ==================== */

type PlaygroundProps = ChatEmptyProps;

/* ==================== Sample Data ==================== */

const sampleQuestions = [
  { id: '1', question: 'What are land prices near TSMC?' },
  { id: '2', question: 'Show traffic patterns' },
  { id: '3', question: 'How is the rail commute?' },
  { id: '4', question: 'What government plans affect the area?' },
];

/* ==================== Meta ==================== */

const meta: Meta<PlaygroundProps> = {
  title: 'Components/Chat/ChatEmpty',
  component: ChatEmpty,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component:
          'Empty state displayed in the chat panel when no messages exist. Shows a title, subtitle, and optional default question chips.',
      },
    },
  },
  tags: ['autodocs'],
  argTypes: {
    title: { control: 'text' },
    subtitle: { control: 'text' },
    onQuestionClick: { action: 'onQuestionClick' },
  },
  args: {
    questions: sampleQuestions,
  },
};

export default meta;
type Story = StoryObj<PlaygroundProps>;

/* ==================== Stories ==================== */

/**
 * The default playground for the ChatEmpty component.
 * Use the controls below to explore different configurations.
 */
export const Playground: Story = {
  render: ({ ...args }) => {
    return (
      <div style={{ width: 360, height: 400 }}>
        <ChatEmpty {...args} />
      </div>
    );
  },
};
