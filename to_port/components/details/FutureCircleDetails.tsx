'use client';

import { useMapStore } from '@/store/useMapStore';
import { ArrowLeft, ExternalLink, MapPin, Sparkles, Target } from 'lucide-react';

export function FutureCircleDetails() {
  const selectedCircle = useMapStore((state) => state.selectedCircle);
  const selectCircle = useMapStore((state) => state.selectCircle);

  if (!selectedCircle) return null;

  return (
    <div className="space-y-4">
      {/* Back button */}
      <button
        onClick={() => selectCircle(null)}
        className="flex items-center gap-2 text-sm text-text-muted hover:text-text-primary transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Back to Overview</span>
      </button>

      {/* Header with sparkle icon */}
      <div className="flex items-start gap-3">
        <div
          className="w-12 h-12 rounded-lg flex items-center justify-center"
          style={{ backgroundColor: `${selectedCircle.color}20` }}
        >
          <Sparkles className="w-6 h-6" style={{ color: selectedCircle.color }} />
        </div>
        <div className="flex-1">
          <div className="flex items-center gap-2">
            <span
              className="px-2 py-0.5 rounded text-xs font-bold uppercase tracking-wider"
              style={{
                background: 'linear-gradient(135deg, #fbb931 0%, #e85d4c 100%)',
                color: '#0f0f1a',
              }}
            >
              Future
            </span>
          </div>
          <h2 className="text-lg font-semibold text-text-primary mt-1">{selectedCircle.name}</h2>
          {selectedCircle.nameJp && (
            <p className="text-sm text-text-muted">{selectedCircle.nameJp}</p>
          )}
        </div>
      </div>

      {/* Zone Info */}
      <div className="p-3 rounded-lg bg-bg-primary border border-border-primary">
        <div className="flex items-center gap-2 mb-2">
          <Target className="w-4 h-4" style={{ color: selectedCircle.color }} />
          <span className="text-xs font-semibold text-text-muted uppercase tracking-wider">
            Development Zone
          </span>
        </div>
        <div className="flex items-center gap-4">
          <div>
            <p className="text-2xl font-bold" style={{ color: selectedCircle.color }}>
              {selectedCircle.radiusKm} km
            </p>
            <p className="text-xs text-text-muted">Radius</p>
          </div>
          <div className="h-10 w-px bg-border-primary" />
          <div className="flex items-center gap-2">
            <MapPin className="w-4 h-4 text-text-muted" />
            <div className="text-xs text-text-muted">
              <p>{selectedCircle.center.lat.toFixed(4)}°N</p>
              <p>{selectedCircle.center.lng.toFixed(4)}°E</p>
            </div>
          </div>
        </div>
      </div>

      {/* Description */}
      {selectedCircle.description && selectedCircle.description.length > 0 && (
        <div className="space-y-2">
          <h3 className="text-xs font-semibold text-text-muted uppercase tracking-wider flex items-center gap-2">
            <Sparkles className="w-4 h-4" />
            Future Development Plans
          </h3>
          <div className="p-3 rounded-lg bg-bg-primary border border-border-primary">
            <ul className="space-y-2">
              {selectedCircle.description.map((desc, index) => (
                <li key={index} className="text-sm text-text-muted flex items-start gap-2">
                  <span
                    className="w-1.5 h-1.5 rounded-full mt-1.5 flex-shrink-0"
                    style={{ backgroundColor: selectedCircle.color }}
                  />
                  <span>{desc}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}

      {/* Source Links */}
      {selectedCircle.ref && (
        <div className="space-y-2">
          <h3 className="text-xs font-semibold text-text-muted uppercase tracking-wider">
            Sources
          </h3>
          <a
            href={selectedCircle.ref.url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 p-3 rounded-lg bg-bg-primary border border-border-primary hover:border-moha-gold/50 transition-colors group"
          >
            <ExternalLink className="w-4 h-4 text-text-muted group-hover:text-moha-gold" />
            <span className="text-sm text-text-muted group-hover:text-moha-gold">
              {selectedCircle.ref.label || 'Reference'}
            </span>
          </a>
        </div>
      )}
    </div>
  );
}
