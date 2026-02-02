'use client';

import React, { forwardRef, type ReactNode } from 'react';
import { Users, CircleDollarSign, Cpu } from 'lucide-react';
import { StatCard, type DataReference } from '../StatCard';
import './FactoryDetails.css';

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

export type FactoryType = 'tsmc' | 'other';

export interface FactoryRefs {
  employees?: DataReference;
  investment?: DataReference;
  technology?: DataReference;
}

export interface FactoryDetailsProps {
  /** Factory name */
  name: string;
  /** Factory type - tsmc for semiconductor, other for technology */
  type: FactoryType;
  /** Number of employees */
  employees: number;
  /** Investment amount in yen */
  investment: number;
  /** Technology node (e.g., "12nm / 16nm") */
  technology?: string;
  /** Reference links for data sources */
  refs?: FactoryRefs;
  /** Custom icon to override default */
  icon?: ReactNode;
}

/* ==================== Component ==================== */

export const FactoryDetails = forwardRef<HTMLDivElement, FactoryDetailsProps>(
  ({ name, type, employees, investment, technology, refs, icon }, ref) => {
    const isTsmc = type === 'tsmc';
    const indicatorColor = isTsmc ? '#E85D4C' : '#4A90D9';

    return (
      <div ref={ref} className="factory-details">
        <div className="factory-details__header">
          <span
            className="factory-details__indicator"
            style={{ backgroundColor: indicatorColor }}
          />
          <div className="factory-details__title-group">
            <h2 className="factory-details__name">{name}</h2>
            <p className="factory-details__subtitle">
              {isTsmc ? 'Semiconductor Manufacturing' : 'Technology Manufacturing'}
            </p>
          </div>
        </div>

        <StatCard
          icon={icon || <Users className="stat-icon" />}
          title="Employees"
          value={employees}
          unit="workers"
          reference={refs?.employees}
        />

        <StatCard
          icon={<CircleDollarSign className="stat-icon" />}
          title="Investment"
          value={formatCurrency(investment)}
          reference={refs?.investment}
        />

        {technology && (
          <StatCard
            icon={<Cpu className="stat-icon" />}
            title="Technology"
            value={technology}
            reference={refs?.technology}
          />
        )}

        {isTsmc && (
          <div className="factory-details__callout">
            <p className="factory-details__callout-text">
              TSMC JASM is the first semiconductor fab in Japan by TSMC, representing a major investment in the Kumamoto region&apos;s semiconductor ecosystem.
            </p>
          </div>
        )}
      </div>
    );
  }
);

FactoryDetails.displayName = 'FactoryDetails';
