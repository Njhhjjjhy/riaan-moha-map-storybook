'use client';

import { useRef, useEffect, useMemo } from 'react';
import { useChatStore } from '@/store/useChatStore';
import { useLayerStore } from '@/store/useLayerStore';
import { useUIStore } from '@/store/useUIStore';
import { useMapStore } from '@/store/useMapStore';
import { ChatMessage } from './ChatMessage';
import { ChatInput } from './ChatInput';
import { ChatEmpty } from './ChatEmpty';
import { defaultQuestions, DefaultQuestion } from '@/data/defaultQuestions';
import { regions } from '@/data';
import { RegionId } from '@/lib/types';

export function ChatContainer() {
  const messages = useChatStore((state) => state.messages);
  const addMessage = useChatStore((state) => state.addMessage);
  const isLoading = useChatStore((state) => state.isLoading);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const setLayer = useLayerStore((state) => state.setLayer);
  const setInfraTimeView = useLayerStore((state) => state.setInfraTimeView);
  const setRightPanelMode = useUIStore((state) => state.setRightPanelMode);
  const selectRegion = useMapStore((state) => state.selectRegion);
  const panTo = useMapStore((state) => state.panTo);

  // Find which default questions haven't been asked yet
  const remainingQuestions = useMemo(() => {
    const askedQuestions = new Set(
      messages
        .filter((m) => m.role === 'user')
        .map((m) => m.content.toLowerCase())
    );
    return defaultQuestions.filter(
      (dq) => !askedQuestions.has(dq.question.toLowerCase())
    );
  }, [messages]);

  const handleDefaultQuestion = (dq: DefaultQuestion) => {
    addMessage('user', dq.question);
    addMessage('assistant', dq.answer);

    if (dq.mapAction) {
      if (dq.mapAction.layer) {
        setLayer(dq.mapAction.layer);
      }
      if (dq.mapAction.infraTimeView) {
        setInfraTimeView(dq.mapAction.infraTimeView);
      }
      if (dq.mapAction.focusRegion && dq.mapAction.focusRegion in regions) {
        const region = regions[dq.mapAction.focusRegion as RegionId];
        selectRegion(dq.mapAction.focusRegion as RegionId);
        panTo(region.position, 13);
      }
      if (dq.mapAction.panTo) {
        panTo(
          { lat: dq.mapAction.panTo.lat, lng: dq.mapAction.panTo.lng },
          dq.mapAction.panTo.zoom
        );
      }
    }
    setRightPanelMode('normal');
  };

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  return (
    <div className="flex flex-col h-full">
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.length === 0 ? (
          <ChatEmpty />
        ) : (
          <>
            {messages.map((message) => (
              <ChatMessage key={message.id} message={message} />
            ))}
            {isLoading && (
              <div className="flex items-center gap-1 p-3 bg-bg-tertiary rounded-lg max-w-[85%]">
                <span className="loading-dot w-2 h-2 bg-moha-gold rounded-full" />
                <span className="loading-dot w-2 h-2 bg-moha-gold rounded-full" />
                <span className="loading-dot w-2 h-2 bg-moha-gold rounded-full" />
              </div>
            )}
            {/* Show remaining default questions */}
            {remainingQuestions.length > 0 && !isLoading && (
              <div className="flex flex-wrap gap-2 pt-2">
                {remainingQuestions.map((dq) => (
                  <button
                    key={dq.id}
                    onClick={() => handleDefaultQuestion(dq)}
                    className="text-xs text-moha-gold bg-moha-gold/10 px-3 py-1.5 rounded-full hover:bg-moha-gold/20 transition-colors cursor-pointer"
                  >
                    {dq.question}
                  </button>
                ))}
              </div>
            )}
          </>
        )}
        <div ref={messagesEndRef} />
      </div>

      <div className="p-4 border-t border-border-primary">
        <ChatInput />
      </div>
    </div>
  );
}
