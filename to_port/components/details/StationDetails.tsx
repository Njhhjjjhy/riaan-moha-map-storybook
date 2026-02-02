'use client';

import { StationLandmark } from '@/lib/types';
import { StatCard } from './StatCard';
import { TrainFront, Route } from 'lucide-react';

interface StationDetailsProps {
  station: StationLandmark;
}

export function StationDetails({ station }: StationDetailsProps) {
  const isPlanned = station.type === 'planned';

  return (
    <div className="animate-fade-in">
      <div className="flex items-center gap-3 mb-4">
        <span
          className="w-4 h-4 rounded-full"
          style={{ backgroundColor: isPlanned ? '#FBB931' : '#5DBB63' }}
        />
        <div>
          <h2 className="text-lg font-semibold text-white">{station.name}</h2>
          <p className="text-xs text-text-muted">
            {station.line || 'JR Line'} {isPlanned && '• Under Planning'}
          </p>
        </div>
      </div>

      {station.dailyPassengers !== null ? (
        <StatCard
          icon={<TrainFront className="w-4 h-4" />}
          title="Daily Passengers"
          value={station.dailyPassengers}
          unit="passengers/day"
          reference={station.passengerRef}
        />
      ) : (
        <div className="p-3 bg-moha-gold/10 border border-moha-gold/30 rounded-lg">
          <p className="text-xs text-text-secondary leading-relaxed">
            This station is currently under planning. It will serve the growing demand from TSMC and related semiconductor industries.
          </p>
        </div>
      )}

      {station.line && (
        <StatCard
          icon={<Route className="w-4 h-4" />}
          title="Railway Line"
          value={station.line}
        />
      )}
    </div>
  );
}
