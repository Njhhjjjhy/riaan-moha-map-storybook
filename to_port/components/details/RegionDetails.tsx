'use client';

import { Region } from '@/lib/types';
import { StatCard } from './StatCard';
import { formatCurrency } from '@/lib/utils';
import { Car, Zap, TrainFront, Briefcase, Home } from 'lucide-react';

interface RegionDetailsProps {
  region: Region;
}

export function RegionDetails({ region }: RegionDetailsProps) {
  const { stats } = region;

  return (
    <div className="animate-fade-in">
      <div className="flex items-center gap-3 mb-4">
        <span
          className="w-4 h-4 rounded"
          style={{ backgroundColor: region.color }}
        />
        <div>
          <h2 className="text-lg font-semibold text-white">{region.name}</h2>
          <p className="text-xs text-text-muted">
            {region.nameJp} • {region.type}
          </p>
        </div>
      </div>

      <StatCard
        icon={<Car className="w-4 h-4" />}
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
        icon={<Zap className="w-4 h-4" />}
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
        icon={<TrainFront className="w-4 h-4" />}
        title="Station Traffic"
        value={stats.stationTraffic.dailyCommuters}
        unit="commuters/day"
        reference={stats.stationTraffic.ref}
      />

      <StatCard
        icon={<Briefcase className="w-4 h-4" />}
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
        icon={<Home className="w-4 h-4" />}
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
