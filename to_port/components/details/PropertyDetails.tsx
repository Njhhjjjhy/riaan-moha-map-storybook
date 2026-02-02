'use client';

import { OwnedLandmark, ConstructionLandmark, PlanningLandmark, PropertyAnalysis } from '@/lib/types';
import { formatCurrency } from '@/lib/utils';
import { MapPin, Clock, TrendingUp, FileText, Home } from 'lucide-react';
import { InvestmentAnalysisPanel } from './InvestmentAnalysisPanel';

interface PropertyDetailsProps {
  landmark: OwnedLandmark | ConstructionLandmark | PlanningLandmark;
  distanceToTsmc?: { km: number; minutes: number };
}

// Get analysis data from landmark or provide defaults
const getPropertyAnalysis = (landmark: OwnedLandmark | ConstructionLandmark | PlanningLandmark): PropertyAnalysis | null => {
  return landmark.analysis || null;
};

export function PropertyDetails({ landmark, distanceToTsmc }: PropertyDetailsProps) {
  const analysis = getPropertyAnalysis(landmark);

  // Get status badge info based on landmark type
  const getStatusInfo = () => {
    switch (landmark.type) {
      case 'owned':
        return { label: 'Owned', color: 'bg-moha-gold text-bg-primary' };
      case 'construction':
        return { label: 'Under Construction', color: 'bg-orange-500 text-white' };
      case 'planning':
        return { label: 'Planning', color: 'bg-purple-500 text-white' };
      default:
        return { label: 'Unknown', color: 'bg-gray-500 text-white' };
    }
  };

  // Get zone badge color
  const getZoneColor = (zone: string) => {
    switch (zone) {
      case 'core':
        return 'bg-green-500/20 text-green-400 border-green-500/30';
      case 'growth':
        return 'bg-moha-gold/20 text-moha-gold border-moha-gold/30';
      case 'avoid':
        return 'bg-red-500/20 text-red-400 border-red-500/30';
      default:
        return 'bg-gray-500/20 text-gray-400 border-gray-500/30';
    }
  };

  // Get recommendation color
  const getRecommendationColor = (decision: string) => {
    const lowerDecision = decision.toLowerCase();
    if (lowerDecision === 'pursue') {
      return 'bg-green-500/20 text-green-400 border-green-500/30';
    } else if (lowerDecision === 'no-go') {
      return 'bg-red-500/20 text-red-400 border-red-500/30';
    } else {
      return 'bg-moha-gold/20 text-moha-gold border-moha-gold/30';
    }
  };

  // Parse band string to get midpoint value (e.g., "¥800K-¥1M/tsubo" -> 900000)
  const parseBandMidpoint = (band: string): number => {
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
  };

  // Calculate pro forma scenarios
  const calculateScenarios = () => {
    if (!analysis) return null;

    // Use proFormaDefaults if available, otherwise derive from bands
    const landPricePerTsubo = analysis.proFormaDefaults?.landPricePerTsubo
      ?? parseBandMidpoint(analysis.landBand);
    const far = analysis.proFormaDefaults?.far ?? 2.0; // Default FAR
    const targetRentPerTsubo = analysis.proFormaDefaults?.targetRentPerTsubo
      ?? parseBandMidpoint(analysis.rentBand);
    const constructionTypeVal = analysis.proFormaDefaults?.constructionType
      ?? (analysis.recommendation.product.includes('RC') ? 'RC' : 'Wooden');

    // Use property lot size if available, otherwise estimate
    const landSize = landmark.type === 'owned' && landmark.property
      ? landmark.property.lotSizeTsubo
      : 150; // default estimate
    const constructionCost = constructionTypeVal === 'RC' ? 1200000 : 800000;

    const calculateScenario = (costMod: number, rentMod: number) => {
      const gfa = landSize * far;
      const rentableArea = gfa * 0.85;
      const totalLandCost = landPricePerTsubo * landSize;
      const totalConstCost = constructionCost * gfa * costMod;
      const softCosts = totalConstCost * 0.10;
      const totalProjectCost = totalLandCost + totalConstCost + softCosts;

      const annualRevenue = targetRentPerTsubo * rentMod * rentableArea * 12;
      const opex = annualRevenue * 0.20;
      const noi = annualRevenue - opex;

      const yieldRate = (noi / totalProjectCost) * 100;

      // Simplified IRR proxy
      const growthFactor = costMod < 1 ? 2.5 : costMod > 1 ? -1.0 : 1.5;
      const irr = yieldRate + growthFactor;

      return {
        totalCost: totalProjectCost,
        yield: yieldRate,
        irr: irr,
      };
    };

    return {
      bear: calculateScenario(1.10, 0.90),
      base: calculateScenario(1.0, 1.0),
      bull: calculateScenario(0.95, 1.10),
    };
  };

  const scenarios = calculateScenarios();

  // Get address based on landmark type
  const getAddress = () => {
    if (landmark.type === 'owned' && landmark.property) {
      return landmark.property.addressJp;
    }
    if (landmark.type === 'construction' || landmark.type === 'planning') {
      return landmark.addressJp || 'Address not available';
    }
    return 'Address not available';
  };

  // Get PDF URL for owned properties
  const getPdfUrl = () => {
    if (landmark.type === 'owned' && landmark.property) {
      return landmark.property.pdfUrl;
    }
    return null;
  };

  const statusInfo = getStatusInfo();
  const address = getAddress();
  const pdfUrl = getPdfUrl();

  return (
    <div className="animate-fade-in">
      {/* Header */}
      <div className="mb-4">
        <div className="flex items-center gap-2 mb-2">
          <span className={`px-2 py-1 text-xs font-semibold rounded ${statusInfo.color}`}>
            {statusInfo.label}
          </span>
        </div>
        <h2 className="text-lg font-semibold text-white mb-1">{landmark.name}</h2>
        <p className="text-xs text-text-muted">{address}</p>
      </div>

      {/* Route to TSMC */}
      {distanceToTsmc && (
        <div className="bg-bg-tertiary border border-border-primary rounded-lg p-3 mb-3">
          <div className="flex items-center gap-2 mb-1">
            <MapPin className="w-4 h-4 text-text-muted" />
            <span className="text-xs text-text-muted uppercase tracking-wider font-medium">
              Distance to TSMC
            </span>
          </div>
          <div className="flex items-baseline gap-3">
            <span className="text-xl font-semibold text-white">
              {distanceToTsmc.km.toFixed(1)} km
            </span>
            <span className="text-sm text-text-secondary flex items-center gap-1">
              <Clock className="w-3 h-3" />
              {distanceToTsmc.minutes} min
            </span>
          </div>
        </div>
      )}

      {/* Key Data */}
      {analysis && (
        <div className="bg-bg-tertiary border border-border-primary rounded-lg p-3.5 mb-3">
          <h3 className="text-xs uppercase tracking-wider text-text-muted font-medium mb-3">
            Key Data
          </h3>

          {/* Zone */}
          <div className="mb-3">
            <div className="text-xs text-text-secondary mb-1">Zone</div>
            <span className={`inline-block px-2 py-1 text-xs font-semibold rounded border ${getZoneColor(analysis.zone)}`}>
              {analysis.zone.charAt(0).toUpperCase() + analysis.zone.slice(1)}
            </span>
          </div>

          {/* Land Band */}
          <div className="mb-3">
            <div className="text-xs text-text-secondary mb-1">Land Band</div>
            <div className="text-sm font-medium text-white">
              {analysis.landBand}
            </div>
          </div>

          {/* Rent Band */}
          <div>
            <div className="text-xs text-text-secondary mb-1">Rent Band</div>
            <div className="text-sm font-medium text-white">
              {analysis.rentBand}
            </div>
          </div>
        </div>
      )}

      {/* Recommendation Block */}
      {analysis && (
        <div className="bg-bg-tertiary border border-border-primary rounded-lg p-3.5 mb-3">
          <h3 className="text-xs uppercase tracking-wider text-text-muted font-medium mb-3 flex items-center gap-2">
            <TrendingUp className="w-4 h-4" />
            Recommendation
          </h3>

          <div className="mb-3">
            <div className="text-xs text-text-secondary mb-1">Decision</div>
            <span className={`inline-block px-2 py-1 text-xs font-semibold rounded border ${getRecommendationColor(analysis.recommendation.decision)}`}>
              {analysis.recommendation.decision.toUpperCase().replace('-', ' ')}
            </span>
          </div>

          <div>
            <div className="text-xs text-text-secondary mb-1">Product</div>
            <div className="text-sm font-medium text-white">{analysis.recommendation.product}</div>
          </div>
        </div>
      )}

      {/* Pro Forma Snapshot */}
      {scenarios && (
        <div className="bg-bg-tertiary border border-border-primary rounded-lg p-3.5 mb-3">
          <h3 className="text-xs uppercase tracking-wider text-text-muted font-medium mb-3 flex items-center gap-2">
            <Home className="w-4 h-4" />
            Pro Forma Snapshot
          </h3>

          {/* Total Project Cost */}
          <div className="mb-4">
            <div className="text-xs text-text-secondary mb-1">Total Project Cost</div>
            <div className="text-xl font-bold text-white mb-1">
              {formatCurrency(scenarios.base.totalCost)}
            </div>
            <div className="text-xs text-text-muted">
              Range: {formatCurrency(scenarios.bull.totalCost)} - {formatCurrency(scenarios.bear.totalCost)}
            </div>
          </div>

          {/* Net Yield */}
          <div className="mb-4">
            <div className="text-xs text-text-secondary mb-1">Net Yield</div>
            <div className="flex items-baseline gap-2">
              <span className="text-2xl font-bold text-emerald-500">{scenarios.base.yield.toFixed(2)}%</span>
            </div>
            {/* Visual Range Bar - Pretty Bar */}
            <div className="w-full bg-bg-primary h-2 rounded-full mt-3 overflow-hidden relative">
              {/* Bear section (left) */}
              <div
                className="absolute bg-rose-400/80 h-full left-0 rounded-l-full"
                style={{ width: '35%' }}
              />
              {/* Base/Bull section (right) */}
              <div
                className="absolute bg-emerald-400/80 h-full rounded-r-full"
                style={{ left: '35%', width: '65%' }}
              />
              {/* Current position marker */}
              <div
                className="absolute w-1.5 h-4 -top-1 bg-white rounded-sm shadow-md border border-slate-400"
                style={{
                  left: `${Math.min(Math.max(((scenarios.base.yield - scenarios.bear.yield) / (scenarios.bull.yield - scenarios.bear.yield)) * 100, 5), 95)}%`,
                  transform: 'translateX(-50%)'
                }}
              />
            </div>
            <div className="flex justify-between text-[10px] text-text-muted mt-1.5 font-mono">
              <span className="text-rose-400">Bear {scenarios.bear.yield.toFixed(2)}%</span>
              <span className="text-emerald-400">Bull {scenarios.bull.yield.toFixed(2)}%</span>
            </div>
          </div>

          {/* Returns Matrix Table */}
          <div className="bg-slate-900 rounded-lg p-4 shadow-lg ring-1 ring-slate-700/50">
            <div className="flex justify-between items-center mb-4 border-b border-slate-700 pb-2">
              <span className="text-sm font-medium text-slate-300 flex items-center gap-2">
                <TrendingUp className="w-4 h-4" />
                Returns Matrix
              </span>
            </div>

            <div className="grid grid-cols-4 gap-2 text-sm">
              {/* Header Row */}
              <div className="text-slate-400 font-medium text-xs self-center">Metric</div>
              <div className="text-center bg-slate-800/50 rounded py-1.5 border border-slate-700/50">
                <span className="block text-[10px] text-rose-400 uppercase font-medium">Bear</span>
              </div>
              <div className="text-center bg-slate-700 rounded py-1.5 border border-blue-500/30">
                <span className="block text-[10px] text-blue-400 uppercase font-medium">Base</span>
              </div>
              <div className="text-center bg-slate-800/50 rounded py-1.5 border border-slate-700/50">
                <span className="block text-[10px] text-emerald-400 uppercase font-medium">Bull</span>
              </div>

              {/* Net Yield Row */}
              <div className="text-slate-300 self-center text-xs">Net Yield</div>
              <div className="text-center font-mono text-rose-300">
                {scenarios.bear.yield.toFixed(2)}%
              </div>
              <div className="text-center font-mono text-white font-bold">
                {scenarios.base.yield.toFixed(2)}%
              </div>
              <div className="text-center font-mono text-emerald-300">
                {scenarios.bull.yield.toFixed(2)}%
              </div>

              {/* Est. IRR Row */}
              <div className="text-slate-300 self-center text-xs">Est. IRR</div>
              <div className="text-center font-mono text-rose-300">
                {scenarios.bear.irr.toFixed(2)}%
              </div>
              <div className="text-center font-mono text-white font-bold">
                {scenarios.base.irr.toFixed(2)}%
              </div>
              <div className="text-center font-mono text-emerald-300">
                {scenarios.bull.irr.toFixed(2)}%
              </div>

              {/* Total Cost Row */}
              <div className="text-slate-300 self-center text-xs">Total Cost</div>
              <div className="text-center font-mono text-rose-300 text-[11px]">
                {formatCurrency(scenarios.bear.totalCost)}
              </div>
              <div className="text-center font-mono text-white font-bold text-[11px]">
                {formatCurrency(scenarios.base.totalCost)}
              </div>
              <div className="text-center font-mono text-emerald-300 text-[11px]">
                {formatCurrency(scenarios.bull.totalCost)}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Investment Analysis - Collapsible Professional Panel */}
      <InvestmentAnalysisPanel
        propertyName={landmark.name}
        investmentData={
          landmark.type === 'owned' && landmark.property
            ? {
                landBuilding: landmark.property.price || 24880000,
                purchaseFeesRate: 0.07,
                renovationCost: 3000000,
                furnitureCost: 1300000,
                applianceCost: 1700000,
                salesPrice: (landmark.property.price || 24880000) * 1.4, // Estimate 40% markup
                brokerageRate: 0.03,
                warrantyCost: 1244000,
                otherSalesCost: 500000,
                renovationPeriod: 2,
                salesPeriod: 4,
                taxRate: 0.30,
              }
            : undefined
        }
      />

      {/* View PDF Button */}
      {pdfUrl && (
        <a
          href={pdfUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-2 w-full py-3 px-4 bg-moha-gold hover:bg-moha-orange text-bg-primary font-semibold rounded-lg transition-colors"
        >
          <FileText className="w-4 h-4" />
          View Property Document (PDF)
        </a>
      )}
    </div>
  );
}
