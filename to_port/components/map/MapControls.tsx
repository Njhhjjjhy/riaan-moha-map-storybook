'use client';

import { useMapStore } from '@/store/useMapStore';
import { MIN_ZOOM, MAX_ZOOM } from '@/lib/constants';
import { clamp } from '@/lib/utils';

export function MapControls() {
  const zoom = useMapStore((state) => state.zoom);
  const setZoom = useMapStore((state) => state.setZoom);
  const reset = useMapStore((state) => state.reset);

  const handleZoomIn = () => {
    setZoom(clamp(zoom + 1, MIN_ZOOM, MAX_ZOOM));
  };

  const handleZoomOut = () => {
    setZoom(clamp(zoom - 1, MIN_ZOOM, MAX_ZOOM));
  };

  return (
    <div className="absolute bottom-6 right-6 flex flex-col gap-2">
      <button
        onClick={handleZoomIn}
        disabled={zoom >= MAX_ZOOM}
        className="w-10 h-10 bg-bg-secondary border border-border-primary rounded-lg flex items-center justify-center text-text-primary hover:bg-border-primary transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        aria-label="Zoom in"
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <line x1="12" y1="5" x2="12" y2="19" />
          <line x1="5" y1="12" x2="19" y2="12" />
        </svg>
      </button>

      <button
        onClick={handleZoomOut}
        disabled={zoom <= MIN_ZOOM}
        className="w-10 h-10 bg-bg-secondary border border-border-primary rounded-lg flex items-center justify-center text-text-primary hover:bg-border-primary transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        aria-label="Zoom out"
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <line x1="5" y1="12" x2="19" y2="12" />
        </svg>
      </button>

      <button
        onClick={reset}
        className="w-10 h-10 bg-bg-secondary border border-border-primary rounded-lg flex items-center justify-center text-text-primary hover:bg-border-primary transition-colors"
        aria-label="Reset view"
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
          <path d="M3 3v5h5" />
        </svg>
      </button>
    </div>
  );
}
