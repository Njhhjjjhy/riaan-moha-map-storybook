'use client';

import React, { forwardRef } from 'react';
import { TrainFront, ExternalLink } from 'lucide-react';
import './RailCommuteDetails.css';

/* ==================== Types ==================== */

export interface Reference {
  url: string;
  label?: string;
}

export type StationId = 'haramizu' | 'hikarinomori' | 'higo-ozu' | string;

export interface RailRoute {
  id: string;
  toStation: StationId;
  distanceKm: number;
  travelTimeMin: number;
  color: string;
  ref?: Reference;
}

export interface RailCommuteDetailsProps {
  /** Origin station name */
  originStation?: string;
  /** Origin station Japanese name */
  originStationJp?: string;
  /** Rail line name */
  lineName?: string;
  /** List of routes/destinations */
  routes: RailRoute[];
  /** Custom class name */
  className?: string;
}

/* ==================== Helper Functions ==================== */

function getStationDisplayName(stationId: StationId): { name: string; nameJp: string } {
  switch (stationId) {
    case 'haramizu':
      return { name: 'Haramizu Station', nameJp: '原水駅' };
    case 'hikarinomori':
      return { name: 'Hikarinomori Station', nameJp: '光の森駅' };
    case 'higo-ozu':
      return { name: 'Higo-Ozu Station', nameJp: '肥後大津駅' };
    default:
      return { name: stationId, nameJp: '' };
  }
}

/* ==================== Component ==================== */

export const RailCommuteDetails = forwardRef<HTMLDivElement, RailCommuteDetailsProps>(
  ({
    originStation = 'Kumamoto Station',
    originStationJp = '熊本駅',
    lineName = 'JR Hohi Main Line',
    routes,
    className = ''
  }, ref) => {
    // Find closest and TSMC area routes for summary
    const closestRoute = routes.find(r => r.toStation === 'hikarinomori');
    const tsmcRoute = routes.find(r => r.toStation === 'higo-ozu');

    return (
      <div ref={ref} className={`rail-commute ${className}`}>
        {/* Header */}
        <div className="rail-commute__header">
          <h2 className="rail-commute__title">Rail commute</h2>
          <p className="rail-commute__subtitle">{lineName} from {originStation}</p>
        </div>

        {/* Origin Station Card */}
        <div className="rail-commute__origin-card">
          <div className="rail-commute__origin-header">
            <TrainFront className="rail-commute__train-icon" />
            <span className="rail-commute__origin-label">From: {originStation}</span>
          </div>
          <p className="rail-commute__origin-jp">{originStationJp} ({lineName})</p>
        </div>

        {/* Destinations */}
        <div className="rail-commute__section">
          <h3 className="rail-commute__section-title">Destinations</h3>

          {routes.map((route) => {
            const { name, nameJp } = getStationDisplayName(route.toStation);
            return (
              <div key={route.id} className="rail-commute__route-card">
                <div className="rail-commute__route-header">
                  <div className="rail-commute__station-info">
                    <div className="rail-commute__station-name-row">
                      <span
                        className="rail-commute__indicator"
                        style={{ backgroundColor: route.color }}
                      />
                      <span className="rail-commute__station-name">{name}</span>
                    </div>
                    <p className="rail-commute__station-name-jp">{nameJp}</p>
                  </div>
                </div>

                <div className="rail-commute__metrics">
                  <div className="rail-commute__metric-card">
                    <div className="rail-commute__metric-label">Distance</div>
                    <div className="rail-commute__metric-value">
                      {route.distanceKm} <span className="rail-commute__metric-unit">km</span>
                    </div>
                  </div>
                  <div className="rail-commute__metric-card">
                    <div className="rail-commute__metric-label">Travel time</div>
                    <div className="rail-commute__metric-value-row">
                      <span className="rail-commute__metric-value">{route.travelTimeMin}</span>
                      <span className="rail-commute__metric-unit">min</span>
                      {route.ref && (
                        <a
                          href={route.ref.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="rail-commute__ref-link"
                          title={`Source: ${route.ref.label || route.ref.url}`}
                        >
                          (ref)
                          <ExternalLink className="rail-commute__external-icon" />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Commute Summary */}
        {(closestRoute || tsmcRoute) && (
          <div className="rail-commute__summary">
            <h4 className="rail-commute__summary-title">Commute summary</h4>
            <div className="rail-commute__summary-content">
              {closestRoute && (
                <p className="rail-commute__summary-item">
                  <span className="rail-commute__summary-label">Closest:</span>{' '}
                  Hikarinomori ({closestRoute.travelTimeMin} min)
                </p>
              )}
              {tsmcRoute && (
                <p className="rail-commute__summary-item">
                  <span className="rail-commute__summary-label">To TSMC area:</span>{' '}
                  Higo-Ozu ({tsmcRoute.travelTimeMin} min)
                </p>
              )}
            </div>
          </div>
        )}
      </div>
    );
  }
);

RailCommuteDetails.displayName = 'RailCommuteDetails';
