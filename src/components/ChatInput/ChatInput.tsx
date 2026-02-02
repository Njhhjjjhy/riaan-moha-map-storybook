'use client';

import React, { forwardRef, useState } from 'react';
import './ChatInput.css';

export interface ChatInputProps {
  /** Whether the input is in a loading/sending state */
  isLoading?: boolean;
  /** Placeholder text for the input */
  placeholder?: string;
  /** Callback when a message is sent */
  onSend?: (message: string) => void;
}

export const ChatInput = forwardRef<HTMLDivElement, ChatInputProps>(
  ({ isLoading = false, placeholder = 'Ask about Kumamoto...', onSend }, ref) => {
    const [input, setInput] = useState('');

    const handleSend = () => {
      if (!input.trim() || isLoading) return;
      const message = input.trim();
      setInput('');
      onSend?.(message);
    };

    const handleKeyDown = (e: React.KeyboardEvent) => {
      if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        handleSend();
      }
    };

    return (
      <div ref={ref} className="chat-input">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder={placeholder}
          disabled={isLoading}
          className="chat-input__field"
        />
        <button
          onClick={handleSend}
          disabled={isLoading || !input.trim()}
          aria-label="Send message"
          className="chat-input__send-btn"
        >
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <line x1="22" y1="2" x2="11" y2="13" />
            <polygon points="22 2 15 22 11 13 2 9 22 2" />
          </svg>
        </button>
      </div>
    );
  }
);

ChatInput.displayName = 'ChatInput';
