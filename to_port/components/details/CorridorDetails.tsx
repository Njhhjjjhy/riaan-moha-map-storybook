'use client';

import { useMapStore } from '@/store/useMapStore';
import { Route, ExternalLink, ArrowLeft, MapPin, Clock, Navigation } from 'lucide-react';

export function CorridorDetails() {
  const selectedCorridor = useMapStore((state) => state.selectedCorridor);
  const selectCorridor = useMapStore((state) => state.selectCorridor);

  if (!selectedCorridor) return null;

  const { corridor, distance } = selectedCorridor;

  // Determine destination based on corridor
  const getDestinationInfo = (corridorId: string) => {
    switch (corridorId) {
      case 'north-liaison-road':
        return {
          from: 'Kumamoto City Center',
          to: 'JASM / TSMC Factory',
          icon: 'factory',
        };
      case 'airport-liaison-road':
        return {
          from: 'Kumamoto City Center',
          to: 'Kumamoto Airport',
          icon: 'airport',
        };
      case 'middle-kyushu-expressway':
        return {
          from: 'JASM / TSMC Factory',
          to: 'Kumamoto IC (North)',
          icon: 'highway',
        };
      default:
        return {
          from: 'Start',
          to: 'End',
          icon: 'route',
        };
    }
  };

  const destinationInfo = getDestinationInfo(corridor.id);

  return (
    <div className="space-y-4">
      {/* Back button */}
      <button
        onClick={() => selectCorridor(null)}
        className="flex items-center gap-2 text-sm text-text-muted hover:text-text-primary transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Back to Overview</span>
      </button>

      {/* Header */}
      <div className="flex items-start gap-3">
        <div
          className="w-4 h-4 rounded-full mt-1 flex-shrink-0"
          style={{ backgroundColor: corridor.color }}
        />
        <div>
          <h2 className="text-lg font-semibold text-text-primary">{corridor.name}</h2>
          <p className="text-sm text-text-muted">{corridor.nameJp}</p>
        </div>
      </div>

      {/* Route Info */}
      <div className="p-3 rounded-lg bg-bg-primary border border-border-primary space-y-3">
        <div className="flex items-center gap-2 text-sm">
          <Navigation className="w-4 h-4 text-text-muted" />
          <span className="text-text-muted">Route:</span>
        </div>

        <div className="flex items-center gap-3 pl-6">
          <div className="flex flex-col items-center">
            <MapPin className="w-4 h-4 text-moha-gold" />
            <div className="w-0.5 h-8 bg-border-primary my-1" />
            <MapPin className="w-4 h-4" style={{ color: corridor.color }} />
          </div>
          <div className="flex-1 space-y-4">
            <div>
              <p className="text-sm font-medium text-text-primary">{destinationInfo.from}</p>
              <p className="text-xs text-text-muted">Origin</p>
            </div>
            <div>
              <p className="text-sm font-medium text-text-primary">{destinationInfo.to}</p>
              <p className="text-xs text-text-muted">Destination</p>
            </div>
          </div>
        </div>
      </div>

      {/* Distance & Time */}
      {distance && (
        <div className="grid grid-cols-2 gap-3">
          <div className="p-3 rounded-lg bg-bg-primary border border-border-primary">
            <div className="flex items-center gap-2 mb-1">
              <Route className="w-4 h-4 text-text-muted" />
              <span className="text-xs text-text-muted">Distance</span>
            </div>
            <p className="text-lg font-semibold text-text-primary">{distance.km} km</p>
          </div>
          <div className="p-3 rounded-lg bg-bg-primary border border-border-primary">
            <div className="flex items-center gap-2 mb-1">
              <Clock className="w-4 h-4 text-text-muted" />
              <span className="text-xs text-text-muted">Est. Drive Time</span>
            </div>
            <p className="text-lg font-semibold text-text-primary">{distance.minutes} min</p>
          </div>
        </div>
      )}

      {/* Purpose */}
      <div className="space-y-2">
        <h3 className="text-xs font-semibold text-text-muted uppercase tracking-wider">
          Purpose
        </h3>
        <div className="p-3 rounded-lg bg-bg-primary border border-border-primary">
          <p className="text-sm text-text-muted leading-relaxed">{corridor.purpose}</p>
        </div>
      </div>

      {/* Reference */}
      {corridor.ref && (
        <div className="space-y-2">
          <h3 className="text-xs font-semibold text-text-muted uppercase tracking-wider">
            Source
          </h3>
          <a
            href={corridor.ref.url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 p-3 rounded-lg bg-bg-primary border border-border-primary hover:border-moha-gold/50 transition-colors group"
          >
            <ExternalLink className="w-4 h-4 text-text-muted group-hover:text-moha-gold" />
            <span className="text-sm text-text-muted group-hover:text-moha-gold">
              {corridor.ref.label || corridor.ref.url}
            </span>
          </a>
        </div>
      )}

      {/* Map Legend Reminder */}
      <div className="p-3 rounded-lg bg-bg-tertiary border border-border-primary">
        <h4 className="text-xs font-semibold text-text-muted uppercase tracking-wider mb-2">
          Route Type
        </h4>
        <div className="flex items-center gap-2">
          <span
            className="w-6 h-1 rounded"
            style={{ backgroundColor: corridor.color }}
          />
          <span className="text-xs text-text-muted">{corridor.name}</span>
        </div>
        <p className="text-xs text-text-muted mt-2 opacity-75">
          Click anywhere on the map to deselect
        </p>
      </div>
    </div>
  );
}
