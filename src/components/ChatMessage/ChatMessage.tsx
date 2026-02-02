'use client';

import React, { forwardRef } from 'react';
import { MarkdownText } from '../MarkdownText';
import './ChatMessage.css';

export type ChatRole = 'user' | 'assistant';

export interface ChatAction {
  type: 'show_region' | 'show_landmark' | 'show_property' | 'show_comparison' | 'set_layer' | 'pan_to';
  payload?: string;
}

export interface ChatOption {
  label: string;
  action: ChatAction;
}

export interface ChatMessageData {
  id: string;
  role: ChatRole;
  content: string;
  timestamp: Date;
  action?: ChatAction;
  options?: ChatOption[];
}

export interface ChatMessageProps {
  /** The message data to display */
  message: ChatMessageData;
  /** Callback when an action option is clicked */
  onAction?: (type: ChatAction['type'], payload?: string) => void;
}

export const ChatMessage = forwardRef<HTMLDivElement, ChatMessageProps>(
  ({ message, onAction }, ref) => {
    const isUser = message.role === 'user';

    return (
      <div
        ref={ref}
        className={`chat-message ${isUser ? 'chat-message--user' : 'chat-message--assistant'}`}
      >
        <div
          className={`chat-message__bubble ${isUser ? 'chat-message__bubble--user' : 'chat-message__bubble--assistant'}`}
        >
          <MarkdownText content={message.content} className="chat-message__text" />
          {message.options && message.options.length > 0 && (
            <div className="chat-message__options">
              {message.options.map((option, index) => (
                <button
                  key={index}
                  onClick={() => onAction?.(option.action.type, option.action.payload)}
                  className="chat-message__option-btn"
                >
                  {option.label}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    );
  }
);

ChatMessage.displayName = 'ChatMessage';
