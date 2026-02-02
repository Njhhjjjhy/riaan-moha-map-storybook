'use client';

import { Circle } from '@react-google-maps/api';
import { InvestmentAreaLandmark, LatLng } from '@/lib/types';

interface InvestmentCircleLayerProps {
  landmark: InvestmentAreaLandmark;
  map: google.maps.Map;
}

export function InvestmentCircleLayer({ landmark, map }: InvestmentCircleLayerProps) {
  const green = '#22C55E';

  return (
    <>
      {/* Main circle - 10 min walk radius */}
      <Circle
        center={landmark.position}
        radius={landmark.radiusM}
        options={{
          fillColor: green,
          fillOpacity: 0.12,
          strokeColor: green,
          strokeOpacity: 0.8,
          strokeWeight: 3,
          clickable: false,
          zIndex: 5,
        }}
      />

      {/* Inner circle for visual effect */}
      <Circle
        center={landmark.position}
        radius={landmark.radiusM * 0.6}
        options={{
          fillColor: 'transparent',
          fillOpacity: 0,
          strokeColor: green,
          strokeOpacity: 0.4,
          strokeWeight: 1.5,
          clickable: false,
          zIndex: 4,
        }}
      />

      {/* Innermost circle */}
      <Circle
        center={landmark.position}
        radius={landmark.radiusM * 0.3}
        options={{
          fillColor: 'transparent',
          fillOpacity: 0,
          strokeColor: green,
          strokeOpacity: 0.3,
          strokeWeight: 1,
          clickable: false,
          zIndex: 4,
        }}
      />
    </>
  );
}
