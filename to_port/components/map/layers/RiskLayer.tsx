'use client';

import { useEffect, useRef, useState } from 'react';
import { MapTooltip } from '../MapTooltip';
import { RiskZone } from '@/lib/types';
import { useMapStore } from '@/store/useMapStore';

interface RiskLayerProps {
  zones: RiskZone[];
  map: google.maps.Map;
}

interface TooltipData {
  position: google.maps.LatLngLiteral;
  zone: RiskZone;
}

function getRiskColor(riskLevel: string, riskType?: string): { fill: string; stroke: string } {
  // Different colors based on risk type
  if (riskType === 'narrow-road') {
    switch (riskLevel.toLowerCase()) {
      case 'high':
        return { fill: '#DC2626', stroke: '#991B1B' }; // Red for narrow roads
      case 'medium':
        return { fill: '#F59E0B', stroke: '#D97706' }; // Orange
      case 'low':
        return { fill: '#FBBF24', stroke: '#F59E0B' }; // Yellow
      default:
        return { fill: '#F59E0B', stroke: '#D97706' };
    }
  }

  // Default flood risk colors (blue)
  switch (riskLevel.toLowerCase()) {
    case 'high':
      return { fill: '#1D4ED8', stroke: '#1E3A8A' };
    case 'medium':
      return { fill: '#3B82F6', stroke: '#1D4ED8' };
    case 'low':
      return { fill: '#60A5FA', stroke: '#3B82F6' };
    default:
      return { fill: '#3B82F6', stroke: '#1D4ED8' };
  }
}

export function RiskLayer({ zones, map }: RiskLayerProps) {
  const circlesRef = useRef<google.maps.Circle[]>([]);
  const [tooltip, setTooltip] = useState<TooltipData | null>(null);
  const selectRiskZone = useMapStore((state) => state.selectRiskZone);

  useEffect(() => {
    // Pan to the first zone's center when layer is activated
    if (zones.length > 0) {
      map.panTo(zones[0].center);
      map.setZoom(14);
    }

    zones.forEach((zone) => {
      const colors = getRiskColor(zone.riskLevel, zone.riskType);

      const circle = new google.maps.Circle({
        center: zone.center,
        radius: zone.radiusM,
        fillColor: colors.fill,
        fillOpacity: 0.3,
        strokeColor: colors.stroke,
        strokeOpacity: 0.8,
        strokeWeight: 2,
        zIndex: 40,
        map,
        clickable: true,
      });

      circle.addListener('click', () => {
        selectRiskZone(zone);
      });

      circle.addListener('mouseover', (e: google.maps.MapMouseEvent) => {
        if (e.latLng) {
          setTooltip({
            position: { lat: e.latLng.lat(), lng: e.latLng.lng() },
            zone,
          });
          circle.setOptions({ fillOpacity: 0.5, strokeWeight: 3 });
        }
      });

      circle.addListener('mousemove', (e: google.maps.MapMouseEvent) => {
        if (e.latLng) {
          setTooltip((prev) =>
            prev
              ? { ...prev, position: { lat: e.latLng!.lat(), lng: e.latLng!.lng() } }
              : null
          );
        }
      });

      circle.addListener('mouseout', () => {
        setTooltip(null);
        circle.setOptions({ fillOpacity: 0.3, strokeWeight: 2 });
      });

      circlesRef.current.push(circle);
    });

    return () => {
      circlesRef.current.forEach((circle) => {
        google.maps.event.clearInstanceListeners(circle);
        circle.setMap(null);
      });
      circlesRef.current = [];
    };
  }, [map, zones, selectRiskZone]);

  const getRiskTypeLabel = (riskType?: string) => {
    switch (riskType) {
      case 'narrow-road':
        return 'Narrow Road';
      case 'flood':
        return 'Flood Risk';
      default:
        return 'Risk Zone';
    }
  };

  return tooltip ? (
    <MapTooltip position={tooltip.position}>
      <div className="font-semibold text-gray-900 mb-1">{tooltip.zone.name}</div>
      <div className="text-sm text-gray-600 mb-1">{tooltip.zone.nameJp}</div>
      <div className="text-sm text-gray-700 mb-1">
        <strong>Type:</strong> {getRiskTypeLabel(tooltip.zone.riskType)}
      </div>
      {tooltip.zone.depth && (
        <div className="text-sm text-gray-700 mb-1">
          <strong>Flood Depth:</strong> {tooltip.zone.depth}
        </div>
      )}
      {tooltip.zone.description && (
        <div className="text-sm text-gray-700 mb-1">
          {tooltip.zone.description}
        </div>
      )}
      <div className="text-sm text-gray-700 mb-1">
        <strong>Risk Level:</strong> {tooltip.zone.riskLevel.charAt(0).toUpperCase() + tooltip.zone.riskLevel.slice(1)}
      </div>
      <div className="text-xs text-gray-500 mt-2">Source: {tooltip.zone.source}</div>
    </MapTooltip>
  ) : null;
}
