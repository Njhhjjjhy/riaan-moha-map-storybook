'use client';

import React, { forwardRef, type ReactNode } from 'react';
import { ExternalLink } from 'lucide-react';
import './StatCard.css';

/* ==================== Types ==================== */

export interface DataReference {
  /** URL to the data source */
  url: string;
  /** Label for the reference link */
  label?: string;
}

export interface StatCardTrend {
  /** Trend percentage value */
  value: number;
  /** Direction of the trend */
  direction: 'up' | 'down';
  /** Optional label for the trend */
  label?: string;
}

export interface StatCardBar {
  /** Progress percentage (0-100) */
  percentage: number;
  /** Visual level indicator */
  level: 'high' | 'medium' | 'low';
}

export interface StatCardProps {
  /** Icon to display in the header */
  icon: ReactNode;
  /** Title of the stat */
  title: string;
  /** Main value to display */
  value: string | number;
  /** Unit label for the value */
  unit?: string;
  /** Trend indicator */
  trend?: StatCardTrend;
  /** Progress bar */
  bar?: StatCardBar;
  /** Reference link to data source */
  reference?: DataReference;
}

/* ==================== Component ==================== */

export const StatCard = forwardRef<HTMLDivElement, StatCardProps>(
  ({ icon, title, value, unit, trend, bar, reference }, ref) => {
    return (
      <div ref={ref} className="stat-card">
        <div className="stat-card__header">
          <span className="stat-card__icon">{icon}</span>
          <span className="stat-card__title">{title}</span>
        </div>

        <div className="stat-card__value-row">
          <span className="stat-card__value">
            {typeof value === 'number' ? value.toLocaleString() : value}
          </span>
          {unit && <span className="stat-card__unit">{unit}</span>}
          {reference && (
            <a
              href={reference.url}
              target="_blank"
              rel="noopener noreferrer"
              className="stat-card__reference"
              title={`Source: ${reference.label || reference.url}`}
            >
              (ref)
              <ExternalLink className="stat-card__reference-icon" />
            </a>
          )}
        </div>

        {trend && (
          <div
            className={`stat-card__trend stat-card__trend--${trend.direction}`}
          >
            {trend.direction === 'up' ? '+' : ''}
            {trend.value.toFixed(1)}% {trend.direction === 'up' ? '▲' : '▼'}
            {trend.label && (
              <span className="stat-card__trend-label">{trend.label}</span>
            )}
          </div>
        )}

        {bar && (
          <div className="stat-card__bar-container">
            <div className="stat-card__bar-track">
              <div
                role="progressbar"
                aria-valuenow={bar.percentage}
                aria-valuemin={0}
                aria-valuemax={100}
                className={`stat-card__bar-fill stat-card__bar-fill--${bar.level}`}
                style={{ width: `${bar.percentage}%` }}
              />
            </div>
          </div>
        )}
      </div>
    );
  }
);

StatCard.displayName = 'StatCard';
