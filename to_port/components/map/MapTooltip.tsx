'use client';

import { OverlayView } from '@react-google-maps/api';

interface MapTooltipProps {
  position: google.maps.LatLngLiteral;
  children: React.ReactNode;
}

export function MapTooltip({ position, children }: MapTooltipProps) {
  return (
    <OverlayView
      position={position}
      mapPaneName={OverlayView.FLOAT_PANE}
    >
      <div
        className="relative pointer-events-none"
        style={{ transform: 'translate(-50%, calc(-100% - 12px))', zIndex: 9999 }}
      >
        <div className="bg-white/95 backdrop-blur-sm rounded-xl shadow-xl border border-gray-100 px-4 py-2.5 min-w-[140px]">
          {children}
        </div>
      </div>
    </OverlayView>
  );
}
