'use client';

import React, { forwardRef } from 'react';
import { MapPin, Clock, TrendingUp, FileText, Home } from 'lucide-react';
import { InvestmentAnalysisPanel, type InvestmentData } from '../InvestmentAnalysisPanel';
import './PropertyDetails.css';

/* ==================== Types ==================== */

export type PropertyType = 'owned' | 'construction' | 'planning';
export type Zone = 'core' | 'growth' | 'avoid';

export interface PropertyRecommendation {
  decision: string;
  product: string;
}

export interface ProFormaDefaults {
  landPricePerTsubo: number;
  far: number;
  targetRentPerTsubo: number;
  constructionType: string;
}

export interface PropertyAnalysis {
  zone: Zone;
  riskFlags: string[];
  landBand: string;
  rentBand: string;
  recommendation: PropertyRecommendation;
  proFormaDefaults?: ProFormaDefaults;
}

export interface OwnedPropertyInfo {
  addressJp: string;
  mapcode?: string;
  lotSizeTsubo: number;
  lotSizeSqm?: number;
  buildingSizeTsubo?: number;
  buildingSizeSqm?: number;
  layout?: string;
  price: number;
  acquisitionDate?: string;
  pdfUrl?: string;
}

export interface DistanceInfo {
  km: number;
  minutes: number;
}

export interface ScenarioResult {
  totalCost: number;
  yield: number;
  irr: number;
}

export interface Scenarios {
  bear: ScenarioResult;
  base: ScenarioResult;
  bull: ScenarioResult;
}

export interface PropertyDetailsProps {
  /** Property name */
  name: string;
  /** Property type */
  type: PropertyType;
  /** Address in Japanese */
  addressJp?: string;
  /** Property details for owned properties */
  property?: OwnedPropertyInfo;
  /** Property analysis data */
  analysis?: PropertyAnalysis;
  /** Distance to TSMC */
  distanceToTsmc?: DistanceInfo;
  /** Investment data for analysis panel */
  investmentData?: InvestmentData;
  /** URL to property PDF document */
  pdfUrl?: string;
  /** Callback when PDF button is clicked */
  onViewPdf?: (url: string) => void;
  /** Custom class name */
  className?: string;
}

/* ==================== Helper Functions ==================== */

function formatCurrency(value: number): string {
  if (value >= 100000000) {
    return `¥${(value / 100000000).toFixed(1)}億`;
  }
  if (value >= 10000) {
    return `¥${(value / 10000).toFixed(0)}万`;
  }
  return `¥${value.toLocaleString()}`;
}

function parseBandMidpoint(band: string): number {
  const matches = band.match(/¥?([\d.]+)([KM])?.*¥?([\d.]+)([KM])?/i);
  if (!matches) return 0;

  const parseValue = (num: string, unit?: string): number => {
    const val = parseFloat(num);
    if (unit?.toUpperCase() === 'M') return val * 1000000;
    if (unit?.toUpperCase() === 'K') return val * 1000;
    return val;
  };

  const low = parseValue(matches[1], matches[2]);
  const high = parseValue(matches[3], matches[4]);
  return (low + high) / 2;
}

/* ==================== Sub-Components ==================== */

interface StatusBadgeProps {
  type: PropertyType;
}

function StatusBadge({ type }: StatusBadgeProps) {
  const getStatusInfo = () => {
    switch (type) {
      case 'owned':
        return { label: 'Owned', className: 'property-details__badge--owned' };
      case 'construction':
        return { label: 'Under Construction', className: 'property-details__badge--construction' };
      case 'planning':
        return { label: 'Planning', className: 'property-details__badge--planning' };
      default:
        return { label: 'Unknown', className: 'property-details__badge--unknown' };
    }
  };

  const { label, className } = getStatusInfo();
  return <span className={`property-details__badge ${className}`}>{label}</span>;
}

interface ZoneBadgeProps {
  zone: Zone;
}

