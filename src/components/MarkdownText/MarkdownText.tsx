'use client';

import React, { forwardRef } from 'react';
import './MarkdownText.css';

export interface MarkdownTextProps {
  /** The markdown content to render */
  content: string;
  /** Additional CSS class name */
  className?: string;
}

/**
 * Simple markdown renderer for chat messages.
 * Supports: **bold**, [links](url)
 */
export const MarkdownText = forwardRef<HTMLDivElement, MarkdownTextProps>(
  ({ content, className = '' }, ref) => {
    const parseMarkdown = (text: string): React.ReactNode[] => {
      const elements: React.ReactNode[] = [];
      const regex = /(\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\))/g;
      let lastIndex = 0;
      let match;
      let key = 0;

      while ((match = regex.exec(text)) !== null) {
        if (match.index > lastIndex) {
          elements.push(text.slice(lastIndex, match.index));
        }

        const segment = match[0];

        if (segment.startsWith('**') && segment.endsWith('**')) {
          elements.push(
            <strong key={key++} className="markdown-text__bold">
              {segment.slice(2, -2)}
            </strong>
          );
        } else if (segment.startsWith('[')) {
          const linkMatch = segment.match(/\[([^\]]+)\]\(([^)]+)\)/);
          if (linkMatch) {
            elements.push(
              <a
                key={key++}
                href={linkMatch[2]}
                target="_blank"
                rel="noopener noreferrer"
                className="markdown-text__link"
              >
                {linkMatch[1]}
              </a>
            );
          }
        }

        lastIndex = match.index + segment.length;
      }

      if (lastIndex < text.length) {
        elements.push(text.slice(lastIndex));
      }

      return elements;
    };

    const lines = content.split('\n');

    return (
      <div ref={ref} className={`markdown-text ${className}`}>
        {lines.map((line, index) => (
          <React.Fragment key={index}>
            {parseMarkdown(line)}
            {index < lines.length - 1 && <br />}
          </React.Fragment>
        ))}
      </div>
    );
  }
);

MarkdownText.displayName = 'MarkdownText';
