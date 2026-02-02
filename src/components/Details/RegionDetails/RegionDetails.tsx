'use client';

import React, { forwardRef } from 'react';
import { Car, Zap, TrainFront, Briefcase, Home } from 'lucide-react';
import { StatCard, type DataReference, type StatCardBar, type StatCardTrend } from '../StatCard';
import './RegionDetails.css';

/* ==================== Utilities ==================== */

function formatCurrency(value: number): string {
  if (value >= 1_000_000_000_000) {
    return `¥${(value / 1_000_000_000_000).toFixed(2)}T`;
  }
  if (value >= 1_000_000_000) {
    return `¥${(value / 1_000_000_000).toFixed(1)}B`;
  }
  if (value >= 1_000_000) {
    return `¥${(value / 1_000_000).toFixed(1)}M`;
  }
  return `¥${value.toLocaleString()}`;
}

/* ==================== Types ==================== */

export interface TrafficStats {
  /** Traffic flow value for weekday evening */
  flowWeekdayEvening: number;
  /** Unit label */
  unit: string;
  /** Traffic level indicator */
  level: 'high' | 'medium' | 'low';
  /** Reference link */
  ref?: DataReference;
}

export interface PowerStats {
  /** Daily power consumption in kWh */
  dailyConsumptionKwh: number;
  /** Industrial percentage */
  industrialPct: number;
  /** Reference link */
  ref?: DataReference;
}

export interface StationTrafficStats {
  /** Daily commuter count */
  dailyCommuters: number;
  /** Reference link */
  ref?: DataReference;
}

export interface EmploymentStats {
  /** Total jobs */
  totalJobs: number;
  /** Year-over-year growth percentage */
  growthYoyPct: number;
  /** Reference link */
  ref?: DataReference;
}

export interface RealEstateStats {
  /** Land price per tsubo */
  landPricePerTsubo: number;
  /** Year-over-year trend percentage */
  landPriceTrendYoyPct: number;
  /** Reference link */
  ref?: DataReference;
}

export interface RegionStats {
  traffic: TrafficStats;
  power: PowerStats;
  stationTraffic: StationTrafficStats;
  employment: EmploymentStats;
  realEstate: RealEstateStats;
}

export interface RegionDetailsProps {
  /** Region name */
  name: string;
  /** Japanese name */
  nameJp: string;
  /** Region type */
  type: string;
  /** Region color */
  color: string;
  /** Region statistics */
  stats: RegionStats;
}

/* ==================== Component ==================== */

export const RegionDetails = forwardRef<HTMLDivElement, RegionDetailsProps>(
  ({ name, nameJp, type, color, stats }, ref) => {
    return (
      <div ref={ref} className="region-details">
        <div className="region-details__header">
          <span
            className="region-details__indicator"
            style={{ backgroundColor: color }}
          />
          <div className="region-details__title-group">
            <h2 className="region-details__name">{name}</h2>
            <p className="region-details__subtitle">
              {nameJp} • {type}
            </p>
          </div>
        </div>

        <StatCard
          icon={<Car className="region-details__icon" />}
          title="Traffic Flow (5-7pm)"
          value={stats.traffic.flowWeekdayEvening}
          unit={stats.traffic.unit}
          bar={{
            percentage: stats.traffic.level === 'high' ? 90 : stats.traffic.level === 'medium' ? 60 : 30,
            level: stats.traffic.level,
          }}
          reference={stats.traffic.ref}
        />

        <StatCard
          icon={<Zap className="region-details__icon" />}
          title="Daily Power Consumption"
          value={stats.power.dailyConsumptionKwh.toLocaleString()}
          unit="kWh"
          bar={{
            percentage: Math.round((stats.power.industrialPct / 100) * 100),
            level: stats.power.industrialPct > 60 ? 'high' : 'medium',
          }}
          reference={stats.power.ref}
        />

        <StatCard
          icon={<TrainFront className="region-details__icon" />}
          title="Station Traffic"
          value={stats.stationTraffic.dailyCommuters}
          unit="commuters/day"
          reference={stats.stationTraffic.ref}
        />

        <StatCard
          icon={<Briefcase className="region-details__icon" />}
          title="Employment"
          value={stats.employment.totalJobs}
          unit="jobs"
          trend={{
            value: stats.employment.growthYoyPct,
            direction: 'up',
            label: 'YoY',
          }}
          reference={stats.employment.ref}
        />

        <StatCard
          icon={<Home className="region-details__icon" />}
          title="Land Price"
          value={formatCurrency(stats.realEstate.landPricePerTsubo)}
          unit="/tsubo"
          trend={{
            value: stats.realEstate.landPriceTrendYoyPct,
            direction: 'up',
            label: 'YoY',
          }}
          reference={stats.realEstate.ref}
        />
      </div>
    );
  }
);

RegionDetails.displayName = 'RegionDetails';
