'use client';

import React, { forwardRef, useState } from 'react';
import {
  Calculator,
  TrendingUp,
  DollarSign,
  Zap,
  Clock,
  Home,
  Hammer,
  Receipt,
  ArrowRight,
  CheckCircle2,
  AlertCircle,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';
import './InvestmentAnalysisPanel.css';

/* ==================== Types ==================== */

export interface InvestmentData {
  landBuilding: number;
  purchaseFeesRate: number;
  renovationCost: number;
  furnitureCost: number;
  applianceCost: number;
  salesPrice: number;
  brokerageRate: number;
  warrantyCost: number;
  otherSalesCost: number;
  renovationPeriod: number;
  salesPeriod: number;
  taxRate: number;
}

export type Scenario = 'bull' | 'bear';

export interface InvestmentAnalysisPanelProps {
  /** Property name for display */
  propertyName?: string;
  /** Investment data for calculations */
  investmentData?: InvestmentData;
  /** Whether the panel is expanded */
  isExpanded?: boolean;
  /** Callback when expand state changes */
  onExpandChange?: (expanded: boolean) => void;
  /** Default scenario */
  defaultScenario?: Scenario;
  /** Whether the analysis section is open by default */
  defaultOpen?: boolean;
  /** Custom class name */
  className?: string;
}

/* ==================== Default Data ==================== */

const defaultInvestmentData: InvestmentData = {
  landBuilding: 24880000,
  purchaseFeesRate: 0.07,
  renovationCost: 3000000,
  furnitureCost: 1300000,
  applianceCost: 1700000,
  salesPrice: 42000000,
  brokerageRate: 0.03,
  warrantyCost: 1244000,
  otherSalesCost: 500000,
  renovationPeriod: 2,
  salesPeriod: 4,
  taxRate: 0.30,
};

/* ==================== Helper Functions ==================== */

function formatMoney(val: number): string {
  return `${val.toLocaleString()}`;
}

function formatPercent(val: number): string {
  return `${val.toFixed(2)}%`;
}

/* ==================== Sub-Components ==================== */

interface MetricRowProps {
  label: string;
  value: string;
  subtext?: string;
  isNegative?: boolean;
  isHighlight?: boolean;
}

function MetricRow({ label, value, subtext, isNegative = false, isHighlight = false }: MetricRowProps) {
  return (
    <div className={`investment-panel__metric-row ${isHighlight ? 'investment-panel__metric-row--highlight' : ''}`}>
      <span className="investment-panel__metric-label">{label}</span>
      <div className="investment-panel__metric-value-container">
        <span className={`investment-panel__metric-value ${isNegative ? 'investment-panel__metric-value--negative' : ''} ${isHighlight ? 'investment-panel__metric-value--highlight' : ''}`}>
          {value}
        </span>
        {subtext && <span className="investment-panel__metric-subtext">{subtext}</span>}
      </div>
    </div>
  );
}

interface CollapsibleSectionProps {
  title: string;
  icon: React.ReactNode;
  accentColor: 'gold' | 'green' | 'blue' | 'purple';
  defaultOpen?: boolean;
  children: React.ReactNode;
}

function CollapsibleSection({ title, icon, accentColor, defaultOpen = false, children }: CollapsibleSectionProps) {
  const [isOpen, setIsOpen] = useState(defaultOpen);

  return (
    <div className={`investment-panel__collapsible investment-panel__collapsible--${accentColor}`}>
      <button
        className="investment-panel__collapsible-header"
        onClick={() => setIsOpen(!isOpen)}
      >
        <div className="investment-panel__collapsible-title">
          {icon}
          <span>{title}</span>
        </div>
        {isOpen ? <ChevronUp className="investment-panel__chevron" /> : <ChevronDown className="investment-panel__chevron" />}
      </button>
      {isOpen && (
        <div className="investment-panel__collapsible-content">
          {children}
        </div>
      )}
    </div>
  );
}

/* ==================== Main Component ==================== */

export const InvestmentAnalysisPanel = forwardRef<HTMLDivElement, InvestmentAnalysisPanelProps>(
  ({
    investmentData,
    isExpanded = false,
    defaultScenario = 'bull',
    defaultOpen = false,
    className = ''
  }, ref) => {
    const [scenario, setScenario] = useState<Scenario>(defaultScenario);
    const [isPanelOpen, setIsPanelOpen] = useState(defaultOpen);

    const baseData = investmentData || defaultInvestmentData;

    // Adjust data based on scenario
    const data: InvestmentData = scenario === 'bull'
      ? baseData
      : {
          ...baseData,
          salesPrice: baseData.salesPrice * 0.95,
          salesPeriod: 10,
        };

    // Calculations
    const purchaseFees = data.landBuilding * data.purchaseFeesRate;
    const totalInitialCapital = data.landBuilding + purchaseFees + data.renovationCost + data.furnitureCost + data.applianceCost;

    const brokerageFee = data.salesPrice * data.brokerageRate;
    const totalSalesCosts = brokerageFee + data.warrantyCost + data.otherSalesCost;

    const grossProfit = data.salesPrice - totalInitialCapital - totalSalesCosts;
    const estimatedTax = Math.max(0, grossProfit * data.taxRate);
    const netProfit = grossProfit - estimatedTax;

    const roi = (netProfit / totalInitialCapital) * 100;

    const totalDurationMonths = data.renovationPeriod + data.salesPeriod;
    const cyclesIn24Months = Math.floor(24 / totalDurationMonths);
    const total24mProfit = netProfit * cyclesIn24Months;

    const finalValue = totalInitialCapital + netProfit;
    const annualizedIRR = (Math.pow(finalValue / totalInitialCapital, 12 / totalDurationMonths) - 1) * 100;

    const isProfitable = netProfit > 0;
    const bearCycles = Math.floor(24 / (data.renovationPeriod + 10));

    return (
      <div ref={ref} className={`investment-panel ${className}`}>
        <div className="investment-panel__collapsible investment-panel__collapsible--blue">
          <button
            className="investment-panel__collapsible-header"
            onClick={() => setIsPanelOpen(!isPanelOpen)}
          >
            <div className="investment-panel__collapsible-title">
              <Calculator className="investment-panel__header-icon" />
              <span>Investment analysis</span>
            </div>
            {isPanelOpen ? <ChevronUp className="investment-panel__chevron" /> : <ChevronDown className="investment-panel__chevron" />}
          </button>

          {isPanelOpen && (
            <div className={`investment-panel__content ${isExpanded ? 'investment-panel__content--expanded' : ''}`}>
              {/* Scenario Toggle */}
              <div className="investment-panel__scenario-toggle">
                <button
                  onClick={() => setScenario('bull')}
                  className={`investment-panel__scenario-btn ${scenario === 'bull' ? 'investment-panel__scenario-btn--active-blue' : ''}`}
                >
                  <Zap className="investment-panel__scenario-icon" />
                  Bull ({cyclesIn24Months}x)
                </button>
                <button
                  onClick={() => setScenario('bear')}
                  className={`investment-panel__scenario-btn ${scenario === 'bear' ? 'investment-panel__scenario-btn--active-purple' : ''}`}
                >
                  <Clock className="investment-panel__scenario-icon" />
                  Bear ({bearCycles}x)
                </button>
              </div>

              {/* Key Metrics Summary */}
              <div className={`investment-panel__summary ${scenario === 'bull' ? 'investment-panel__summary--blue' : 'investment-panel__summary--purple'}`}>
                <div className="investment-panel__summary-header">
                  <div className="investment-panel__summary-icon-container">
                    {isProfitable ? (
                      <CheckCircle2 className="investment-panel__summary-icon investment-panel__summary-icon--success" />
                    ) : (
                      <AlertCircle className="investment-panel__summary-icon investment-panel__summary-icon--error" />
                    )}
                  </div>
                  <span className="investment-panel__summary-label">
                    {scenario === 'bull' ? 'Optimistic scenario' : 'Conservative scenario'}
                  </span>
                </div>

                <div className={`investment-panel__metrics-grid ${isExpanded ? 'investment-panel__metrics-grid--4col' : ''}`}>
                  <div className={`investment-panel__metric-box ${isExpanded ? 'investment-panel__metric-box--expanded' : ''}`}>
                    <div className="investment-panel__metric-box-label">Net profit</div>
                    <div className={`investment-panel__metric-box-value ${isProfitable ? 'investment-panel__metric-box-value--success' : 'investment-panel__metric-box-value--error'}`}>
                      {formatMoney(netProfit)}
                    </div>
                  </div>
                  <div className={`investment-panel__metric-box ${isExpanded ? 'investment-panel__metric-box--expanded' : ''}`}>
                    <div className="investment-panel__metric-box-label">ROI</div>
                    <div className={`investment-panel__metric-box-value ${isProfitable ? 'investment-panel__metric-box-value--success' : 'investment-panel__metric-box-value--error'}`}>
                      {formatPercent(roi)}
                    </div>
                  </div>
                  <div className={`investment-panel__metric-box ${isExpanded ? 'investment-panel__metric-box--expanded' : ''}`}>
                    <div className="investment-panel__metric-box-label">Ann. IRR</div>
                    <div className="investment-panel__metric-box-value">
                      {formatPercent(annualizedIRR)}
                    </div>
                  </div>
                  <div className={`investment-panel__metric-box ${isExpanded ? 'investment-panel__metric-box--expanded' : ''}`}>
                    <div className="investment-panel__metric-box-label">24m profit</div>
                    <div className="investment-panel__metric-box-value investment-panel__metric-box-value--gold">
                      {formatMoney(total24mProfit)}
                    </div>
                  </div>
                </div>
              </div>

              {/* Collapsible Sections */}
              <CollapsibleSection
                title="Cost structure"
                icon={<Receipt className="investment-panel__section-icon" />}
                accentColor="gold"
              >
                <div className="investment-panel__section-content">
                  <MetricRow label="Land & building" value={formatMoney(data.landBuilding)} />
                  <MetricRow label="Purchase fees (7%)" value={formatMoney(purchaseFees)} />
                  <div className="investment-panel__divider" />
                  <MetricRow label="Renovation" value={formatMoney(data.renovationCost)} />
                  <MetricRow label="Furniture" value={formatMoney(data.furnitureCost)} />
                  <MetricRow label="Appliances" value={formatMoney(data.applianceCost)} />
                  <div className="investment-panel__divider" />
                  <MetricRow label="Total investment" value={formatMoney(totalInitialCapital)} isHighlight />
                </div>
              </CollapsibleSection>

              <CollapsibleSection
                title="Exit strategy"
                icon={<TrendingUp className="investment-panel__section-icon" />}
                accentColor="green"
              >
                <div className="investment-panel__section-content">
                  <MetricRow label="Sales price" value={formatMoney(data.salesPrice)} />
                  <div className="investment-panel__divider" />
                  <MetricRow label="Brokerage (3%)" value={`-${formatMoney(brokerageFee)}`} isNegative />
                  <MetricRow label="Warranty cost" value={`-${formatMoney(data.warrantyCost)}`} isNegative />
                  <MetricRow label="Other costs" value={`-${formatMoney(data.otherSalesCost)}`} isNegative />
                  <MetricRow label={`Tax (${(data.taxRate * 100).toFixed(0)}%)`} value={`-${formatMoney(estimatedTax)}`} isNegative />
                  <div className="investment-panel__divider" />
                  <MetricRow label="Gross profit" value={formatMoney(grossProfit)} subtext="Before tax" />
                  <MetricRow label="Net profit" value={formatMoney(netProfit)} isHighlight />
                </div>
              </CollapsibleSection>

              <CollapsibleSection
                title="Timeline"
                icon={<Clock className="investment-panel__section-icon" />}
                accentColor={scenario === 'bull' ? 'blue' : 'purple'}
              >
                <div className="investment-panel__section-content">
                  <div className="investment-panel__timeline-row">
                    <div className="investment-panel__timeline-item">
                      <div className="investment-panel__timeline-label">Renovation</div>
                      <div className="investment-panel__timeline-value">
                        <Hammer className="investment-panel__timeline-icon investment-panel__timeline-icon--orange" />
                        <span>{data.renovationPeriod} months</span>
                      </div>
                    </div>
                    <ArrowRight className="investment-panel__timeline-arrow" />
                    <div className="investment-panel__timeline-item">
                      <div className="investment-panel__timeline-label">Sales</div>
                      <div className="investment-panel__timeline-value">
                        <Home className="investment-panel__timeline-icon investment-panel__timeline-icon--green" />
                        <span>{data.salesPeriod} months</span>
                      </div>
                    </div>
                  </div>

                  {/* Timeline Bar */}
                  <div className="investment-panel__timeline-bar">
                    <div
                      className="investment-panel__timeline-bar-segment investment-panel__timeline-bar-segment--orange"
                      style={{ width: `${(data.renovationPeriod / totalDurationMonths) * 100}%` }}
                    />
                    <div
                      className={`investment-panel__timeline-bar-segment ${scenario === 'bull' ? 'investment-panel__timeline-bar-segment--blue' : 'investment-panel__timeline-bar-segment--purple'}`}
                      style={{ width: `${(data.salesPeriod / totalDurationMonths) * 100}%` }}
                    />
                  </div>
                  <div className="investment-panel__timeline-labels">
                    <span>0</span>
                    <span>{totalDurationMonths} mo total</span>
                  </div>

                  <div className="investment-panel__divider" />
                  <MetricRow
                    label="Cycles in 24 months"
                    value={`${cyclesIn24Months} cycles`}
                    subtext={`${totalDurationMonths} mo/cycle`}
                  />
                </div>
              </CollapsibleSection>

              {/* Financial Summary Table */}
              <div className="investment-panel__financial-summary">
                <div className="investment-panel__financial-header">
                  <DollarSign className="investment-panel__financial-icon" />
                  <span>Financial summary</span>
                </div>

                <table className="investment-panel__table">
                  <tbody>
                    <tr>
                      <td>Total outflow</td>
                      <td>{formatMoney(totalInitialCapital)}</td>
                    </tr>
                    <tr>
                      <td>Sales proceeds</td>
                      <td>{formatMoney(data.salesPrice)}</td>
                    </tr>
                    <tr>
                      <td>Sales costs</td>
                      <td className="investment-panel__table-negative">-{formatMoney(totalSalesCosts)}</td>
                    </tr>
                    <tr>
                      <td>Estimated tax</td>
                      <td className="investment-panel__table-negative">-{formatMoney(estimatedTax)}</td>
                    </tr>
                    <tr className="investment-panel__table-highlight">
                      <td>Net profit</td>
                      <td className={isProfitable ? 'investment-panel__table-success' : 'investment-panel__table-error'}>
                        {formatMoney(netProfit)}
                      </td>
                    </tr>
                    <tr className="investment-panel__table-gold">
                      <td>24-month potential</td>
                      <td>{formatMoney(total24mProfit)}</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              {/* Disclaimer */}
              <div className="investment-panel__disclaimer">
                Projections are estimates. Actual results may vary.
              </div>
            </div>
          )}
        </div>
      </div>
    );
  }
);

InvestmentAnalysisPanel.displayName = 'InvestmentAnalysisPanel';
