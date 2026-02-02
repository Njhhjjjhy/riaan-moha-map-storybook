import React from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { InvestmentAnalysisPanel, type InvestmentAnalysisPanelProps, type InvestmentData } from './InvestmentAnalysisPanel';

/* ==================== Types ==================== */

type PlaygroundProps = InvestmentAnalysisPanelProps;

/* ==================== Sample Data ==================== */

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

const highValueInvestment: InvestmentData = {
  landBuilding: 85000000,
  purchaseFeesRate: 0.07,
  renovationCost: 12000000,
  furnitureCost: 5000000,
  applianceCost: 3000000,
  salesPrice: 150000000,
  brokerageRate: 0.03,
  warrantyCost: 3000000,
  otherSalesCost: 1500000,
  renovationPeriod: 4,
  salesPeriod: 6,
  taxRate: 0.30,
};

const lowMarginInvestment: InvestmentData = {
  landBuilding: 15000000,
  purchaseFeesRate: 0.07,
  renovationCost: 2000000,
  furnitureCost: 800000,
  applianceCost: 700000,
  salesPrice: 20000000,
  brokerageRate: 0.03,
  warrantyCost: 500000,
  otherSalesCost: 300000,
  renovationPeriod: 2,
  salesPeriod: 8,
  taxRate: 0.30,
};

/* ==================== Meta ==================== */

const meta: Meta<PlaygroundProps> = {
  title: 'Components/Details/InvestmentAnalysisPanel',
  component: InvestmentAnalysisPanel,
  parameters: {
    layout: 'centered',
    backgrounds: {
      default: 'dark',
      values: [
        { name: 'dark', value: '#1E1F20' },
        { name: 'light', value: '#F9F9F9' },
      ],
    },
    docs: {
      description: {
        component: `
A comprehensive investment analysis panel that displays financial projections for property investments.

## Features
- **Scenario Toggle**: Switch between bull (optimistic) and bear (conservative) scenarios
- **Key Metrics**: Net profit, ROI, annualized IRR, and 24-month potential
- **Collapsible Sections**: Cost structure, exit strategy, and timeline details
- **Financial Summary**: Complete breakdown of investment returns
- **Visual Timeline**: Progress bar showing renovation and sales periods

## Usage
The panel accepts investment data as props and calculates all financial metrics internally.
It supports both expanded and collapsed layouts.
        `,
      },
    },
  },
  tags: ['autodocs'],
  argTypes: {
    propertyName: {
      control: 'text',
      description: 'Property name for display',
    },
    investmentData: {
      control: 'object',
      description: 'Investment data for calculations',
    },
    isExpanded: {
      control: 'boolean',
      description: 'Whether the panel shows expanded layout',
    },
    defaultScenario: {
      control: 'radio',
      options: ['bull', 'bear'],
      description: 'Default scenario to display',
    },
    defaultOpen: {
      control: 'boolean',
      description: 'Whether the analysis section is open by default',
    },
    className: {
      control: 'text',
      description: 'Custom class name',
    },
  },
  args: {
    propertyName: 'Sample Property',
    defaultOpen: true,
    defaultScenario: 'bull',
    isExpanded: false,
  },
  decorators: [
    (Story) => (
      <div style={{ width: '340px', padding: '16px' }}>
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<PlaygroundProps>;

/* ==================== Stories ==================== */

/**
 * The default playground for the InvestmentAnalysisPanel component.
 * Use the controls below to explore different configurations.
 */
export const Playground: Story = {
  render: ({ ...args }) => {
    return <InvestmentAnalysisPanel {...args} />;
  },
  args: {
    investmentData: defaultInvestmentData,
  },
};

/**
 * Panel collapsed by default, requiring user interaction to expand.
 */
export const Collapsed: Story = {
  args: {
    investmentData: defaultInvestmentData,
    defaultOpen: false,
  },
};

/**
 * Bull scenario shows optimistic projections with faster sales cycles.
 */
export const BullScenario: Story = {
  args: {
    investmentData: defaultInvestmentData,
    defaultOpen: true,
    defaultScenario: 'bull',
  },
};

/**
 * Bear scenario shows conservative projections with longer sales periods.
 */
export const BearScenario: Story = {
  args: {
    investmentData: defaultInvestmentData,
    defaultOpen: true,
    defaultScenario: 'bear',
  },
};

/**
 * High value investment with larger numbers.
 */
export const HighValueInvestment: Story = {
  args: {
    propertyName: 'Luxury Apartment Complex',
    investmentData: highValueInvestment,
    defaultOpen: true,
    defaultScenario: 'bull',
  },
};

/**
 * Low margin investment showing tighter returns.
 */
export const LowMarginInvestment: Story = {
  args: {
    propertyName: 'Budget Property',
    investmentData: lowMarginInvestment,
    defaultOpen: true,
    defaultScenario: 'bull',
  },
};

/**
 * Expanded layout for wider containers.
 */
export const Expanded: Story = {
  args: {
    investmentData: defaultInvestmentData,
    defaultOpen: true,
    isExpanded: true,
  },
  decorators: [
    (Story) => (
      <div style={{ width: '600px', padding: '16px' }}>
        <Story />
      </div>
    ),
  ],
};

/**
 * Uses default investment data when none is provided.
 */
export const WithDefaultData: Story = {
  args: {
    propertyName: 'Default Property',
    defaultOpen: true,
  },
};
