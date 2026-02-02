'use client';

import { InvestmentAreaLandmark } from '@/lib/types';
import { landmarks } from '@/data';
import { Target, MapPin, Train, Clock, TrendingUp, Users, Building2 } from 'lucide-react';

interface InvestmentAreaDetailsProps {
  landmark: InvestmentAreaLandmark;
}

export function InvestmentAreaDetails({ landmark }: InvestmentAreaDetailsProps) {
  // Find the nearby station
  const nearbyStation = landmarks.find(l => l.id === landmark.nearbyStationId);

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex items-start gap-3">
        <div className="p-2 rounded-lg bg-emerald-500/20 border border-emerald-500/30">
          <Target className="w-6 h-6 text-emerald-400" />
        </div>
        <div>
          <h2 className="text-lg font-semibold text-text-primary">{landmark.name}</h2>
          <p className="text-sm text-text-muted">{landmark.nameJp}</p>
        </div>
      </div>

      {/* Description */}
      <div className="p-4 rounded-lg bg-emerald-500/10 border border-emerald-500/20">
        <p className="text-sm text-text-secondary">{landmark.description}</p>
      </div>

      {/* Key Info */}
      <div className="grid grid-cols-2 gap-3">
        <div className="p-3 rounded-lg bg-bg-tertiary border border-border-primary">
          <div className="flex items-center gap-2 mb-1">
            <Clock className="w-4 h-4 text-emerald-400" />
            <span className="text-xs text-text-muted">Walk Radius</span>
          </div>
          <div className="text-lg font-bold text-text-primary">~10 min</div>
          <div className="text-xs text-text-muted">{landmark.radiusM}m radius</div>
        </div>

        <div className="p-3 rounded-lg bg-bg-tertiary border border-border-primary">
          <div className="flex items-center gap-2 mb-1">
            <Train className="w-4 h-4 text-emerald-400" />
            <span className="text-xs text-text-muted">Nearby Station</span>
          </div>
          <div className="text-sm font-bold text-text-primary">{landmark.nearbyStation}</div>
          {nearbyStation && nearbyStation.type === 'station' && 'dailyPassengers' in nearbyStation && nearbyStation.dailyPassengers && (
            <div className="text-xs text-text-muted">{nearbyStation.dailyPassengers.toLocaleString()} daily</div>
          )}
        </div>
      </div>

      {/* Investment Highlights */}
      <div className="space-y-2">
        <h3 className="text-xs font-semibold text-text-muted uppercase tracking-wider">
          Investment Highlights
        </h3>
        <div className="space-y-2">
          <div className="flex items-start gap-3 p-3 rounded-lg bg-bg-tertiary border border-border-primary">
            <TrendingUp className="w-4 h-4 text-emerald-400 mt-0.5" />
            <div>
              <div className="text-sm font-medium text-text-primary">High Growth Potential</div>
              <div className="text-xs text-text-muted">Strategic location near transit hub with TSMC accessibility</div>
            </div>
          </div>

          <div className="flex items-start gap-3 p-3 rounded-lg bg-bg-tertiary border border-border-primary">
            <Users className="w-4 h-4 text-emerald-400 mt-0.5" />
            <div>
              <div className="text-sm font-medium text-text-primary">Workforce Demand</div>
              <div className="text-xs text-text-muted">Growing demand from semiconductor industry employees</div>
            </div>
          </div>

          <div className="flex items-start gap-3 p-3 rounded-lg bg-bg-tertiary border border-border-primary">
            <Building2 className="w-4 h-4 text-emerald-400 mt-0.5" />
            <div>
              <div className="text-sm font-medium text-text-primary">Development Opportunity</div>
              <div className="text-xs text-text-muted">Potential for residential or mixed-use development</div>
            </div>
          </div>
        </div>
      </div>

      {/* Status Badge */}
      <div className="flex items-center gap-2 p-3 rounded-lg bg-yellow-500/10 border border-yellow-500/20">
        <div className="w-2 h-2 rounded-full bg-yellow-400 animate-pulse" />
        <span className="text-sm text-yellow-300 font-medium">Under Evaluation</span>
        <span className="text-xs text-text-muted ml-auto">Seeking opportunities</span>
      </div>
    </div>
  );
}
