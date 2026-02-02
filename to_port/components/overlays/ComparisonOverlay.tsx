'use client';

import { OverlayBackdrop } from './OverlayBackdrop';
import { useUIStore } from '@/store/useUIStore';
import { regions } from '@/data';
import { formatCurrency, formatNumber, formatPercent } from '@/lib/utils';

export function ComparisonOverlay() {
  const activeOverlay = useUIStore((state) => state.activeOverlay);
  const closeOverlay = useUIStore((state) => state.closeOverlay);

  if (activeOverlay !== 'comparison') return null;

  const regionList = Object.values(regions);

  return (
    <OverlayBackdrop>
      <div className="bg-bg-secondary border border-border-primary rounded-xl max-w-5xl w-full mx-4 max-h-[90vh] overflow-hidden animate-fade-in">
        {/* Header */}
        <div className="flex items-center justify-between p-5 border-b border-border-primary">
          <h2 className="text-xl font-semibold text-white flex items-center gap-2">
            <span>📊</span>
            <span>Region Comparison</span>
          </h2>
          <button
            onClick={closeOverlay}
            className="w-8 h-8 flex items-center justify-center text-text-muted hover:text-white transition-colors"
            aria-label="Close"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>

        {/* Content */}
        <div className="p-5 overflow-y-auto max-h-[calc(90vh-80px)]">
          <div className="grid grid-cols-3 gap-4">
            {regionList.map((region) => (
              <div
                key={region.id}
                className="bg-bg-tertiary border border-border-primary rounded-lg p-4"
              >
                {/* Region header */}
                <div className="flex items-center gap-2 mb-4 pb-3 border-b border-border-primary">
                  <span
                    className="w-3 h-3 rounded"
                    style={{ backgroundColor: region.color }}
                  />
                  <div>
                    <h3 className="font-semibold text-white">{region.name}</h3>
                    <p className="text-xs text-text-muted">{region.nameJp}</p>
                  </div>
                </div>

                {/* Stats */}
                <div className="space-y-3">
                  <ComparisonStat
                    label="Land Price"
                    value={formatCurrency(region.stats.realEstate.landPricePerTsubo)}
                    trend={formatPercent(region.stats.realEstate.landPriceTrendYoyPct)}
                    trendUp
                  />
                  <ComparisonStat
                    label="Traffic (5-7pm)"
                    value={`${formatNumber(region.stats.traffic.flowWeekdayEvening)}/hr`}
                    level={region.stats.traffic.level}
                  />
                  <ComparisonStat
                    label="Employment"
                    value={formatNumber(region.stats.employment.totalJobs)}
                    trend={formatPercent(region.stats.employment.growthYoyPct)}
                    trendUp
                  />
                  <ComparisonStat
                    label="Power Usage"
                    value={`${formatNumber(region.stats.power.dailyConsumptionKwh)} kWh`}
                  />
                  <ComparisonStat
                    label="Industrial %"
                    value={`${region.stats.power.industrialPct}%`}
                  />
                  <ComparisonStat
                    label="Station Traffic"
                    value={`${formatNumber(region.stats.stationTraffic.dailyCommuters)}/day`}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </OverlayBackdrop>
  );
}

interface ComparisonStatProps {
  label: string;
  value: string;
  trend?: string;
  trendUp?: boolean;
  level?: 'high' | 'medium' | 'low';
}

function ComparisonStat({ label, value, trend, trendUp, level }: ComparisonStatProps) {
  return (
    <div className="flex justify-between items-center">
      <span className="text-xs text-text-muted">{label}</span>
      <div className="text-right">
        <span className="text-sm font-mono text-white">{value}</span>
        {trend && (
          <span className={`text-xs ml-1 ${trendUp ? 'text-green-500' : 'text-red-500'}`}>
            {trend}
          </span>
        )}
        {level && (
          <span
            className={`text-xs ml-1 capitalize ${
              level === 'high' ? 'text-region-kikuyo' : level === 'medium' ? 'text-moha-gold' : 'text-region-ozu'
            }`}
          >
            ({level})
          </span>
        )}
      </div>
    </div>
  );
}
