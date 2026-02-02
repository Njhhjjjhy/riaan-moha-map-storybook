'use client';

import { ReactNode } from 'react';
import { DataReference } from '@/lib/types';
import { ExternalLink } from 'lucide-react';

interface StatCardProps {
  icon: ReactNode;
  title: string;
  value: string | number;
  unit?: string;
  trend?: {
    value: number;
    direction: 'up' | 'down';
    label?: string;
  };
  bar?: {
    percentage: number;
    level: 'high' | 'medium' | 'low';
  };
  reference?: DataReference;
}

export function StatCard({ icon, title, value, unit, trend, bar, reference }: StatCardProps) {
  return (
    <div className="bg-bg-tertiary border border-border-primary rounded-[10px] p-3.5 mb-3">
      <div className="flex items-center gap-2 mb-2">
        <span className="w-4 h-4 text-text-muted">{icon}</span>
        <span className="text-[11px] uppercase tracking-wider text-text-muted font-medium">
          {title}
        </span>
      </div>

      <div className="flex items-baseline gap-1.5">
        <span className="text-2xl font-semibold font-mono text-white">
          {typeof value === 'number' ? value.toLocaleString() : value}
        </span>
        {unit && <span className="text-xs text-text-muted">{unit}</span>}
        {reference && (
          <a
            href={reference.url}
            target="_blank"
            rel="noopener noreferrer"
            className="ml-1 text-xs text-moha-gold hover:text-moha-gold/80 flex items-center gap-0.5 transition-colors"
            title={`Source: ${reference.label || reference.url}`}
          >
            (ref)
            <ExternalLink className="w-2.5 h-2.5" />
          </a>
        )}
      </div>

      {trend && (
        <div
          className={`mt-1.5 text-xs ${
            trend.direction === 'up' ? 'text-green-500' : 'text-red-500'
          }`}
        >
          {trend.direction === 'up' ? '+' : ''}
          {trend.value.toFixed(1)}% {trend.direction === 'up' ? '▲' : '▼'}
          {trend.label && (
            <span className="text-text-muted ml-1">{trend.label}</span>
          )}
        </div>
      )}

      {bar && (
        <div className="mt-2">
          <div className="w-full h-1.5 bg-border-primary rounded-full overflow-hidden">
            <div
              role="progressbar"
              aria-valuenow={bar.percentage}
              aria-valuemin={0}
              aria-valuemax={100}
              className={`h-full rounded-full stat-bar-${bar.level}`}
              style={{ width: `${bar.percentage}%` }}
            />
          </div>
        </div>
      )}
    </div>
  );
}
