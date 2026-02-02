'use client';

import { useEffect, useRef } from 'react';
import { RealEstateZone, Region, RegionId } from '@/lib/types';
import { COLORS } from '@/lib/constants';

interface RealEstateLayerProps {
  zones: RealEstateZone[];
  regions: Record<RegionId, Region>;
  map: google.maps.Map;
}

function getPriceColor(priceLevel: number): string {
  // Interpolate between ozu (green, low) and kikuyo (red, high)
  if (priceLevel < 0.7) {
    return COLORS.regions.ozu;
  } else if (priceLevel < 0.9) {
    return COLORS.brand.gold;
  } else {
    return COLORS.regions.kikuyo;
  }
}

export function RealEstateLayer({ zones, regions, map }: RealEstateLayerProps) {
  const polygonsRef = useRef<google.maps.Polygon[]>([]);

  useEffect(() => {
    // Create polygons for each zone
    zones.forEach((zone) => {
      const region = regions[zone.regionId];
      if (!region) return;

      const color = getPriceColor(zone.priceLevel);

      const polygon = new google.maps.Polygon({
        paths: region.boundary.coordinates,
        fillColor: color,
        fillOpacity: 0.2 + zone.priceLevel * 0.25,
        strokeColor: color,
        strokeOpacity: 0.8,
        strokeWeight: 2,
        zIndex: 50 + Math.round(zone.priceLevel * 10),
        map,
      });
      polygonsRef.current.push(polygon);
    });

    // Cleanup on unmount
    return () => {
      polygonsRef.current.forEach((polygon) => {
        polygon.setMap(null);
      });
      polygonsRef.current = [];
    };
  }, [map, zones, regions]);

  return null;
}
