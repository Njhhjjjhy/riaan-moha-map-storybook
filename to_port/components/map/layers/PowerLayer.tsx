'use client';

import { useEffect, useRef, useState } from 'react';
import { PowerZone, Region, RegionId } from '@/lib/types';
import { MapTooltip } from '../MapTooltip';

interface PowerLayerProps {
  zones: PowerZone[];
  regions: Record<RegionId, Region>;
  map: google.maps.Map;
}

interface TooltipData {
  position: google.maps.LatLngLiteral;
  regionName: string;
  kwh: number;
  industrialPct: number;
  residentialPct: number;
}

// Heat map color gradient from low (blue) to high (red/orange)
function getConsumptionColor(intensity: number): string {
  // intensity 0-1: blue -> cyan -> yellow -> orange -> red
  if (intensity < 0.25) {
    return '#00D4FF'; // Cyan for low consumption
  } else if (intensity < 0.5) {
    return '#FFD700'; // Gold/Yellow for medium
  } else if (intensity < 0.75) {
    return '#FF8C00'; // Orange for high
  } else {
    return '#FF4500'; // Red-Orange for very high (TSMC territory)
  }
}

function formatKwh(kwh: number): string {
  if (kwh >= 1000000) {
    return `${(kwh / 1000000).toFixed(1)}M kWh/day`;
  }
  return `${(kwh / 1000).toFixed(0)}K kWh/day`;
}

export function PowerLayer({ zones, regions, map }: PowerLayerProps) {
  const polygonsRef = useRef<google.maps.Polygon[]>([]);
  const [tooltip, setTooltip] = useState<TooltipData | null>(null);

  useEffect(() => {
    // Create polygons for each zone
    zones.forEach((zone) => {
      const region = regions[zone.regionId];
      if (!region) return;

      const color = getConsumptionColor(zone.intensity);
      const opacity = 0.25 + zone.intensity * 0.35; // Higher consumption = more opaque

      const polygon = new google.maps.Polygon({
        paths: region.boundary.coordinates,
        fillColor: color,
        fillOpacity: opacity,
        strokeColor: color,
        strokeOpacity: 0.9,
        strokeWeight: 2,
        zIndex: 50 + Math.round(zone.intensity * 10),
        map,
      });

      // Add hover tooltip
      polygon.addListener('mouseover', (e: google.maps.MapMouseEvent) => {
        if (e.latLng) {
          const stats = region.stats.power;
          setTooltip({
            position: { lat: e.latLng.lat(), lng: e.latLng.lng() },
            regionName: region.name,
            kwh: zone.kwh,
            industrialPct: stats.industrialPct,
            residentialPct: stats.residentialPct,
          });
        }
      });

      polygon.addListener('mousemove', (e: google.maps.MapMouseEvent) => {
        if (e.latLng) {
          setTooltip((prev) =>
            prev
              ? { ...prev, position: { lat: e.latLng!.lat(), lng: e.latLng!.lng() } }
              : null
          );
        }
      });

      polygon.addListener('mouseout', () => {
        setTooltip(null);
      });

      polygonsRef.current.push(polygon);
    });

    // Cleanup on unmount
    return () => {
      polygonsRef.current.forEach((polygon) => {
        google.maps.event.clearInstanceListeners(polygon);
        polygon.setMap(null);
      });
      polygonsRef.current = [];
    };
  }, [map, zones, regions]);

  return tooltip ? (
    <MapTooltip position={tooltip.position}>
      <div className="font-semibold text-gray-900 mb-1">{tooltip.regionName}</div>
      <div className="text-sm text-gray-600 mb-1">
        <strong>{formatKwh(tooltip.kwh)}</strong>
      </div>
      <div className="text-xs text-gray-500">
        Industrial: {tooltip.industrialPct}% | Residential: {tooltip.residentialPct}%
      </div>
    </MapTooltip>
  ) : null;
}
