'use client';

import { layerData } from '@/data';
import { Building2, Plane, MapPin, Route, ExternalLink } from 'lucide-react';

export function GovPlanDetails() {
  const { circles, corridors, anchors } = layerData.govPlan;
  const tsmcCircle = circles.find((c) => c.id === 'tsmc-impact-zone');
  const airportCircle = circles.find((c) => c.id === 'airport-development-zone');

  return (
    <div className="space-y-4">
      <div>
        <h2 className="text-lg font-semibold text-text-primary">Government Infrastructure Plan</h2>
        <p className="text-sm text-text-muted mt-1">10-Minute・20-Minute Concept (10分・20分構想)</p>
      </div>

      {/* Plan Overview */}
      <div className="p-3 rounded-lg bg-moha-gold/10 border border-moha-gold/30">
        <h4 className="text-xs font-semibold text-moha-gold mb-2">Plan Overview</h4>
        <div className="space-y-1 text-xs text-text-muted">
          <p><span className="text-text-primary font-medium">10 Minutes:</span> City Center → Highway IC</p>
          <p><span className="text-text-primary font-medium">20 Minutes:</span> City Center → Kumamoto Airport</p>
        </div>
      </div>

      {/* Key Locations */}
      <div className="space-y-3">
        <h3 className="text-xs font-semibold text-text-muted uppercase tracking-wider">
          Key Locations
        </h3>
        {anchors.map((anchor) => (
          <div
            key={anchor.id}
            className="flex items-center gap-3 p-2 rounded-lg bg-bg-primary border border-border-primary"
          >
            {anchor.type === 'city-center' && <MapPin className="w-5 h-5 text-moha-gold" />}
            {anchor.type === 'factory' && <Building2 className="w-5 h-5 text-[#E85D4C]" />}
            {anchor.type === 'airport' && <Plane className="w-5 h-5 text-[#4A90D9]" />}
            <div>
              <p className="text-sm font-medium text-text-primary">{anchor.name}</p>
              <p className="text-xs text-text-muted">{anchor.nameJp}</p>
            </div>
          </div>
        ))}
      </div>

      {/* TSMC Impact Zone */}
      {tsmcCircle && (
        <div className="space-y-3">
          <h3 className="text-xs font-semibold text-text-muted uppercase tracking-wider flex items-center gap-2">
            <span
              className="w-3 h-3 rounded-full"
              style={{ backgroundColor: tsmcCircle.color }}
            />
            {tsmcCircle.name}
            {tsmcCircle.ref && (
              <a
                href={tsmcCircle.ref.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-moha-gold hover:text-moha-gold/80 flex items-center gap-0.5 transition-colors normal-case"
                title={`Source: ${tsmcCircle.ref.label || tsmcCircle.ref.url}`}
              >
                (ref)
                <ExternalLink className="w-2.5 h-2.5" />
              </a>
            )}
          </h3>
          <div className="p-3 rounded-lg bg-bg-primary border border-border-primary">
            <p className="text-xs text-text-muted mb-2">{tsmcCircle.nameJp}</p>
            <ul className="space-y-2">
              {tsmcCircle.description.map((item, index) => (
                <li key={index} className="text-xs text-text-muted leading-relaxed">
                  {item.startsWith('•') ? (
                    <span className="text-text-primary">{item}</span>
                  ) : (
                    <span>
                      <span className="text-[#E85D4C]">•</span> {item}
                    </span>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}

      {/* Airport Development Zone */}
      {airportCircle && (
        <div className="space-y-3">
          <h3 className="text-xs font-semibold text-text-muted uppercase tracking-wider flex items-center gap-2">
            <span
              className="w-3 h-3 rounded-full"
              style={{ backgroundColor: airportCircle.color }}
            />
            {airportCircle.name}
            {airportCircle.ref && (
              <a
                href={airportCircle.ref.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-moha-gold hover:text-moha-gold/80 flex items-center gap-0.5 transition-colors normal-case"
                title={`Source: ${airportCircle.ref.label || airportCircle.ref.url}`}
              >
                (ref)
                <ExternalLink className="w-2.5 h-2.5" />
              </a>
            )}
          </h3>
          <div className="p-3 rounded-lg bg-bg-primary border border-border-primary">
            <p className="text-xs text-text-muted mb-2">{airportCircle.nameJp}</p>
            <ul className="space-y-2">
              {airportCircle.description.map((item, index) => (
                <li key={index} className="text-xs text-text-muted leading-relaxed">
                  {item.startsWith('•') ? (
                    <span className="text-text-primary ml-2">{item}</span>
                  ) : (
                    <span>
                      <span className="text-[#4A90D9]">•</span> {item}
                    </span>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}

      {/* New Road Corridors */}
      <div className="space-y-3">
        <h3 className="text-xs font-semibold text-text-muted uppercase tracking-wider flex items-center gap-2">
          <Route className="w-4 h-4" />
          New Road Corridors
        </h3>

        {corridors.map((corridor) => (
          <div
            key={corridor.id}
            className="p-3 rounded-lg bg-bg-primary border border-border-primary"
          >
            <div className="flex items-start gap-2 mb-2">
              <span
                className="w-3 h-3 rounded-full mt-1 flex-shrink-0"
                style={{ backgroundColor: corridor.color }}
              />
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <p className="text-sm font-medium text-text-primary">{corridor.name}</p>
                  {corridor.ref && (
                    <a
                      href={corridor.ref.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs text-moha-gold hover:text-moha-gold/80 flex items-center gap-0.5 transition-colors"
                      title={`Source: ${corridor.ref.label || corridor.ref.url}`}
                    >
                      (ref)
                      <ExternalLink className="w-2.5 h-2.5" />
                    </a>
                  )}
                </div>
                <p className="text-xs text-text-muted">{corridor.nameJp}</p>
              </div>
            </div>
            <p className="text-xs text-text-muted mt-2 leading-relaxed">{corridor.purpose}</p>
          </div>
        ))}
      </div>

      {/* Legend */}
      <div className="p-3 rounded-lg bg-bg-tertiary border border-border-primary">
        <h4 className="text-xs font-semibold text-text-muted uppercase tracking-wider mb-2">
          Map Legend
        </h4>
        <div className="space-y-2 text-xs">
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-[#E85D4C]" />
            <span className="text-text-muted">TSMC Semiconductor Hub Zone</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-[#4A90D9]" />
            <span className="text-text-muted">Airport Development Zone</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-6 h-1 rounded bg-[#FBB931]" />
            <span className="text-text-muted">North Liaison Road</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-6 h-1 rounded bg-[#00D4FF]" />
            <span className="text-text-muted">Airport Liaison Road</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-6 h-1 rounded bg-[#5DBB63]" />
            <span className="text-text-muted">Middle Kyushu Expressway</span>
          </div>
        </div>
      </div>
    </div>
  );
}
