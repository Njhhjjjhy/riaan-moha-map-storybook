'use client';

import { useLayerStore } from '@/store/useLayerStore';
import { LayerType } from '@/lib/types';
import { MapPin, Car, TrainFront, Zap, Briefcase, Home, Landmark, Droplet } from 'lucide-react';
import { ReactNode } from 'react';

const LAYER_OPTIONS: { value: LayerType; label: string; icon: ReactNode }[] = [
  { value: 'none', label: 'Base Map', icon: <MapPin className="w-5 h-5" /> },
  { value: 'traffic', label: 'Traffic Flow', icon: <Car className="w-5 h-5" /> },
  { value: 'railcommute', label: 'Rail Commute', icon: <TrainFront className="w-5 h-5" /> },
  { value: 'power', label: 'Electricity Usage', icon: <Zap className="w-5 h-5" /> },
  { value: 'employment', label: 'Employment', icon: <Briefcase className="w-5 h-5" /> },
  { value: 'govplan', label: 'Infrastructure Plan', icon: <Landmark className="w-5 h-5" /> },
  { value: 'realestate', label: 'Real Estate', icon: <Home className="w-5 h-5" /> },
  { value: 'risk', label: 'Risky Area', icon: <Droplet className="w-5 h-5" /> },
];

export function LayerToggle() {
  const activeLayer = useLayerStore((state) => state.activeLayer);
  const setLayer = useLayerStore((state) => state.setLayer);

  const handleLayerChange = (layer: LayerType) => {
    setLayer(layer);
  };

  return (
    <div className="p-4">
      <h3 className="text-xs font-semibold text-text-muted uppercase tracking-wider mb-3">
        Data Layers
      </h3>
      <div className="space-y-2">
        {LAYER_OPTIONS.map((option) => (
          <label
            key={option.value}
            className={`flex items-center gap-3 p-2 rounded-lg cursor-pointer transition-colors ${
              activeLayer === option.value
                ? 'bg-moha-gold/10 text-moha-gold'
                : 'hover:bg-border-primary text-text-primary'
            }`}
          >
            <input
              type="radio"
              name="layer"
              value={option.value}
              checked={activeLayer === option.value}
              onChange={() => handleLayerChange(option.value)}
              className="sr-only"
            />
            <span
              className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${
                activeLayer === option.value
                  ? 'border-moha-gold'
                  : 'border-text-muted'
              }`}
            >
              {activeLayer === option.value && (
                <span className="w-2 h-2 rounded-full bg-moha-gold" />
              )}
            </span>
            <span className="w-5 h-5">{option.icon}</span>
            <span className="text-sm">{option.label}</span>
          </label>
        ))}
      </div>
    </div>
  );
}
