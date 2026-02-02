'use client';

import { useCallback, useState } from 'react';
import { Marker, OverlayView } from '@react-google-maps/api';
import { Landmark } from '@/lib/types';
import { useMapStore } from '@/store/useMapStore';
import { useLayerStore } from '@/store/useLayerStore';
import { MARKER_CONFIG, COLORS } from '@/lib/constants';
import { MapTooltip } from './MapTooltip';

// Route colors for Rail Commute layer destination stations
// IDs must match landmark IDs in landmarks.json
const RAIL_COMMUTE_STATION_COLORS: Record<string, string> = {
  'hikarinomori': '#4A90D9', // blue
  'haramizu': '#5DBB63',     // green
  'higo-ozu': '#E85D4C',     // red
};

interface LandmarkMarkerProps {
  landmark: Landmark;
  isSelected: boolean;
}

// Construction marker - house with crane/scaffolding
function ConstructionMarker({ onClick, isHovered }: { onClick: () => void; isHovered: boolean }) {
  return (
    <div
      onClick={onClick}
      className="cursor-pointer transition-transform duration-200"
      style={{
        transform: `translate(-50%, -100%) ${isHovered ? 'scale(1.2)' : 'scale(1)'}`,
      }}
    >
      <svg
        width="40"
        height="40"
        viewBox="0 0 24 24"
        style={{
          filter: isHovered
            ? `drop-shadow(0 0 8px ${COLORS.brand.orange}) drop-shadow(0 0 16px #FF6B35)`
            : `drop-shadow(0 3px 6px rgba(0,0,0,0.4))`,
          transition: 'filter 0.2s ease',
        }}
      >
        {/* Crane arm */}
        <line x1="18" y1="2" x2="18" y2="14" stroke="#555" strokeWidth="1.5" />
        <line x1="10" y1="2" x2="22" y2="2" stroke="#555" strokeWidth="1.5" />
        <line x1="10" y1="2" x2="10" y2="5" stroke="#555" strokeWidth="1" />
        {/* Crane hook */}
        <line x1="12" y1="2" x2="12" y2="7" stroke="#888" strokeWidth="0.8" strokeDasharray="1,1" />
        <rect x="10" y="7" width="4" height="3" fill={COLORS.brand.orange} stroke="#fff" strokeWidth="0.5" />

        {/* House foundation/frame */}
        <polygon
          points="12,8 20,12 12,12"
          fill={isHovered ? COLORS.brand.orange : '#D4702A'}
          stroke="#fff"
          strokeWidth="0.5"
          style={{ transition: 'fill 0.2s ease' }}
        />
        <polygon
          points="12,8 4,12 12,12"
          fill={COLORS.brand.orange}
          stroke="#fff"
          strokeWidth="0.5"
        />

        {/* Scaffolding frame */}
        <rect x="5" y="12" width="14" height="9" fill="none" stroke="#666" strokeWidth="1" strokeDasharray="2,1" />
        <line x1="5" y1="15" x2="19" y2="15" stroke="#666" strokeWidth="0.8" />
        <line x1="5" y1="18" x2="19" y2="18" stroke="#666" strokeWidth="0.8" />
        <line x1="9" y1="12" x2="9" y2="21" stroke="#666" strokeWidth="0.8" />
        <line x1="15" y1="12" x2="15" y2="21" stroke="#666" strokeWidth="0.8" />

        {/* Partial walls */}
        <rect x="6" y="13" width="3" height="7" fill={isHovered ? '#FFA066' : '#E8956A'} opacity="0.7" />
        <rect x="15" y="13" width="3" height="5" fill={isHovered ? '#FFA066' : '#E8956A'} opacity="0.7" />

        {/* Base */}
        <ellipse cx="12" cy="22" rx="8" ry="1.5" fill="rgba(0,0,0,0.2)" />
      </svg>
    </div>
  );
}