function ZoneBadge({ zone }: ZoneBadgeProps) {
  const getZoneClass = () => {
    switch (zone) {
      case 'core':
        return 'property-details__zone-badge--core';
      case 'growth':
        return 'property-details__zone-badge--growth';
      case 'avoid':
        return 'property-details__zone-badge--avoid';
      default:
        return 'property-details__zone-badge--unknown';
    }
  };

  return (
    <span className={`property-details__zone-badge ${getZoneClass()}`}>
      {zone.charAt(0).toUpperCase() + zone.slice(1)}
    </span>
  );
}

interface RecommendationBadgeProps {
  decision: string;
}

function RecommendationBadge({ decision }: RecommendationBadgeProps) {
  const getClass = () => {
    const lowerDecision = decision.toLowerCase();
    if (lowerDecision === 'pursue') {
      return 'property-details__recommendation-badge--pursue';
    } else if (lowerDecision === 'no-go') {
      return 'property-details__recommendation-badge--no-go';
    }
    return 'property-details__recommendation-badge--hold';
  };

  return (
    <span className={`property-details__recommendation-badge ${getClass()}`}>
      {decision.toUpperCase().replace('-', ' ')}
    </span>
  );
}

interface YieldBarProps {
  scenarios: Scenarios;
}

function YieldBar({ scenarios }: YieldBarProps) {
  const position = Math.min(
    Math.max(
      ((scenarios.base.yield - scenarios.bear.yield) /
        (scenarios.bull.yield - scenarios.bear.yield)) *
        100,
      5
    ),
    95
  );

  return (
    <div className="property-details__yield-bar-container">
      <div className="property-details__yield-bar">
        <div className="property-details__yield-bar-bear" style={{ width: '35%' }} />
        <div className="property-details__yield-bar-bull" style={{ left: '35%', width: '65%' }} />
        <div
          className="property-details__yield-bar-marker"
          style={{ left: `${position}%`, transform: 'translateX(-50%)' }}
        />
      </div>
      <div className="property-details__yield-labels">
        <span className="property-details__yield-label--bear">
          Bear {scenarios.bear.yield.toFixed(2)}%
        </span>
        <span className="property-details__yield-label--bull">
          Bull {scenarios.bull.yield.toFixed(2)}%
        </span>
      </div>
    </div>
  );
}

/* ==================== Main Component ==================== */

