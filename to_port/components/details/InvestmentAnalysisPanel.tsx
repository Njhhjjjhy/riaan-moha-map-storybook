'use client';

import { useState } from 'react';
import {
  Calculator,
  TrendingUp,
  DollarSign,
  Zap,
  Clock,
  Home,
  Hammer,
  Receipt,
  Percent,
  ArrowRight,
  CheckCircle2,
  AlertCircle,
  Maximize2,
  PieChart,
  BarChart3,
  Target
} from 'lucide-react';
import { formatCurrency } from '@/lib/utils';
import { CollapsibleSection } from '@/components/ui/CollapsibleSection';
import { useUIStore } from '@/store/useUIStore';

interface InvestmentData {
  // Acquisition costs
  landBuilding: number;
  purchaseFeesRate: number;
  renovationCost: number;
  furnitureCost: number;
  applianceCost: number;

  // Sales projections
  salesPrice: number;
  brokerageRate: number;
  warrantyCost: number;
  otherSalesCost: number;

  // Timeline
  renovationPeriod: number;
  salesPeriod: number;

  // Tax
  taxRate: number;
}

interface InvestmentAnalysisPanelProps {
  propertyName: string;
  investmentData?: InvestmentData;
}

// Default investment data for properties without specific data
const getDefaultInvestmentData = (): InvestmentData => ({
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
});

// Metric row component
const MetricRow = ({
  label,
  value,
  subtext,
  isNegative = false,
  isHighlight = false,
}: {
  label: string;
  value: string;
  subtext?: string;
  isNegative?: boolean;
  isHighlight?: boolean;
}) => (
  <div className={`flex justify-between items-center py-2 ${isHighlight ? 'bg-slate-800/50 -mx-3 px-3 rounded' : ''}`}>
    <span className="text-xs text-text-secondary">{label}</span>
    <div className="text-right">
      <span className={`text-sm font-semibold ${
        isNegative ? 'text-red-400' : isHighlight ? 'text-emerald-400' : 'text-white'
      }`}>
        {value}
      </span>
      {subtext && <span className="text-[10px] text-text-muted block">{subtext}</span>}
    </div>
  </div>
);

// Section divider
const SectionDivider = () => (
  <div className="border-t border-slate-700/50 my-2" />
);

