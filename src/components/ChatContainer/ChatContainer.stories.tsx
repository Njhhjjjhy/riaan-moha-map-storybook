import React from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { ChatContainer, type ChatContainerProps } from './ChatContainer';
import type { ChatMessageData } from '../ChatMessage';
import type { DefaultQuestion } from '../ChatEmpty';

/* ==================== Sample Data ==================== */

const sampleQuestions: DefaultQuestion[] = [
  { id: '1', question: 'What are land prices near TSMC?' },
  { id: '2', question: 'Show traffic patterns' },
  { id: '3', question: 'How is the rail commute?' },
  { id: '4', question: 'What government plans affect the area?' },
];

const sampleMessages: ChatMessageData[] = [
  {
    id: 'msg-1',
    role: 'user',
    content: 'What are land prices near TSMC?',
    timestamp: new Date(),
  },
  {
    id: 'msg-2',
    role: 'assistant',
    content:
      'Land prices near **TSMC Fab 1** in Kikuyo have risen significantly. The average price per tsubo is around **¥350,000**, representing a **+12% YoY** increase. Properties within 5km of the factory have seen the strongest appreciation.',
    timestamp: new Date(),
  },
  {
    id: 'msg-3',
    role: 'user',
    content: 'How is the rail commute?',
    timestamp: new Date(),
  },
  {
    id: 'msg-4',
    role: 'assistant',
    content:
      'The main rail line is the **JR Hohi Line**, connecting Kumamoto Station to Ozu and Kikuyo areas. Average commute time is about **25 minutes** from Ozu Station.',
    timestamp: new Date(),
  },
];

/* ==================== Types ==================== */

type PlaygroundProps = ChatContainerProps;

/* ==================== Meta ==================== */

const meta: Meta<PlaygroundProps> = {
  title: 'Components/Chat/ChatContainer',
  component: ChatContainer,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component:
          'The main chat container that composes ChatMessage, ChatInput, and ChatEmpty. Displays message history, a loading indicator, remaining default question chips, and a text input.',
      },
    },
  },
  tags: ['autodocs'],
  argTypes: {
    isLoading: { control: 'boolean' },
    inputPlaceholder: { control: 'text' },
    onSendMessage: { action: 'onSendMessage' },
    onDefaultQuestionClick: { action: 'onDefaultQuestionClick' },
    onMessageAction: { action: 'onMessageAction' },
  },
  args: {
    messages: sampleMessages,
    defaultQuestions: sampleQuestions,
    isLoading: false,
  },
};

export default meta;
type Story = StoryObj<PlaygroundProps>;

/* ==================== Stories ==================== */

/**
 * The default playground for the ChatContainer component.
 * Use the controls below to explore different configurations.
 */
export const Playground: Story = {
  render: ({ ...args }) => {
    return (
      <div style={{ width: 400, height: 600, border: '1px solid #ddd', borderRadius: 12 }}>
        <ChatContainer {...args} />
      </div>
    );
  },
};
