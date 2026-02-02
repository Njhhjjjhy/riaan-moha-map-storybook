'use client';

import { useCallback } from 'react';
import { Polygon } from '@react-google-maps/api';
import { Region } from '@/lib/types';
import { useMapStore } from '@/store/useMapStore';

interface TownRegionProps {
  region: Region;
  isSelected: boolean;
  isHovered: boolean;
}

export function TownRegion({ region, isSelected, isHovered }: TownRegionProps) {
  const selectRegion = useMapStore((state) => state.selectRegion);
  const setHoveredRegion = useMapStore((state) => state.setHoveredRegion);
  const panTo = useMapStore((state) => state.panTo);

  const handleClick = useCallback(() => {
    selectRegion(region.id);
    panTo(region.position, 13);
  }, [selectRegion, panTo, region.id, region.position]);

  const handleMouseOver = useCallback(() => {
    setHoveredRegion(region.id);
  }, [setHoveredRegion, region.id]);

  const handleMouseOut = useCallback(() => {
    setHoveredRegion(null);
  }, [setHoveredRegion]);

  const fillOpacity = isSelected ? 0.35 : isHovered ? 0.4 : 0.2;
  const strokeWeight = isSelected ? 3 : isHovered ? 4 : 2;

  return (
    <Polygon
      paths={region.boundary.coordinates}
      options={{
        fillColor: region.color,
        fillOpacity,
        strokeColor: region.color,
        strokeOpacity: 0.8,
        strokeWeight,
        zIndex: isSelected ? 100 : isHovered ? 90 : 10,
        clickable: true,
      }}
      onClick={handleClick}
      onMouseOver={handleMouseOver}
      onMouseOut={handleMouseOut}
    />
  );
}