// Planning marker - land plot with blueprint style
function PlanningMarker({ onClick, isHovered }: { onClick: () => void; isHovered: boolean }) {
  const purple = '#9B59B6';
  const purpleLight = '#B07CC6';

  return (
    <div
      onClick={onClick}
      className="cursor-pointer transition-transform duration-200"
      style={{
        transform: `translate(-50%, -100%) ${isHovered ? 'scale(1.2)' : 'scale(1)'}`,
      }}
    >
      <svg
        width="36"
        height="36"
        viewBox="0 0 24 24"
        style={{
          filter: isHovered
            ? `drop-shadow(0 0 8px ${purple}) drop-shadow(0 0 16px ${purpleLight})`
            : `drop-shadow(0 3px 6px rgba(0,0,0,0.4))`,
          transition: 'filter 0.2s ease',
        }}
      >
        {/* Blueprint paper background */}
        <rect x="2" y="3" width="20" height="18" rx="1" fill={isHovered ? purpleLight : purple} opacity="0.9" />
        <rect x="3" y="4" width="18" height="16" rx="0.5" fill="#fff" opacity="0.1" />

        {/* Grid lines (blueprint style) */}
        <line x1="4" y1="7" x2="20" y2="7" stroke="#fff" strokeWidth="0.3" opacity="0.4" />
        <line x1="4" y1="11" x2="20" y2="11" stroke="#fff" strokeWidth="0.3" opacity="0.4" />
        <line x1="4" y1="15" x2="20" y2="15" stroke="#fff" strokeWidth="0.3" opacity="0.4" />
        <line x1="8" y1="4" x2="8" y2="20" stroke="#fff" strokeWidth="0.3" opacity="0.4" />
        <line x1="12" y1="4" x2="12" y2="20" stroke="#fff" strokeWidth="0.3" opacity="0.4" />
        <line x1="16" y1="4" x2="16" y2="20" stroke="#fff" strokeWidth="0.3" opacity="0.4" />

        {/* House outline (dashed - planned) */}
        <polygon
          points="12,6 18,10 18,17 6,17 6,10"
          fill="none"
          stroke="#fff"
          strokeWidth="1"
          strokeDasharray="2,1"
        />
        {/* Roof outline */}
        <polyline
          points="6,10 12,6 18,10"
          fill="none"
          stroke="#fff"
          strokeWidth="1.2"
          strokeDasharray="2,1"
        />

        {/* Question mark or pin indicator */}
        <circle cx="12" cy="12" r="2.5" fill="#fff" opacity="0.9" />
        <text x="12" y="14" textAnchor="middle" fontSize="5" fill={purple} fontWeight="bold">?</text>

        {/* Corner markers */}
        <circle cx="6" cy="10" r="1" fill="#fff" />
        <circle cx="18" cy="10" r="1" fill="#fff" />
        <circle cx="6" cy="17" r="1" fill="#fff" />
        <circle cx="18" cy="17" r="1" fill="#fff" />

        {/* Base shadow */}
        <ellipse cx="12" cy="22" rx="8" ry="1.5" fill="rgba(0,0,0,0.2)" />
      </svg>
    </div>
  );
}

// Investment area marker - target/radar icon
function InvestmentAreaMarker({ onClick, isHovered }: { onClick: () => void; isHovered: boolean }) {
  const green = '#22C55E';
  const greenLight = '#4ADE80';

  return (
    <div
      onClick={onClick}
      className="cursor-pointer transition-transform duration-200"
      style={{
        transform: `translate(-50%, -100%) ${isHovered ? 'scale(1.2)' : 'scale(1)'}`,
      }}
    >
      <svg
        width="40"
        height="40"
        viewBox="0 0 24 24"
        style={{
          filter: isHovered
            ? `drop-shadow(0 0 8px ${green}) drop-shadow(0 0 16px ${greenLight})`
            : `drop-shadow(0 3px 6px rgba(0,0,0,0.4))`,
          transition: 'filter 0.2s ease',
        }}
      >
        {/* Outer circle - radar ring */}
        <circle
          cx="12"
          cy="11"
          r="9"
          fill="none"
          stroke={isHovered ? greenLight : green}
          strokeWidth="1.5"
          strokeDasharray="3,2"
          opacity="0.6"
        />

        {/* Middle circle */}
        <circle
          cx="12"
          cy="11"
          r="6"
          fill={isHovered ? greenLight : green}
          opacity="0.2"
          stroke={green}
          strokeWidth="1.5"
        />

        {/* Inner circle - target center */}
        <circle
          cx="12"
          cy="11"
          r="3"
          fill={isHovered ? greenLight : green}
          stroke="#fff"
          strokeWidth="1"
        />

        {/* Crosshairs */}
        <line x1="12" y1="4" x2="12" y2="8" stroke={green} strokeWidth="1.5" />
        <line x1="12" y1="14" x2="12" y2="18" stroke={green} strokeWidth="1.5" />
        <line x1="5" y1="11" x2="9" y2="11" stroke={green} strokeWidth="1.5" />
        <line x1="15" y1="11" x2="19" y2="11" stroke={green} strokeWidth="1.5" />

        {/* Pin point at bottom */}
        <polygon
          points="12,18 9,22 15,22"
          fill={isHovered ? greenLight : green}
          stroke="#fff"
          strokeWidth="0.5"
        />

        {/* Base shadow */}
        <ellipse cx="12" cy="23" rx="6" ry="1" fill="rgba(0,0,0,0.2)" />
      </svg>
    </div>
  );
}

