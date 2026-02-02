'use client';

import React from 'react';

interface MarkdownTextProps {
  content: string;
  className?: string;
}

/**
 * Simple markdown renderer for chat messages
 * Supports: **bold**, [links](url)
 */
export function MarkdownText({ content, className = '' }: MarkdownTextProps) {
  const parseMarkdown = (text: string): React.ReactNode[] => {
    const elements: React.ReactNode[] = [];
    // Match **bold** and [text](url) patterns
    const regex = /(\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\))/g;
    let lastIndex = 0;
    let match;
    let key = 0;

    while ((match = regex.exec(text)) !== null) {
      // Add text before the match
      if (match.index > lastIndex) {
        elements.push(text.slice(lastIndex, match.index));
      }

      const segment = match[0];

      if (segment.startsWith('**') && segment.endsWith('**')) {
        // Bold text
        elements.push(
          <strong key={key++} className="font-semibold">
            {segment.slice(2, -2)}
          </strong>
        );
      } else if (segment.startsWith('[')) {
        // Link: [text](url)
        const linkMatch = segment.match(/\[([^\]]+)\]\(([^)]+)\)/);
        if (linkMatch) {
          elements.push(
            <a
              key={key++}
              href={linkMatch[2]}
              target="_blank"
              rel="noopener noreferrer"
              className="text-moha-gold hover:underline"
            >
              {linkMatch[1]}
            </a>
          );
        }
      }

      lastIndex = match.index + segment.length;
    }

    // Add remaining text
    if (lastIndex < text.length) {
      elements.push(text.slice(lastIndex));
    }

    return elements;
  };

  // Split by newlines and process each line
  const lines = content.split('\n');

  return (
    <div className={className}>
      {lines.map((line, index) => (
        <React.Fragment key={index}>
          {parseMarkdown(line)}
          {index < lines.length - 1 && <br />}
        </React.Fragment>
      ))}
    </div>
  );
}
