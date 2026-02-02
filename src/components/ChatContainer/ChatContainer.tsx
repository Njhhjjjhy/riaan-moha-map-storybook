'use client';

import React, { forwardRef, useRef, useEffect } from 'react';
import { ChatMessage, type ChatMessageData, type ChatAction } from '../ChatMessage';
import { ChatInput } from '../ChatInput';
import { ChatEmpty, type DefaultQuestion } from '../ChatEmpty';
import './ChatContainer.css';

export interface ChatContainerProps {
  /** Array of chat messages to display */
  messages: ChatMessageData[];
  /** Whether a message is currently being sent/loading */
  isLoading?: boolean;
  /** Default questions to display as chips (shown in empty state and as remaining questions) */
  defaultQuestions?: DefaultQuestion[];
  /** Callback when a message is sent via the input */
  onSendMessage?: (message: string) => void;
  /** Callback when a default question chip is clicked */
  onDefaultQuestionClick?: (question: DefaultQuestion) => void;
  /** Callback when an action option in a message is clicked */
  onMessageAction?: (type: ChatAction['type'], payload?: string) => void;
  /** Placeholder text for the chat input */
  inputPlaceholder?: string;
}

export const ChatContainer = forwardRef<HTMLDivElement, ChatContainerProps>(
  (
    {
      messages,
      isLoading = false,
      defaultQuestions = [],
      onSendMessage,
      onDefaultQuestionClick,
      onMessageAction,
      inputPlaceholder,
    },
    ref
  ) => {
    const messagesEndRef = useRef<HTMLDivElement>(null);

    // Compute remaining questions that haven't been asked yet
    const remainingQuestions = React.useMemo(() => {
      const askedQuestions = new Set(
        messages
          .filter((m) => m.role === 'user')
          .map((m) => m.content.toLowerCase())
      );
      return defaultQuestions.filter(
        (dq) => !askedQuestions.has(dq.question.toLowerCase())
      );
    }, [messages, defaultQuestions]);

    useEffect(() => {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages]);

    return (
      <section ref={ref} aria-label="Chat" className="chat-container">
        <div
          role="log"
          aria-live="polite"
          aria-label="Chat messages"
          className="chat-container__messages"
        >
          {messages.length === 0 ? (
            <ChatEmpty
              questions={defaultQuestions}
              onQuestionClick={onDefaultQuestionClick}
            />
          ) : (
            <>
              <div className="chat-container__message-list">
                {messages.map((message) => (
                  <ChatMessage
                    key={message.id}
                    message={message}
                    onAction={onMessageAction}
                  />
                ))}
              </div>
              {isLoading && (
                <div
                  role="status"
                  aria-live="polite"
                  className="chat-container__loading"
                >
                  <span className="chat-container__loading-dot" aria-hidden="true" />
                  <span className="chat-container__loading-dot" aria-hidden="true" />
                  <span className="chat-container__loading-dot" aria-hidden="true" />
                  <span className="chat-container__sr-only">Loading response</span>
                </div>
              )}
              {remainingQuestions.length > 0 && !isLoading && (
                <nav
                  aria-label="Suggested questions"
                  className="chat-container__suggestions"
                >
                  {remainingQuestions.map((dq) => (
                    <button
                      type="button"
                      key={dq.id}
                      onClick={() => onDefaultQuestionClick?.(dq)}
                      className="chat-container__suggestion-btn"
                    >
                      {dq.question}
                    </button>
                  ))}
                </nav>
              )}
            </>
          )}
          <div ref={messagesEndRef} />
        </div>

        <div className="chat-container__input-area">
          <ChatInput
            isLoading={isLoading}
            placeholder={inputPlaceholder}
            onSend={onSendMessage}
          />
        </div>
      </section>
    );
  }
);

ChatContainer.displayName = 'ChatContainer';