// Owned property marker - house icon
function HouseMarker({ onClick, isHovered }: { onClick: () => void; isHovered: boolean }) {
  return (
    <div
      onClick={onClick}
      className="cursor-pointer transition-transform duration-200"
      style={{
        transform: `translate(-50%, -100%) ${isHovered ? 'scale(1.2)' : 'scale(1)'}`,
      }}
    >
      <svg
        width="36"
        height="36"
        viewBox="0 0 24 24"
        style={{
          filter: isHovered
            ? `drop-shadow(0 0 8px ${COLORS.brand.gold}) drop-shadow(0 0 16px ${COLORS.brand.orange})`
            : `drop-shadow(0 3px 6px rgba(0,0,0,0.4))`,
          transition: 'filter 0.2s ease',
        }}
      >
        {/* Roof - front face */}
        <polygon
          points="12,1 22,8 12,8"
          fill={isHovered ? COLORS.brand.orange : '#D4A028'}
          style={{ transition: 'fill 0.2s ease' }}
        />
        {/* Roof - side face */}
        <polygon
          points="12,1 2,8 12,8"
          fill={COLORS.brand.gold}
          style={{ transition: 'fill 0.2s ease' }}
        />
        {/* Roof peak shadow */}
        <line
          x1="12"
          y1="1"
          x2="12"
          y2="8"
          stroke={isHovered ? COLORS.brand.orange : '#C49520'}
          strokeWidth="0.5"
        />

        {/* House body - front face (brighter) */}
        <polygon
          points="4,8 12,8 12,20 4,20"
          fill={COLORS.brand.gold}
          style={{ transition: 'fill 0.2s ease' }}
        />
        {/* House body - side face (darker for 3D effect) */}
        <polygon
          points="12,8 20,8 20,20 12,20"
          fill={isHovered ? '#E8A52B' : '#D4A028'}
          style={{ transition: 'fill 0.2s ease' }}
        />

        {/* Door */}
        <rect
          x="6"
          y="13"
          width="4"
          height="7"
          fill={isHovered ? '#2A1A00' : '#1A1A2E'}
          rx="0.5"
          style={{ transition: 'fill 0.2s ease' }}
        />

        {/* Window on side */}
        <rect
          x="14"
          y="11"
          width="3"
          height="3"
          fill={isHovered ? '#FFE4A0' : '#87CEEB'}
          stroke={isHovered ? COLORS.brand.orange : '#B8860B'}
          strokeWidth="0.5"
          style={{ transition: 'all 0.2s ease' }}
        />

        {/* Chimney */}
        <rect
          x="16"
          y="3"
          width="2.5"
          height="5"
          fill={isHovered ? COLORS.brand.orange : '#8B4513'}
          style={{ transition: 'fill 0.2s ease' }}
        />

        {/* Base shadow for grounding */}
        <ellipse
          cx="12"
          cy="21"
          rx="8"
          ry="1.5"
          fill="rgba(0,0,0,0.2)"
          style={{
            opacity: isHovered ? 0.4 : 0.2,
            transition: 'opacity 0.2s ease',
          }}
        />
      </svg>
    </div>
  );
}