export function InvestmentAnalysisPanel({
  propertyName,
  investmentData
}: InvestmentAnalysisPanelProps) {
  const [scenario, setScenario] = useState<'bull' | 'bear'>('bull');
  const isInvestmentAnalysisExpanded = useUIStore((state) => state.isInvestmentAnalysisExpanded);
  const setInvestmentAnalysisExpanded = useUIStore((state) => state.setInvestmentAnalysisExpanded);
  const rightPanelMode = useUIStore((state) => state.rightPanelMode);

  const handleToggle = (isOpen: boolean) => {
    setInvestmentAnalysisExpanded(isOpen);
  };

  const isExpanded = rightPanelMode === 'expanded' && isInvestmentAnalysisExpanded;

  // Use provided data or defaults
  const baseData = investmentData || getDefaultInvestmentData();

  // Adjust data based on scenario
  const data: InvestmentData = scenario === 'bull'
    ? baseData
    : {
        ...baseData,
        salesPrice: baseData.salesPrice * 0.95, // 5% discount
        salesPeriod: 10, // Longer sales period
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

  // Annualized IRR
  const finalValue = totalInitialCapital + netProfit;
  const annualizedIRR = (Math.pow(finalValue / totalInitialCapital, 12 / totalDurationMonths) - 1) * 100;

  const fmtMoney = (val: number) => `¥${val.toLocaleString()}`;
  const fmtPercent = (val: number) => `${val.toFixed(2)}%`;

  const themeColor = scenario === 'bull' ? 'blue' : 'purple';
  const isProfitable = netProfit > 0;

  return (
    <CollapsibleSection
      title="Investment Analysis"
      icon={Calculator}
      isOpen={isInvestmentAnalysisExpanded}
      onToggle={handleToggle}
      accentColor={themeColor === 'blue' ? 'blue' : 'purple'}
      className="mb-3"
    >
      <div className={`p-3 space-y-3 ${isExpanded ? 'p-5 space-y-4' : ''}`}>
        {/* Scenario Toggle */}
        <div className={`flex gap-1 p-1 bg-slate-800/50 rounded-lg ${isExpanded ? 'p-2' : ''}`}>
          <button
            onClick={() => setScenario('bull')}
            className={`flex-1 flex items-center justify-center gap-1.5 px-2 py-1.5 rounded text-xs font-semibold transition-all ${
              isExpanded ? 'px-4 py-2.5 text-sm' : ''
            } ${
              scenario === 'bull'
                ? 'bg-blue-600 text-white shadow-md'
                : 'text-slate-400 hover:text-slate-300'
            }`}
          >
            <Zap size={isExpanded ? 16 : 12} />
            Bull ({cyclesIn24Months}x)
          </button>
          <button
            onClick={() => setScenario('bear')}
            className={`flex-1 flex items-center justify-center gap-1.5 px-2 py-1.5 rounded text-xs font-semibold transition-all ${
              isExpanded ? 'px-4 py-2.5 text-sm' : ''
            } ${
              scenario === 'bear'
                ? 'bg-purple-600 text-white shadow-md'
                : 'text-slate-400 hover:text-slate-300'
            }`}
          >
            <Clock size={isExpanded ? 16 : 12} />
            Bear ({Math.floor(24 / (data.renovationPeriod + 10))}x)
          </button>
        </div>

        {/* Key Metrics Summary - Enhanced for expanded view */}
        <div className={`rounded-lg p-3 ${isExpanded ? 'p-5' : ''} ${
          scenario === 'bull'
            ? 'bg-gradient-to-br from-blue-900/50 to-slate-800/50 border border-blue-700/30'
            : 'bg-gradient-to-br from-purple-900/50 to-slate-800/50 border border-purple-700/30'
        }`}>
          <div className="flex items-center gap-2 mb-3">
            <div className={`p-1 rounded ${scenario === 'bull' ? 'bg-blue-500/20' : 'bg-purple-500/20'}`}>
              {isProfitable ? (
                <CheckCircle2 className={`w-4 h-4 ${scenario === 'bull' ? 'text-blue-400' : 'text-purple-400'}`} />
              ) : (
                <AlertCircle className="w-4 h-4 text-red-400" />
              )}
            </div>
            <span className={`text-xs font-medium text-slate-300 ${isExpanded ? 'text-sm' : ''}`}>
              {scenario === 'bull' ? 'Optimistic Scenario' : 'Conservative Scenario'}
            </span>
          </div>

          <div className={`grid gap-3 ${isExpanded ? 'grid-cols-4 gap-4' : 'grid-cols-2'}`}>
            <div className={`${isExpanded ? 'bg-slate-800/50 rounded-lg p-4 text-center' : ''}`}>
              <div className={`text-[10px] text-slate-400 uppercase mb-0.5 ${isExpanded ? 'text-xs mb-1' : ''}`}>Net Profit</div>
              <div className={`font-bold ${isProfitable ? 'text-emerald-400' : 'text-red-400'} ${isExpanded ? 'text-2xl' : 'text-lg'}`}>
                {fmtMoney(netProfit)}
              </div>
            </div>
            <div className={`${isExpanded ? 'bg-slate-800/50 rounded-lg p-4 text-center' : ''}`}>
              <div className={`text-[10px] text-slate-400 uppercase mb-0.5 ${isExpanded ? 'text-xs mb-1' : ''}`}>ROI</div>
              <div className={`font-bold ${isProfitable ? 'text-emerald-400' : 'text-red-400'} ${isExpanded ? 'text-2xl' : 'text-lg'}`}>
                {fmtPercent(roi)}
              </div>
            </div>
            <div className={`${isExpanded ? 'bg-slate-800/50 rounded-lg p-4 text-center' : ''}`}>
              <div className={`text-[10px] text-slate-400 uppercase mb-0.5 ${isExpanded ? 'text-xs mb-1' : ''}`}>Ann. IRR</div>
              <div className={`font-bold text-white ${isExpanded ? 'text-2xl' : 'text-lg'}`}>
                {fmtPercent(annualizedIRR)}
              </div>
            </div>
            <div className={`${isExpanded ? 'bg-slate-800/50 rounded-lg p-4 text-center' : ''}`}>
              <div className={`text-[10px] text-slate-400 uppercase mb-0.5 ${isExpanded ? 'text-xs mb-1' : ''}`}>24m Profit</div>
              <div className={`font-bold text-yellow-400 ${isExpanded ? 'text-2xl' : 'text-lg'}`}>
                {fmtMoney(total24mProfit)}
              </div>
            </div>
          </div>
        </div>

        {/* Expanded View: Side by Side Layout */}
        {isExpanded ? (
          <div className="grid grid-cols-2 gap-4">
            {/* Left Column: Cost Structure & Exit Strategy */}
            <div className="space-y-4">
              {/* Cost Structure - Expanded */}
              <div className="bg-slate-900/80 rounded-lg p-4 border border-slate-700/50">
                <div className="flex items-center gap-2 mb-4">
                  <div className="p-1.5 rounded-md border text-moha-gold bg-moha-gold/20 border-moha-gold/30">
                    <Receipt className="w-5 h-5" />
                  </div>
                  <span className="text-sm font-semibold text-white">Cost Structure</span>
                </div>
                <div className="space-y-2">
                  <MetricRow label="Land & Building" value={fmtMoney(data.landBuilding)} />
                  <MetricRow label="Purchase Fees (7%)" value={fmtMoney(purchaseFees)} />
                  <SectionDivider />
                  <MetricRow label="Renovation" value={fmtMoney(data.renovationCost)} />
                  <MetricRow label="Furniture" value={fmtMoney(data.furnitureCost)} />
                  <MetricRow label="Appliances" value={fmtMoney(data.applianceCost)} />
                  <SectionDivider />
                  <MetricRow label="Total Investment" value={fmtMoney(totalInitialCapital)} isHighlight={true} />
                </div>
              </div>

              {/* Exit Strategy - Expanded */}
              <div className="bg-slate-900/80 rounded-lg p-4 border border-slate-700/50">
                <div className="flex items-center gap-2 mb-4">
                  <div className="p-1.5 rounded-md border text-emerald-400 bg-emerald-500/20 border-emerald-500/30">
                    <TrendingUp className="w-5 h-5" />
                  </div>
                  <span className="text-sm font-semibold text-white">Exit Strategy</span>
                </div>
                <div className="space-y-2">
                  <MetricRow label="Sales Price" value={fmtMoney(data.salesPrice)} />
                  <SectionDivider />
                  <MetricRow label="Brokerage (3%)" value={`-${fmtMoney(brokerageFee)}`} isNegative />
                  <MetricRow label="Warranty Cost" value={`-${fmtMoney(data.warrantyCost)}`} isNegative />
                  <MetricRow label="Other Costs" value={`-${fmtMoney(data.otherSalesCost)}`} isNegative />
                  <MetricRow label={`Tax (${(data.taxRate * 100).toFixed(0)}%)`} value={`-${fmtMoney(estimatedTax)}`} isNegative />
                  <SectionDivider />
                  <MetricRow label="Gross Profit" value={fmtMoney(grossProfit)} subtext="Before tax" />
                  <MetricRow label="Net Profit" value={fmtMoney(netProfit)} isHighlight={true} />
                </div>
              </div>
            </div>

            {/* Right Column: Timeline & Financial Summary */}
            <div className="space-y-4">
              {/* Timeline - Expanded */}
              <div className="bg-slate-900/80 rounded-lg p-4 border border-slate-700/50">
                <div className="flex items-center gap-2 mb-4">
                  <div className={`p-1.5 rounded-md border ${scenario === 'bull' ? 'text-blue-400 bg-blue-500/20 border-blue-500/30' : 'text-purple-400 bg-purple-500/20 border-purple-500/30'}`}>
                    <Clock className="w-5 h-5" />
                  </div>
                  <span className="text-sm font-semibold text-white">Timeline</span>
                </div>
                <div className="flex items-center gap-4 mb-4">
                  <div className="flex-1 bg-slate-800/50 rounded-lg p-3 text-center">
                    <div className="text-xs text-slate-400 uppercase mb-1">Renovation</div>
                    <div className="flex items-center justify-center gap-2">
                      <Hammer className="w-4 h-4 text-orange-400" />
                      <span className="text-xl font-bold text-white">{data.renovationPeriod}</span>
                      <span className="text-sm text-slate-400">mo</span>
                    </div>
                  </div>
                  <ArrowRight className="w-6 h-6 text-slate-500" />
                  <div className="flex-1 bg-slate-800/50 rounded-lg p-3 text-center">
                    <div className="text-xs text-slate-400 uppercase mb-1">Sales</div>
                    <div className="flex items-center justify-center gap-2">
                      <Home className="w-4 h-4 text-emerald-400" />
                      <span className="text-xl font-bold text-white">{data.salesPeriod}</span>
                      <span className="text-sm text-slate-400">mo</span>
                    </div>
                  </div>
                </div>
                {/* Visual Timeline Bar */}
                <div className="relative mb-4">
                  <div className="h-4 bg-slate-700 rounded-full overflow-hidden flex">
                    <div
                      className="bg-gradient-to-r from-orange-400 to-orange-500 h-full flex items-center justify-center"
                      style={{ width: `${(data.renovationPeriod / totalDurationMonths) * 100}%` }}
                    >
                      <span className="text-[10px] font-bold text-white">{data.renovationPeriod}mo</span>
                    </div>
                    <div
                      className={`h-full flex items-center justify-center ${scenario === 'bull' ? 'bg-gradient-to-r from-blue-400 to-blue-500' : 'bg-gradient-to-r from-purple-400 to-purple-500'}`}
                      style={{ width: `${(data.salesPeriod / totalDurationMonths) * 100}%` }}
                    >
                      <span className="text-[10px] font-bold text-white">{data.salesPeriod}mo</span>
                    </div>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-slate-800/30 rounded-lg p-3 text-center">
                    <div className="text-xs text-slate-400 uppercase mb-1">Total Cycle</div>
                    <div className="text-lg font-bold text-white">{totalDurationMonths} months</div>
                  </div>
                  <div className="bg-slate-800/30 rounded-lg p-3 text-center">
                    <div className="text-xs text-slate-400 uppercase mb-1">24m Cycles</div>
                    <div className="text-lg font-bold text-moha-gold">{cyclesIn24Months}x</div>
                  </div>
                </div>
              </div>

              {/* Financial Summary - Expanded */}
              <div className="bg-slate-900/80 rounded-lg p-4 border border-slate-700/50">
                <div className="flex items-center gap-2 mb-4">
                  <div className="p-1.5 rounded-md border text-emerald-400 bg-emerald-500/20 border-emerald-500/30">
                    <DollarSign className="w-5 h-5" />
                  </div>
                  <span className="text-sm font-semibold text-white">Financial Summary</span>
                </div>
                <table className="w-full text-sm">
                  <tbody className="divide-y divide-slate-700/50">
                    <tr>
                      <td className="py-2 text-slate-400">Total Outflow</td>
                      <td className="py-2 text-right font-mono text-white">{fmtMoney(totalInitialCapital)}</td>
                    </tr>
                    <tr>
                      <td className="py-2 text-slate-400">Sales Proceeds</td>
                      <td className="py-2 text-right font-mono text-white">{fmtMoney(data.salesPrice)}</td>
                    </tr>
                    <tr>
                      <td className="py-2 text-slate-400">Sales Costs</td>
                      <td className="py-2 text-right font-mono text-red-400">-{fmtMoney(totalSalesCosts)}</td>
                    </tr>
                    <tr>
                      <td className="py-2 text-slate-400">Estimated Tax</td>
                      <td className="py-2 text-right font-mono text-red-400">-{fmtMoney(estimatedTax)}</td>
                    </tr>
                    <tr className="bg-slate-800/50">
                      <td className="py-3 text-slate-200 font-semibold">Net Profit</td>
                      <td className={`py-3 text-right font-mono font-bold text-lg ${isProfitable ? 'text-emerald-400' : 'text-red-400'}`}>
                        {fmtMoney(netProfit)}
                      </td>
                    </tr>
                    <tr className="bg-yellow-900/20">
                      <td className="py-3 text-yellow-300 font-semibold">24-Month Potential</td>
                      <td className="py-3 text-right font-mono font-bold text-lg text-yellow-400">
                        {fmtMoney(total24mProfit)}
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        ) : (
          <>
            {/* Normal View: Collapsible Sections */}
            {/* Cost Structure */}
            <CollapsibleSection
              title="Cost Structure"
              icon={Receipt}
              defaultOpen={false}
              accentColor="gold"
            >
              <div className="p-3">
                <MetricRow label="Land & Building" value={fmtMoney(data.landBuilding)} />
                <MetricRow label="Purchase Fees (7%)" value={fmtMoney(purchaseFees)} />
                <SectionDivider />
                <MetricRow label="Renovation" value={fmtMoney(data.renovationCost)} />
                <MetricRow label="Furniture" value={fmtMoney(data.furnitureCost)} />
                <MetricRow label="Appliances" value={fmtMoney(data.applianceCost)} />
                <SectionDivider />
                <MetricRow
                  label="Total Investment"
                  value={fmtMoney(totalInitialCapital)}
                  isHighlight={true}
                />
              </div>
            </CollapsibleSection>

            {/* Exit Strategy */}
            <CollapsibleSection
              title="Exit Strategy"
              icon={TrendingUp}
              defaultOpen={false}
              accentColor="green"
            >
              <div className="p-3">
                <MetricRow label="Sales Price" value={fmtMoney(data.salesPrice)} />
                <SectionDivider />
                <MetricRow label="Brokerage (3%)" value={`-${fmtMoney(brokerageFee)}`} isNegative />
                <MetricRow label="Warranty Cost" value={`-${fmtMoney(data.warrantyCost)}`} isNegative />
                <MetricRow label="Other Costs" value={`-${fmtMoney(data.otherSalesCost)}`} isNegative />
                <MetricRow label={`Tax (${(data.taxRate * 100).toFixed(0)}%)`} value={`-${fmtMoney(estimatedTax)}`} isNegative />
                <SectionDivider />
                <MetricRow
                  label="Gross Profit"
                  value={fmtMoney(grossProfit)}
                  subtext="Before tax"
                />
                <MetricRow
                  label="Net Profit"
                  value={fmtMoney(netProfit)}
                  isHighlight={true}
                />
              </div>
            </CollapsibleSection>

            {/* Timeline */}
            <CollapsibleSection
              title="Timeline"
              icon={Clock}
              defaultOpen={false}
              accentColor={scenario === 'bull' ? 'blue' : 'purple'}
            >
              <div className="p-3">
                <div className="flex items-center gap-2 mb-3">
                  <div className="flex-1">
                    <div className="text-[10px] text-slate-400 uppercase mb-1">Renovation</div>
                    <div className="flex items-center gap-2">
                      <Hammer className="w-3 h-3 text-orange-400" />
                      <span className="text-sm font-semibold text-white">{data.renovationPeriod} months</span>
                    </div>
                  </div>
                  <ArrowRight className="w-4 h-4 text-slate-500" />
                  <div className="flex-1">
                    <div className="text-[10px] text-slate-400 uppercase mb-1">Sales</div>
                    <div className="flex items-center gap-2">
                      <Home className="w-3 h-3 text-emerald-400" />
                      <span className="text-sm font-semibold text-white">{data.salesPeriod} months</span>
                    </div>
                  </div>
                </div>

                {/* Visual Timeline Bar */}
                <div className="relative">
                  <div className="h-2 bg-slate-700 rounded-full overflow-hidden flex">
                    <div
                      className="bg-orange-500 h-full"
                      style={{ width: `${(data.renovationPeriod / totalDurationMonths) * 100}%` }}
                    />
                    <div
                      className={`h-full ${scenario === 'bull' ? 'bg-blue-500' : 'bg-purple-500'}`}
                      style={{ width: `${(data.salesPeriod / totalDurationMonths) * 100}%` }}
                    />
                  </div>
                  <div className="flex justify-between mt-1">
                    <span className="text-[10px] text-slate-500">0</span>
                    <span className="text-[10px] text-slate-400 font-semibold">{totalDurationMonths} mo total</span>
                  </div>
                </div>

                <SectionDivider />

                <MetricRow
                  label="Cycles in 24 months"
                  value={`${cyclesIn24Months} cycles`}
                  subtext={`${totalDurationMonths} mo/cycle`}
                />
              </div>
            </CollapsibleSection>

            {/* Financial Summary Table */}
            <div className="bg-slate-900/80 rounded-lg p-3 border border-slate-700/50">
              <div className="flex items-center gap-2 mb-3">
                <DollarSign className="w-4 h-4 text-emerald-400" />
                <span className="text-xs font-semibold text-slate-300">Financial Summary</span>
              </div>

              <table className="w-full text-xs">
                <tbody className="divide-y divide-slate-700/50">
                  <tr>
                    <td className="py-1.5 text-slate-400">Total Outflow</td>
                    <td className="py-1.5 text-right font-mono text-white">{fmtMoney(totalInitialCapital)}</td>
                  </tr>
                  <tr>
                    <td className="py-1.5 text-slate-400">Sales Proceeds</td>
                    <td className="py-1.5 text-right font-mono text-white">{fmtMoney(data.salesPrice)}</td>
                  </tr>
                  <tr>
                    <td className="py-1.5 text-slate-400">Sales Costs</td>
                    <td className="py-1.5 text-right font-mono text-red-400">-{fmtMoney(totalSalesCosts)}</td>
                  </tr>
                  <tr>
                    <td className="py-1.5 text-slate-400">Estimated Tax</td>
                    <td className="py-1.5 text-right font-mono text-red-400">-{fmtMoney(estimatedTax)}</td>
                  </tr>
                  <tr className="bg-slate-800/50">
                    <td className="py-2 text-slate-200 font-semibold">Net Profit</td>
                    <td className={`py-2 text-right font-mono font-bold ${isProfitable ? 'text-emerald-400' : 'text-red-400'}`}>
                      {fmtMoney(netProfit)}
                    </td>
                  </tr>
                  <tr className="bg-yellow-900/20">
                    <td className="py-2 text-yellow-300 font-semibold">24-Month Potential</td>
                    <td className="py-2 text-right font-mono font-bold text-yellow-400">
                      {fmtMoney(total24mProfit)}
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </>
        )}

        {/* Disclaimer */}
        <div className={`text-slate-500 text-center italic ${isExpanded ? 'text-xs' : 'text-[10px]'}`}>
          Projections are estimates. Actual results may vary.
        </div>
      </div>
    </CollapsibleSection>
  );
}
