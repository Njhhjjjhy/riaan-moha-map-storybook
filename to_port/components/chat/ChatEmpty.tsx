'use client';

import { useLayerStore } from '@/store/useLayerStore';
import { useUIStore } from '@/store/useUIStore';
import { useChatStore } from '@/store/useChatStore';
import { useMapStore } from '@/store/useMapStore';
import { defaultQuestions, DefaultQuestion } from '@/data/defaultQuestions';
import { regions } from '@/data';
import { RegionId } from '@/lib/types';

export function ChatEmpty() {
  const setLayer = useLayerStore((state) => state.setLayer);
  const setInfraTimeView = useLayerStore((state) => state.setInfraTimeView);
  const setRightPanelMode = useUIStore((state) => state.setRightPanelMode);
  const addMessage = useChatStore((state) => state.addMessage);
  const selectRegion = useMapStore((state) => state.selectRegion);
  const panTo = useMapStore((state) => state.panTo);

  const handleDefaultQuestion = (dq: DefaultQuestion) => {
    // Add the question and answer directly
    addMessage('user', dq.question);
    addMessage('assistant', dq.answer);

    // Apply map actions if defined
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

  return (
    <div className="flex flex-col items-center justify-center h-full text-center p-4">
      <h3 className="text-sm font-medium text-text-primary mb-2">
        Ask me anything about Kumamoto
      </h3>
      <p className="text-xs text-text-muted leading-relaxed">
        Try asking about land prices, traffic patterns, TSMC impact, or your property.
      </p>
      <div className="mt-4 flex flex-wrap justify-center gap-2">
        {defaultQuestions.map((dq) => (
          <button
            key={dq.id}
            onClick={() => handleDefaultQuestion(dq)}
            className="text-xs text-moha-gold bg-moha-gold/10 px-3 py-1.5 rounded-full hover:bg-moha-gold/20 transition-colors cursor-pointer"
          >
            {dq.question}
          </button>
        ))}
      </div>
    </div>
  );
}