export function LandmarkMarker({ landmark, isSelected }: LandmarkMarkerProps) {
  const selectLandmark = useMapStore((state) => state.selectLandmark);
  const panTo = useMapStore((state) => state.panTo);
  const activeLayer = useLayerStore((state) => state.activeLayer);
  const [isHovered, setIsHovered] = useState(false);

  const config = MARKER_CONFIG[landmark.type];

  // Check if this station should be colored for rail commute layer
  const railCommuteColor = activeLayer === 'railcommute' ? RAIL_COMMUTE_STATION_COLORS[landmark.id] : null;

  const handleClick = useCallback(() => {
    selectLandmark(landmark.id);
    panTo(landmark.position, 14);
  }, [landmark, selectLandmark, panTo]);

  // Helper to get tooltip label
  const getTypeLabel = (type: string) => {
    switch (type) {
      case 'construction': return 'Under Construction';
      case 'planning': return 'Land Acquisition';
      case 'owned': return 'Owned Property';
      case 'investment-area': return 'Potential Investment Area';
      default: return type;
    }
  };

  // Use custom construction marker
  if (landmark.type === 'construction') {
    return (
      <>
        <OverlayView
          position={landmark.position}
          mapPaneName={OverlayView.FLOAT_PANE}
        >
          <div
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            onClick={(e) => {
              e.stopPropagation();
              handleClick();
            }}
          >
            <ConstructionMarker onClick={() => {}} isHovered={isHovered || isSelected} />
          </div>
        </OverlayView>
        {isHovered && (
          <MapTooltip position={landmark.position}>
            <div className="text-center">
              <div className="font-semibold text-gray-800 text-sm">{landmark.name}</div>
              <div className="text-xs text-orange-500 font-medium mt-0.5">{getTypeLabel(landmark.type)}</div>
            </div>
          </MapTooltip>
        )}
      </>
    );
  }

  // Use custom planning marker
  if (landmark.type === 'planning') {
    return (
      <>
        <OverlayView
          position={landmark.position}
          mapPaneName={OverlayView.FLOAT_PANE}
        >
          <div
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            onClick={(e) => {
              e.stopPropagation();
              handleClick();
            }}
          >
            <PlanningMarker onClick={() => {}} isHovered={isHovered || isSelected} />
          </div>
        </OverlayView>
        {isHovered && (
          <MapTooltip position={landmark.position}>
            <div className="text-center">
              <div className="font-semibold text-gray-800 text-sm">{landmark.name}</div>
              <div className="text-xs text-purple-500 font-medium mt-0.5">{getTypeLabel(landmark.type)}</div>
            </div>
          </MapTooltip>
        )}
      </>
    );
  }

  // Use custom house marker for owned property
  if (landmark.type === 'owned') {
    return (
      <>
        <OverlayView
          position={landmark.position}
          mapPaneName={OverlayView.FLOAT_PANE}
        >
          <div
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            onClick={(e) => {
              e.stopPropagation();
              handleClick();
            }}
          >
            <HouseMarker onClick={() => {}} isHovered={isHovered || isSelected} />
          </div>
        </OverlayView>
        {isHovered && (
          <MapTooltip position={landmark.position}>
            <div className="text-center">
              <div className="font-semibold text-gray-800 text-sm">{landmark.name}</div>
              <div className="text-xs text-gray-500 capitalize mt-0.5">{landmark.type}</div>
            </div>
          </MapTooltip>
        )}
      </>
    );
  }

  // Use custom investment area marker
  if (landmark.type === 'investment-area') {
    return (
      <>
        <OverlayView
          position={landmark.position}
          mapPaneName={OverlayView.FLOAT_PANE}
        >
          <div
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            onClick={(e) => {
              e.stopPropagation();
              handleClick();
            }}
          >
            <InvestmentAreaMarker onClick={() => {}} isHovered={isHovered || isSelected} />
          </div>
        </OverlayView>
        {isHovered && (
          <MapTooltip position={landmark.position}>
            <div className="text-center">
              <div className="font-semibold text-gray-800 text-sm">{landmark.name}</div>
              <div className="text-xs text-emerald-500 font-medium mt-0.5">{getTypeLabel(landmark.type)}</div>
            </div>
          </MapTooltip>
        )}
      </>
    );
  }

  const icon: google.maps.Symbol = {
    path: google.maps.SymbolPath.CIRCLE,
    fillColor: railCommuteColor || config.fillColor,
    fillOpacity: 'fillOpacity' in config ? config.fillOpacity : 1,
    strokeColor: railCommuteColor ? '#ffffff' : config.strokeColor,
    strokeWeight: railCommuteColor ? 3 : ('strokeWeight' in config ? config.strokeWeight : 2),
    scale: railCommuteColor ? config.scale * 1.3 : config.scale,
  };

  return (
    <>
      <Marker
        position={landmark.position}
        icon={icon}
        zIndex={config.zIndex}
        onClick={handleClick}
        onMouseOver={() => setIsHovered(true)}
        onMouseOut={() => setIsHovered(false)}
      />

      {isHovered && (
        <MapTooltip position={landmark.position}>
          <div className="text-center">
            <div className="font-semibold text-gray-800 text-sm">{landmark.name}</div>
            <div className="text-xs text-gray-500 capitalize mt-0.5">{landmark.type}</div>
          </div>
        </MapTooltip>
      )}
    </>
  );
}
