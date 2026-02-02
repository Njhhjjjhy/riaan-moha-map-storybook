'use client';

import { useState } from 'react';
import { useLayerStore } from '@/store/useLayerStore';
import { useMapStore } from '@/store/useMapStore';
import { LAYER_LEGENDS, COLORS } from '@/lib/constants';
import { LayerType } from '@/lib/types';
import landmarks from '@/data/landmarks.json';

const ourProperties = landmarks.filter((l) =>
  l.type === 'owned' || l.type === 'construction' || l.type === 'planning'
);

const legendItems = [
  { label: 'TSMC', color: COLORS.regions.kikuyo, type: 'factory' },
  { label: 'Factory', color: COLORS.regions.koshi, type: 'factory' },
  { label: 'Station', color: COLORS.regions.ozu, type: 'station' },
  { label: 'Planned', color: COLORS.brand.gold, type: 'planned' },
];

const regionItems = [
  { label: 'Kikuyo', color: COLORS.regions.kikuyo },
  { label: 'Koshi', color: COLORS.regions.koshi },
  { label: 'Ozu', color: COLORS.regions.ozu },
];

function House3D({ isHovered, onClick }: { isHovered: boolean; onClick?: () => void }) {
  return (
    <div
      onClick={onClick}
      className={`transition-transform duration-200 ${onClick ? 'cursor-pointer' : ''}`}
      style={{
        transform: isHovered ? 'scale(1.15)' : 'scale(1)',
      }}
    >
      <svg
        width="24"
        height="24"
        viewBox="0 0 24 24"
        style={{
          filter: isHovered
            ? `drop-shadow(0 0 6px ${COLORS.brand.gold}) drop-shadow(0 0 12px ${COLORS.brand.orange})`
            : `drop-shadow(0 2px 3px rgba(0,0,0,0.3))`,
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
          fill={isHovered ? COLORS.brand.gold : COLORS.brand.gold}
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
          fill={isHovered ? COLORS.brand.gold : COLORS.brand.gold}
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

export function Legend() {
  const activeLayer = useLayerStore((state) => state.activeLayer);
  const { selectLandmark, panTo } = useMapStore();
  const [propertyIndex, setPropertyIndex] = useState(0);

  const handlePropertyClick = () => {
    if (ourProperties.length === 0) return;

    const property = ourProperties[propertyIndex];
    selectLandmark(property.id);
    panTo(property.position as { lat: number; lng: number }, 16);

    // Cycle to next property
    setPropertyIndex((prev) => (prev + 1) % ourProperties.length);
  };

  return (
    <div className="p-4">
      <h3 className="text-xs font-semibold text-text-muted uppercase tracking-wider mb-3">
        Legend
      </h3>

      {/* Markers legend */}
      <div className="grid grid-cols-2 gap-2 mb-4">
        {legendItems.map((item) => (
          <div key={item.label} className="flex items-center gap-2">
            <span
              className="w-3 h-3 rounded-full"
              style={{ backgroundColor: item.color }}
            />
            <span className="text-xs text-text-secondary">{item.label}</span>
          </div>
        ))}

        {/* Property item with 3D house */}
        <div
          className="flex items-center gap-2 col-span-2 py-1.5 px-2 -mx-2 rounded-lg cursor-pointer hover:bg-moha-gold/10 transition-colors"
          onClick={handlePropertyClick}
        >
          <House3D isHovered={false} onClick={handlePropertyClick} />
          <span className="text-xs text-text-secondary hover:text-moha-gold transition-colors">
            Our Property ({ourProperties.length})
          </span>
        </div>
      </div>

      {/* Regions legend */}
      <div className="flex gap-3 mb-4">
        {regionItems.map((item) => (
          <div key={item.label} className="flex items-center gap-1.5">
            <span
              className="w-3 h-3 rounded-sm opacity-60"
              style={{ backgroundColor: item.color }}
            />
            <span className="text-xs text-text-secondary">{item.label}</span>
          </div>
        ))}
      </div>

      {/* Layer-specific legend */}
      {activeLayer !== 'none' && (
        <div className="pt-3 border-t border-border-primary">
          <LayerLegend layer={activeLayer} />
        </div>
      )}
    </div>
  );
}

function LayerLegend({ layer }: { layer: Exclude<LayerType, 'none'> }) {
  const legends: Record<Exclude<LayerType, 'none'>, React.ReactNode> = {
    traffic: (
      <div className="space-y-1">
        <div className="text-xs text-text-muted mb-2">{LAYER_LEGENDS.traffic}</div>
        <div className="flex items-center gap-2">
          <span className="w-8 h-1.5 rounded" style={{ backgroundColor: COLORS.layers.trafficHigh }} />
          <span className="text-xs text-text-secondary">High</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="w-8 h-1.5 rounded" style={{ backgroundColor: COLORS.layers.trafficMedium }} />
          <span className="text-xs text-text-secondary">Medium</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="w-8 h-1.5 rounded" style={{ backgroundColor: COLORS.layers.trafficLow }} />
          <span className="text-xs text-text-secondary">Low</span>
        </div>
      </div>
    ),
    railcommute: (
      <div className="space-y-1">
        <div className="text-xs text-text-muted mb-2">{LAYER_LEGENDS.railcommute}</div>
        <div className="flex items-center gap-2">
          <span className="w-8 h-1.5 rounded" style={{ backgroundColor: '#4A90D9' }} />
          <span className="text-xs text-text-secondary">光の森 (18 min)</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="w-8 h-1.5 rounded" style={{ backgroundColor: '#5DBB63' }} />
          <span className="text-xs text-text-secondary">原水 (25 min)</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="w-8 h-1.5 rounded" style={{ backgroundColor: '#E85D4C' }} />
          <span className="text-xs text-text-secondary">肥後大津 (32 min)</span>
        </div>
      </div>
    ),
    power: (
      <div className="space-y-2">
        <div className="text-xs text-text-muted mb-2">{LAYER_LEGENDS.power}</div>
        <div className="w-full h-3 rounded" style={{
          background: 'linear-gradient(90deg, #00D4FF 0%, #FFD700 40%, #FF8C00 70%, #FF4500 100%)'
        }} />
        <div className="flex justify-between text-xs text-text-secondary">
          <span>280K</span>
          <span>750K</span>
          <span>1.6M kWh/day</span>
        </div>
        <div className="pt-2 space-y-1 text-xs text-text-muted">
          <div>Kikuyo: TSMC fab (900 GWh/yr)</div>
          <div>Koshi: Sony + tech suppliers</div>
          <div>Ozu: Residential + logistics</div>
        </div>
      </div>
    ),
    employment: (
      <div className="space-y-1">
        <div className="text-xs text-text-muted mb-2">{LAYER_LEGENDS.employment}</div>
        <div className="flex items-center gap-2">
          <span className="w-4 h-4 rounded-full" style={{ backgroundColor: COLORS.layers.employmentSemi }} />
          <span className="text-xs text-text-secondary">TSMC</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="w-4 h-4 rounded-full" style={{ backgroundColor: COLORS.layers.employmentOther }} />
          <span className="text-xs text-text-secondary">Sony / Mitsubishi</span>
        </div>
      </div>
    ),
    realestate: (
      <div className="space-y-1">
        <div className="text-xs text-text-muted mb-2">{LAYER_LEGENDS.realestate}</div>
        <div className="w-full h-2 rounded" style={{
          background: `linear-gradient(90deg, ${COLORS.regions.ozu}, ${COLORS.regions.kikuyo})`
        }} />
        <div className="flex justify-between text-xs text-text-secondary">
          <span>¥220k</span>
          <span>¥350k</span>
        </div>
      </div>
    ),
    govplan: (
      <div className="space-y-2">
        <div className="text-xs text-text-muted mb-2">{LAYER_LEGENDS.govplan}</div>
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="w-4 h-4 rounded-full border-2" style={{ borderColor: '#E85D4C', backgroundColor: 'rgba(232,93,76,0.2)' }} />
            <span className="text-xs text-text-secondary">TSMC Hub Zone</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-4 h-4 rounded-full border-2" style={{ borderColor: '#4A90D9', backgroundColor: 'rgba(74,144,217,0.2)' }} />
            <span className="text-xs text-text-secondary">Airport Zone</span>
          </div>
        </div>
        <div className="pt-1 space-y-1">
          <div className="flex items-center gap-2">
            <span className="w-6 h-1 rounded" style={{ backgroundColor: '#FBB931' }} />
            <span className="text-xs text-text-secondary">North Liaison</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-6 h-1 rounded" style={{ backgroundColor: '#00D4FF' }} />
            <span className="text-xs text-text-secondary">Airport Liaison</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-6 h-1 rounded" style={{ backgroundColor: '#5DBB63' }} />
            <span className="text-xs text-text-secondary">Kyushu Expressway</span>
          </div>
        </div>
      </div>
    ),
    risk: (
      <div className="space-y-2">
        <div className="text-xs text-text-muted mb-2">{LAYER_LEGENDS.risk}</div>
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="w-6 h-4 rounded" style={{ backgroundColor: '#3B82F6', opacity: 0.4 }} />
            <span className="text-xs text-text-secondary">Flood Risk Zone</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-6 h-4 rounded" style={{ backgroundColor: '#DC2626', opacity: 0.4 }} />
            <span className="text-xs text-text-secondary">Narrow Road Risk</span>
          </div>
        </div>
        <div className="pt-2 text-xs text-text-muted">
          Click zones for details
        </div>
      </div>
    ),
  };

  return legends[layer];
}
