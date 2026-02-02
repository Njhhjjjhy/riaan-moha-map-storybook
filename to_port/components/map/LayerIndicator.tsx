'use client';

import { useLayerStore } from '@/store/useLayerStore';
import { LAYER_NAMES } from '@/lib/constants';

export function LayerIndicator() {
  const activeLayer = useLayerStore((state) => state.activeLayer);
  const setLayer = useLayerStore((state) => state.setLayer);

  if (activeLayer === 'none') return null;

  return (
    <div className="absolute top-4 left-1/2 -translate-x-1/2 flex items-center gap-2 bg-bg-secondary/90 backdrop-blur-sm border border-border-primary rounded-full px-4 py-2">
      <span className="w-2 h-2 rounded-full bg-moha-gold animate-pulse" />
      <span className="text-sm text-text-primary font-medium">
        {LAYER_NAMES[activeLayer]}
      </span>
      <button
        onClick={() => setLayer('none')}
        className="ml-2 text-text-muted hover:text-text-primary transition-colors"
        aria-label="Close layer"
      >
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <line x1="18" y1="6" x2="6" y2="18" />
          <line x1="6" y1="6" x2="18" y2="18" />
        </svg>
      </button>
    </div>
  );
}
