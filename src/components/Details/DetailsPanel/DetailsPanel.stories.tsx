import React from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { DetailsPanel, type DetailsPanelProps } from './DetailsPanel';

/* ==================== Types ==================== */

type PlaygroundProps = DetailsPanelProps;

/* ==================== Sample Data ==================== */

const sampleRegionData = {
  name: 'Kikuyo',
  nameJp: '菊陽町',
  traffic: {
    flowWeekdayEvening: 15000,
    unit: 'vehicles/hour',
    level: 'high' as const,
  },
  stationTraffic: {
    dailyCommuters: 8500,
    primaryStation: 'Haramizu',
  },
  employment: {
    semiconductorJobs: 2500,
    nonSemiconductorJobs: 4500,
    totalJobs: 7000,
    growthYoyPct: 12.5,
  },
  realEstate: {
    landPricePerTsubo: 850000,
    landPriceTrendYoyPct: 8.5,
    rentTrendYoyPct: 5.2,
  },
};

const sampleFactoryData = {
  name: 'TSMC Fab 1',
  type: 'tsmc' as const,
  employees: 1700,
  investment: 8600000000,
  technology: '12/16nm FinFET',
};

const sampleStationData = {
  name: 'Haramizu Station',
  nameJp: '原水駅',
  type: 'station' as const,
  line: 'JR Hohi Line',
  dailyPassengers: 3200,
};

const samplePropertyData = {
  name: 'Kikuyo Property A',
  type: 'owned' as const,
  property: {
    addressJp: '熊本県菊池郡菊陽町大字津久礼2456-1',
    lotSizeTsubo: 150,
    price: 24880000,
    pdfUrl: 'https://example.com/property.pdf',
  },
  analysis: {
    zone: 'growth' as const,
    riskFlags: [],
    landBand: '¥800K-¥1M/tsubo',
    rentBand: '¥5K-¥7K/tsubo',
    recommendation: {
      decision: 'pursue',
      product: 'RC Apartment 3F',
    },
  },
  distanceToTsmc: { km: 5.2, minutes: 12 },
};

const sampleCorridorData = {
  name: 'TSMC Access Road',
  nameJp: 'TSMC アクセス道路',
  purpose: 'Primary factory access route',
  color: '#3B82F6',
};

const sampleCompanyData = {
  name: 'Sony Semiconductor',
  nameJp: 'ソニーセミコンダクタ',
  investmentSize: '¥500B',
  investmentDetails: ['Image sensor production', 'R&D facility'],
  googleMapsUrl: 'https://maps.google.com',
};

const sampleCircleData = {
  name: 'Future Development Zone',
  nameJp: '将来開発ゾーン',
  radiusKm: 5,
  description: [
    'Planned industrial expansion area',
    'Expected completion 2027',
    'Government infrastructure support',
  ],
};

const sampleInvestmentAreaData = {
  name: 'Station Investment Area',
  nameJp: '駅周辺投資エリア',
  description: 'High-potential investment zone near transit hub',
  radiusM: 1000,
  nearbyStation: 'Haramizu',
  nearbyStationId: 'haramizu-1',
};

/* ==================== Meta ==================== */

const meta: Meta<PlaygroundProps> = {
  title: 'Components/Details/DetailsPanel',
  component: DetailsPanel,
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
An orchestrator component that displays the appropriate details view based on the active map layer and current selection.

## Purpose
The DetailsPanel serves as a routing/orchestration layer that:
- Determines which detail component to show based on the active layer and selection
- Passes the appropriate data to child components
- Provides a consistent container for all detail views

## Selection Priority
1. **Layer-specific views**: Rail commute, Gov plan overview, Risk zones
2. **Layer + Selection views**: Circle, Company, Corridor within govplan
3. **Selection-based views**: Region, Property, Factory, Station, Investment Area
4. **Default**: EmptyState when nothing is selected

## Usage
Pass the \`activeLayer\`, \`selectionType\`, and the appropriate data prop for the selection.
        `,
      },
    },
  },
  tags: ['autodocs'],
  argTypes: {
    activeLayer: {
      control: 'select',
      options: ['none', 'traffic', 'railcommute', 'power', 'employment', 'realestate', 'govplan', 'risk'],
      description: 'Active map layer',
    },
    selectionType: {
      control: 'select',
      options: ['none', 'region', 'factory', 'station', 'property', 'corridor', 'company', 'circle', 'investment-area'],
      description: 'Current selection type',
    },
  },
  args: {
    activeLayer: 'none',
    selectionType: 'none',
  },
  decorators: [
    (Story) => (
      <div style={{ width: '340px', height: '600px', overflow: 'hidden' }}>
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<PlaygroundProps>;

/* ==================== Stories ==================== */

/**
 * Default empty state when no selection is active.
 */
export const EmptyState: Story = {
  args: {
    activeLayer: 'none',
    selectionType: 'none',
  },
};

/**
 * Shows region details when a region is selected.
 */
export const RegionSelected: Story = {
  args: {
    activeLayer: 'none',
    selectionType: 'region',
    regionData: sampleRegionData,
  },
};

/**
 * Shows factory details when a factory is selected.
 */
export const FactorySelected: Story = {
  args: {
    activeLayer: 'none',
    selectionType: 'factory',
    factoryData: sampleFactoryData,
  },
};

/**
 * Shows station details when a station is selected.
 */
export const StationSelected: Story = {
  args: {
    activeLayer: 'none',
    selectionType: 'station',
    stationData: sampleStationData,
  },
};

/**
 * Shows property details when a property is selected.
 */
export const PropertySelected: Story = {
  args: {
    activeLayer: 'none',
    selectionType: 'property',
    propertyData: samplePropertyData,
  },
};

/**
 * Shows investment area details when an investment area is selected.
 */
export const InvestmentAreaSelected: Story = {
  args: {
    activeLayer: 'none',
    selectionType: 'investment-area',
    investmentAreaData: sampleInvestmentAreaData,
  },
};

/**
 * Shows rail commute layer view (layer takes precedence).
 */
export const RailCommuteLayer: Story = {
  args: {
    activeLayer: 'railcommute',
    selectionType: 'none',
  },
};

/**
 * Shows government plan overview when govplan layer is active without selection.
 */
export const GovPlanLayer: Story = {
  args: {
    activeLayer: 'govplan',
    selectionType: 'none',
  },
};

/**
 * Shows corridor details within govplan layer.
 */
export const GovPlanCorridorSelected: Story = {
  args: {
    activeLayer: 'govplan',
    selectionType: 'corridor',
    corridorData: sampleCorridorData,
  },
};

/**
 * Shows company details within govplan layer.
 */
export const GovPlanCompanySelected: Story = {
  args: {
    activeLayer: 'govplan',
    selectionType: 'company',
    companyData: sampleCompanyData,
  },
};

/**
 * Shows circle details within govplan layer.
 */
export const GovPlanCircleSelected: Story = {
  args: {
    activeLayer: 'govplan',
    selectionType: 'circle',
    circleData: sampleCircleData,
  },
};

/**
 * Shows company details within employment layer.
 */
export const EmploymentCompanySelected: Story = {
  args: {
    activeLayer: 'employment',
    selectionType: 'company',
    companyData: sampleCompanyData,
  },
};

/**
 * Shows risk zone layer view.
 */
export const RiskLayer: Story = {
  args: {
    activeLayer: 'risk',
    selectionType: 'none',
  },
};