export const PropertyDetails = forwardRef<HTMLDivElement, PropertyDetailsProps>(
  (
    {
      name,
      type,
      addressJp,
      property,
      analysis,
      distanceToTsmc,
      investmentData,
      pdfUrl,
      onViewPdf,
      className = '',
    },
    ref
  ) => {
    // Get address
    const address = property?.addressJp || addressJp || 'Address not available';

    // Get PDF URL
    const documentUrl = pdfUrl || property?.pdfUrl;

    // Calculate scenarios if analysis is available
    const calculateScenarios = (): Scenarios | null => {
      if (!analysis) return null;

      const landPricePerTsubo =
        analysis.proFormaDefaults?.landPricePerTsubo ?? parseBandMidpoint(analysis.landBand);
      const far = analysis.proFormaDefaults?.far ?? 2.0;
      const targetRentPerTsubo =
        analysis.proFormaDefaults?.targetRentPerTsubo ?? parseBandMidpoint(analysis.rentBand);
      const constructionTypeVal =
        analysis.proFormaDefaults?.constructionType ??
        (analysis.recommendation.product.includes('RC') ? 'RC' : 'Wooden');

      const landSize = property?.lotSizeTsubo ?? 150;
      const constructionCost = constructionTypeVal === 'RC' ? 1200000 : 800000;

      const calculateScenario = (costMod: number, rentMod: number): ScenarioResult => {
        const gfa = landSize * far;
        const rentableArea = gfa * 0.85;
        const totalLandCost = landPricePerTsubo * landSize;
        const totalConstCost = constructionCost * gfa * costMod;
        const softCosts = totalConstCost * 0.1;
        const totalProjectCost = totalLandCost + totalConstCost + softCosts;

        const annualRevenue = targetRentPerTsubo * rentMod * rentableArea * 12;
        const opex = annualRevenue * 0.2;
        const noi = annualRevenue - opex;

        const yieldRate = (noi / totalProjectCost) * 100;
        const growthFactor = costMod < 1 ? 2.5 : costMod > 1 ? -1.0 : 1.5;
        const irr = yieldRate + growthFactor;

        return {
          totalCost: totalProjectCost,
          yield: yieldRate,
          irr: irr,
        };
      };

      return {
        bear: calculateScenario(1.1, 0.9),
        base: calculateScenario(1.0, 1.0),
        bull: calculateScenario(0.95, 1.1),
      };
    };

    const scenarios = calculateScenarios();

    // Get investment data for the panel
    const getInvestmentData = (): InvestmentData | undefined => {
      if (investmentData) return investmentData;

      if (property?.price) {
        return {
          landBuilding: property.price,
          purchaseFeesRate: 0.07,
          renovationCost: 3000000,
          furnitureCost: 1300000,
          applianceCost: 1700000,
          salesPrice: property.price * 1.4,
          brokerageRate: 0.03,
          warrantyCost: 1244000,
          otherSalesCost: 500000,
          renovationPeriod: 2,
          salesPeriod: 4,
          taxRate: 0.3,
        };
      }

      return undefined;
    };

    const handleViewPdf = () => {
      if (documentUrl && onViewPdf) {
        onViewPdf(documentUrl);
      }
    };

    return (
      <div ref={ref} className={`property-details ${className}`}>
        {/* Header */}
        <div className="property-details__header">
          <div className="property-details__badge-row">
            <StatusBadge type={type} />
          </div>
          <h2 className="property-details__title">{name}</h2>
          <p className="property-details__address">{address}</p>
        </div>

        {/* Distance to TSMC */}
        {distanceToTsmc && (
          <div className="property-details__distance-card">
            <div className="property-details__distance-header">
              <MapPin className="property-details__distance-icon" />
              <span className="property-details__distance-label">Distance to TSMC</span>
            </div>
            <div className="property-details__distance-values">
              <span className="property-details__distance-km">
                {distanceToTsmc.km.toFixed(1)} km
              </span>
              <span className="property-details__distance-time">
                <Clock className="property-details__clock-icon" />
                {distanceToTsmc.minutes} min
              </span>
            </div>
          </div>
        )}

        {/* Key Data */}
        {analysis && (
          <div className="property-details__card">
            <h3 className="property-details__card-title">Key Data</h3>

            <div className="property-details__data-row">
              <div className="property-details__data-label">Zone</div>
              <ZoneBadge zone={analysis.zone} />
            </div>

            <div className="property-details__data-row">
              <div className="property-details__data-label">Land Band</div>
              <div className="property-details__data-value">{analysis.landBand}</div>
            </div>

            <div className="property-details__data-row">
              <div className="property-details__data-label">Rent Band</div>
              <div className="property-details__data-value">{analysis.rentBand}</div>
            </div>
          </div>
        )}

        {/* Recommendation */}
        {analysis && (
          <div className="property-details__card">
            <h3 className="property-details__card-title">
              <TrendingUp className="property-details__card-icon" />
              Recommendation
            </h3>

            <div className="property-details__data-row">
              <div className="property-details__data-label">Decision</div>
              <RecommendationBadge decision={analysis.recommendation.decision} />
            </div>

            <div className="property-details__data-row">
              <div className="property-details__data-label">Product</div>
              <div className="property-details__data-value">
                {analysis.recommendation.product}
              </div>
            </div>
          </div>
        )}

        {/* Pro Forma Snapshot */}
        {scenarios && (
          <div className="property-details__card">
            <h3 className="property-details__card-title">
              <Home className="property-details__card-icon" />
              Pro Forma Snapshot
            </h3>

            {/* Total Project Cost */}
            <div className="property-details__pro-forma-section">
              <div className="property-details__data-label">Total Project Cost</div>
              <div className="property-details__pro-forma-value">
                {formatCurrency(scenarios.base.totalCost)}
              </div>
              <div className="property-details__pro-forma-range">
                Range: {formatCurrency(scenarios.bull.totalCost)} -{' '}
                {formatCurrency(scenarios.bear.totalCost)}
              </div>
            </div>

            {/* Net Yield */}
            <div className="property-details__pro-forma-section">
              <div className="property-details__data-label">Net Yield</div>
              <div className="property-details__yield-value">
                {scenarios.base.yield.toFixed(2)}%
              </div>
              <YieldBar scenarios={scenarios} />
            </div>

            {/* Returns Matrix */}
            <div className="property-details__returns-matrix">
              <div className="property-details__returns-header">
                <TrendingUp className="property-details__returns-icon" />
                Returns Matrix
              </div>

              <div className="property-details__returns-table">
                {/* Header Row */}
                <div className="property-details__returns-row property-details__returns-row--header">
                  <div className="property-details__returns-cell">Metric</div>
                  <div className="property-details__returns-cell property-details__returns-cell--bear">
                    Bear
                  </div>
                  <div className="property-details__returns-cell property-details__returns-cell--base">
                    Base
                  </div>
                  <div className="property-details__returns-cell property-details__returns-cell--bull">
                    Bull
                  </div>
                </div>

                {/* Net Yield Row */}
                <div className="property-details__returns-row">
                  <div className="property-details__returns-cell">Net Yield</div>
                  <div className="property-details__returns-cell property-details__returns-cell--bear-value">
                    {scenarios.bear.yield.toFixed(2)}%
                  </div>
                  <div className="property-details__returns-cell property-details__returns-cell--base-value">
                    {scenarios.base.yield.toFixed(2)}%
                  </div>
                  <div className="property-details__returns-cell property-details__returns-cell--bull-value">
                    {scenarios.bull.yield.toFixed(2)}%
                  </div>
                </div>

                {/* Est. IRR Row */}
                <div className="property-details__returns-row">
                  <div className="property-details__returns-cell">Est. IRR</div>
                  <div className="property-details__returns-cell property-details__returns-cell--bear-value">
                    {scenarios.bear.irr.toFixed(2)}%
                  </div>
                  <div className="property-details__returns-cell property-details__returns-cell--base-value">
                    {scenarios.base.irr.toFixed(2)}%
                  </div>
                  <div className="property-details__returns-cell property-details__returns-cell--bull-value">
                    {scenarios.bull.irr.toFixed(2)}%
                  </div>
                </div>

                {/* Total Cost Row */}
                <div className="property-details__returns-row">
                  <div className="property-details__returns-cell">Total Cost</div>
                  <div className="property-details__returns-cell property-details__returns-cell--bear-value property-details__returns-cell--small">
                    {formatCurrency(scenarios.bear.totalCost)}
                  </div>
                  <div className="property-details__returns-cell property-details__returns-cell--base-value property-details__returns-cell--small">
                    {formatCurrency(scenarios.base.totalCost)}
                  </div>
                  <div className="property-details__returns-cell property-details__returns-cell--bull-value property-details__returns-cell--small">
                    {formatCurrency(scenarios.bull.totalCost)}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Investment Analysis Panel */}
        <InvestmentAnalysisPanel
          propertyName={name}
          investmentData={getInvestmentData()}
        />

        {/* View PDF Button */}
        {documentUrl && (
          <a
            href={documentUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="property-details__pdf-button"
            onClick={onViewPdf ? (e) => { e.preventDefault(); handleViewPdf(); } : undefined}
          >
            <FileText className="property-details__pdf-icon" />
            View Property Document (PDF)
          </a>
        )}
      </div>
    );
  }
);

PropertyDetails.displayName = 'PropertyDetails';
