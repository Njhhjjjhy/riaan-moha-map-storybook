'use client';

import { ChatMessage as ChatMessageType } from '@/lib/types';
import { useSendMessage } from '@/hooks/useSendMessage';
import { MarkdownText } from './MarkdownText';

interface ChatMessageProps {
  message: ChatMessageType;
}

export function ChatMessage({ message }: ChatMessageProps) {
  const isUser = message.role === 'user';
  const { handleAction } = useSendMessage();

  return (
    <div
      className={`flex ${isUser ? 'justify-end' : 'justify-start'} animate-fade-in`}
    >
      <div
        className={`max-w-[85%] p-3 rounded-lg ${
          isUser
            ? 'bg-moha-gold text-bg-primary'
            : 'bg-bg-tertiary text-text-primary border border-border-primary'
        }`}
      >
        <MarkdownText content={message.content} className="text-sm" />
        {message.options && message.options.length > 0 && (
          <div className="flex flex-wrap gap-2 mt-3">
            {message.options.map((option, index) => (
              <button
                key={index}
                onClick={() => handleAction(option.action.type, option.action.payload)}
                className="px-3 py-1.5 text-xs font-medium bg-bg-secondary border border-moha-gold/50 text-moha-gold rounded-full hover:bg-moha-gold/10 hover:border-moha-gold transition-colors"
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
