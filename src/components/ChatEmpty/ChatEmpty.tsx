'use client';

import React, { forwardRef } from 'react';
import './ChatEmpty.css';

export interface DefaultQuestion {
  id: string;
  question: string;
}

export interface ChatEmptyProps {
  /** Title text displayed at the top */
  title?: string;
  /** Subtitle/description text */
  subtitle?: string;
  /** Default question chips to display */
  questions?: DefaultQuestion[];
  /** Callback when a default question chip is clicked */
  onQuestionClick?: (question: DefaultQuestion) => void;
}

export const ChatEmpty = forwardRef<HTMLDivElement, ChatEmptyProps>(
  (
    {
      title = 'Ask me anything about Kumamoto',
      subtitle = 'Try asking about land prices, traffic patterns, TSMC impact, or your property.',
      questions = [],
      onQuestionClick,
    },
    ref
  ) => {
    return (
      <div ref={ref} className="chat-empty">
        <h3 className="chat-empty__title">{title}</h3>
        <p className="chat-empty__subtitle">{subtitle}</p>
        {questions.length > 0 && (
          <div className="chat-empty__questions">
            {questions.map((dq) => (
              <button
                key={dq.id}
                onClick={() => onQuestionClick?.(dq)}
                className="chat-empty__question-btn"
              >
                {dq.question}
              </button>
            ))}
          </div>
        )}
      </div>
    );
  }
);

ChatEmpty.displayName = 'ChatEmpty';
