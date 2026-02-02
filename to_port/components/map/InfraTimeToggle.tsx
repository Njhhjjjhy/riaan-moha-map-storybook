'use client';

import { useLayerStore, InfraTimeView } from '@/store/useLayerStore';
import { Clock, Sparkles } from 'lucide-react';

export function InfraTimeToggle() {
  const activeLayer = useLayerStore((state) => state.activeLayer);
  const infraTimeView = useLayerStore((state) => state.infraTimeView);
  const setInfraTimeView = useLayerStore((state) => state.setInfraTimeView);

  if (activeLayer !== 'govplan') return null;

  const options: { value: InfraTimeView; label: string; icon: React.ReactNode }[] = [
    { value: 'now', label: 'Now', icon: <Clock className="w-3.5 h-3.5" /> },
    { value: 'future', label: 'Future', icon: <Sparkles className="w-3.5 h-3.5" /> },
  ];

  return (
    <div className="absolute top-4 left-4 z-10">
      <div className="bg-bg-secondary/95 backdrop-blur-sm border border-border-primary rounded-lg p-1 flex gap-1">
        {options.map((option) => (
          <button
            key={option.value}
            onClick={() => setInfraTimeView(option.value)}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium transition-all duration-200 ${
              infraTimeView === option.value
                ? 'bg-moha-gold text-bg-primary shadow-sm'
                : 'text-text-muted hover:text-text-primary hover:bg-border-primary/50'
            }`}
          >
            {option.icon}
            <span>{option.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
