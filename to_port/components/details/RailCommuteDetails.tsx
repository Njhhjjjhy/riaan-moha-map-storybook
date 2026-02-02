'use client';

import { layerData } from '@/data';
import { TrainFront, ExternalLink } from 'lucide-react';

export function RailCommuteDetails() {
  const routes = layerData.railCommute.routes;

  return (
    <div className="space-y-4">
      <div>
        <h2 className="text-lg font-semibold text-text-primary">Rail Commute</h2>
        <p className="text-sm text-text-muted mt-1">JR Hohi Main Line from Kumamoto Station</p>
      </div>

      <div className="p-3 rounded-lg bg-bg-primary border border-border-primary">
        <div className="flex items-center gap-2 mb-2">
          <TrainFront className="w-5 h-5 text-moha-gold" />
          <span className="text-sm font-medium text-text-primary">From: Kumamoto Station</span>
        </div>
        <p className="text-xs text-text-muted">熊本駅 (JR Hohi Main Line)</p>
      </div>

      <div className="space-y-3">
        <h3 className="text-xs font-semibold text-text-muted uppercase tracking-wider">
          Destinations
        </h3>

        {routes.map((route) => (
          <div
            key={route.id}
            className="p-3 rounded-lg bg-bg-primary border border-border-primary"
          >
            <div className="flex items-start justify-between mb-3">
              <div>
                <div className="flex items-center gap-2">
                  <span
                    className="w-3 h-3 rounded-full"
                    style={{ backgroundColor: route.color }}
                  />
                  <span className="text-sm font-medium text-text-primary">
                    {route.toStation === 'haramizu' && 'Haramizu Station'}
                    {route.toStation === 'hikarinomori' && 'Hikarinomori Station'}
                    {route.toStation === 'higo-ozu' && 'Higo-Ozu Station'}
                  </span>
                </div>
                <p className="text-xs text-text-muted mt-1 ml-5">
                  {route.toStation === 'haramizu' && '原水駅'}
                  {route.toStation === 'hikarinomori' && '光の森駅'}
                  {route.toStation === 'higo-ozu' && '肥後大津駅'}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="bg-bg-tertiary border border-border-primary rounded-lg p-2.5">
                <div className="text-[10px] uppercase tracking-wider text-text-muted mb-1">Distance</div>
                <div className="text-lg font-semibold font-mono text-white">{route.distanceKm} <span className="text-xs text-text-muted">km</span></div>
              </div>
              <div className="bg-bg-tertiary border border-border-primary rounded-lg p-2.5">
                <div className="text-[10px] uppercase tracking-wider text-text-muted mb-1">Travel Time</div>
                <div className="flex items-baseline gap-1">
                  <span className="text-lg font-semibold font-mono text-white">{route.travelTimeMin}</span>
                  <span className="text-xs text-text-muted">min</span>
                  {route.ref && (
                    <a
                      href={route.ref.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="ml-1 text-xs text-moha-gold hover:text-moha-gold/80 flex items-center gap-0.5 transition-colors"
                      title={`Source: ${route.ref.label || route.ref.url}`}
                    >
                      (ref)
                      <ExternalLink className="w-2.5 h-2.5" />
                    </a>
                  )}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="p-3 rounded-lg bg-moha-gold/10 border border-moha-gold/30">
        <h4 className="text-xs font-semibold text-moha-gold mb-2">Commute Summary</h4>
        <div className="space-y-1 text-xs text-text-muted">
          <p>
            <span className="text-text-primary font-medium">Closest:</span> Hikarinomori ({routes.find(r => r.toStation === 'hikarinomori')?.travelTimeMin} min)
          </p>
          <p>
            <span className="text-text-primary font-medium">To TSMC Area:</span> Higo-Ozu ({routes.find(r => r.toStation === 'higo-ozu')?.travelTimeMin} min)
          </p>
        </div>
      </div>
    </div>
  );
}
