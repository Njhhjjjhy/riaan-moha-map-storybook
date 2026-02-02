'use client';

import React, { forwardRef } from 'react';
import { TrainFront, Route } from 'lucide-react';
import { StatCard, type DataReference } from '../StatCard';
import './StationDetails.css';

/* ==================== Types ==================== */

export type StationType = 'station' | 'planned';

export interface StationDetailsProps {
  /** Station name */
  name: string;
  /** Station type - existing or planned */
  type: StationType;
  /** Daily passenger count (null for planned stations) */
  dailyPassengers: number | null;
  /** Railway line name */
  line?: string;
  /** Reference for passenger data */
  passengerRef?: DataReference;
}

/* ==================== Component ==================== */

export const StationDetails = forwardRef<HTMLDivElement, StationDetailsProps>(
  ({ name, type, dailyPassengers, line, passengerRef }, ref) => {
    const isPlanned = type === 'planned';
    const indicatorColor = isPlanned ? '#FBB931' : '#5DBB63';

    return (
      <div ref={ref} className="station-details">
        <div className="station-details__header">
          <span
            className="station-details__indicator"
            style={{ backgroundColor: indicatorColor }}
          />
          <div className="station-details__title-group">
            <h2 className="station-details__name">{name}</h2>
            <p className="station-details__subtitle">
              {line || 'JR Line'} {isPlanned && '• Under Planning'}
            </p>
          </div>
        </div>

        {dailyPassengers !== null ? (
          <StatCard
            icon={<TrainFront className="station-details__icon" />}
            title="Daily Passengers"
            value={dailyPassengers}
            unit="passengers/day"
            reference={passengerRef}
          />
        ) : (
          <div className="station-details__callout">
            <p className="station-details__callout-text">
              This station is currently under planning. It will serve the growing demand from TSMC and related semiconductor industries.
            </p>
          </div>
        )}

        {line && (
          <StatCard
            icon={<Route className="station-details__icon" />}
            title="Railway Line"
            value={line}
          />
        )}
      </div>
    );
  }
);

StationDetails.displayName = 'StationDetails';
