'use client';

import React, { forwardRef } from 'react';
import { Target, Clock, Train, TrendingUp, Users, Building2 } from 'lucide-react';
import './InvestmentAreaDetails.css';

/* ==================== Types ==================== */

export interface NearbyStation {
  name: string;
  dailyPassengers?: number;
}

export interface InvestmentHighlight {
  icon: 'trending' | 'users' | 'building';
  title: string;
  description: string;
}

export interface InvestmentAreaDetailsProps {
  /** Area name */
  name: string;
  /** Area name in Japanese */
  nameJp: string;
  /** Area description */
  description: string;
  /** Walking radius in meters */
  radiusM: number;
  /** Nearby station name */
  nearbyStation: string;
  /** Nearby station data (optional for daily passengers) */
  nearbyStationData?: NearbyStation;
  /** Investment highlights */
  highlights?: InvestmentHighlight[];
  /** Status label */
  status?: string;
  /** Status description */
  statusDescription?: string;
  /** Custom class name */
  className?: string;
}

/* ==================== Default Data ==================== */

const defaultHighlights: InvestmentHighlight[] = [
  {
    icon: 'trending',
    title: 'High growth potential',
    description: 'Strategic location near transit hub with TSMC accessibility',
  },
  {
    icon: 'users',
    title: 'Workforce demand',
    description: 'Growing demand from semiconductor industry employees',
  },
  {
    icon: 'building',
    title: 'Development opportunity',
    description: 'Potential for residential or mixed-use development',
  },
];

/* ==================== Helper Functions ==================== */

function getHighlightIcon(icon: InvestmentHighlight['icon']) {
  switch (icon) {
    case 'trending':
      return <TrendingUp className="investment-area__highlight-icon" />;
    case 'users':
      return <Users className="investment-area__highlight-icon" />;
    case 'building':
      return <Building2 className="investment-area__highlight-icon" />;
  }
}

/* ==================== Component ==================== */

export const InvestmentAreaDetails = forwardRef<HTMLDivElement, InvestmentAreaDetailsProps>(
  ({
    name,
    nameJp,
    description,
    radiusM,
    nearbyStation,
    nearbyStationData,
    highlights = defaultHighlights,
    status = 'Under evaluation',
    statusDescription = 'Seeking opportunities',
    className = ''
  }, ref) => {
    return (
      <div ref={ref} className={`investment-area ${className}`}>
        {/* Header */}
        <div className="investment-area__header">
          <div className="investment-area__icon-container">
            <Target className="investment-area__main-icon" />
          </div>
          <div className="investment-area__title-group">
            <h2 className="investment-area__title">{name}</h2>
            <p className="investment-area__subtitle">{nameJp}</p>
          </div>
        </div>

        {/* Description */}
        <div className="investment-area__description-card">
          <p className="investment-area__description">{description}</p>
        </div>

        {/* Key Info Grid */}
        <div className="investment-area__info-grid">
          <div className="investment-area__info-card">
            <div className="investment-area__info-header">
              <Clock className="investment-area__info-icon" />
              <span className="investment-area__info-label">Walk radius</span>
            </div>
            <div className="investment-area__info-value">~10 min</div>
            <div className="investment-area__info-subtext">{radiusM}m radius</div>
          </div>

          <div className="investment-area__info-card">
            <div className="investment-area__info-header">
              <Train className="investment-area__info-icon" />
              <span className="investment-area__info-label">Nearby station</span>
            </div>
            <div className="investment-area__info-value investment-area__info-value--sm">{nearbyStation}</div>
            {nearbyStationData?.dailyPassengers && (
              <div className="investment-area__info-subtext">
                {nearbyStationData.dailyPassengers.toLocaleString()} daily
              </div>
            )}
          </div>
        </div>

        {/* Investment Highlights */}
        <div className="investment-area__section">
          <h3 className="investment-area__section-title">Investment highlights</h3>
          <div className="investment-area__highlights">
            {highlights.map((highlight, index) => (
              <div key={index} className="investment-area__highlight-card">
                {getHighlightIcon(highlight.icon)}
                <div className="investment-area__highlight-content">
                  <div className="investment-area__highlight-title">{highlight.title}</div>
                  <div className="investment-area__highlight-description">{highlight.description}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Status Badge */}
        <div className="investment-area__status-card">
          <div className="investment-area__status-indicator" />
          <span className="investment-area__status-label">{status}</span>
          <span className="investment-area__status-description">{statusDescription}</span>
        </div>
      </div>
    );
  }
);

InvestmentAreaDetails.displayName = 'InvestmentAreaDetails';
