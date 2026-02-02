import React from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { RegionDetails, type RegionDetailsProps } from './RegionDetails';

/* ==================== Types ==================== */

type PlaygroundProps = RegionDetailsProps;

/* ==================== Sample Data ==================== */

const kikuyoStats = {
  traffic: {
    flowWeekdayEvening: 12500,
    unit: 'vehicles/hour',
    level: 'high' as const,
    ref: { url: 'https://example.com/traffic', label: 'Traffic Survey 2024' },
  },
  power: {
    dailyConsumptionKwh: 85000,
    industrialPct: 72,
    ref: { url: 'https://example.com/power', label: 'Kyushu Electric' },
  },
  stationTraffic: {
    dailyCommuters: 15800,
    ref: { url: 'https://example.com/station', label: 'JR Kyushu' },
  },
  employment: {
    totalJobs: 45000,
    growthYoyPct: 12.5,
    ref: { url: 'https://example.com/employment', label: 'Prefecture Data' },
  },
  realEstate: {
    landPricePerTsubo: 850000,
    landPriceTrendYoyPct: 15.3,
    ref: { url: 'https://example.com/realestate', label: 'Land Registry' },
  },
};

const koshiStats = {
  traffic: {
    flowWeekdayEvening: 8200,
    unit: 'vehicles/hour',
    level: 'medium' as const,
  },
  power: {
    dailyConsumptionKwh: 62000,
    industrialPct: 55,
  },
  stationTraffic: {
    dailyCommuters: 9500,
  },
  employment: {
    totalJobs: 28000,
    growthYoyPct: 8.2,
  },
  realEstate: {
    landPricePerTsubo: 620000,
    landPriceTrendYoyPct: 10.8,
  },
};

/* ==================== Meta ==================== */

const meta: Meta<PlaygroundProps> = {
  title: 'Components/Details/RegionDetails',
  component: RegionDetails,
  parameters: {
    layout: 'centered',
    backgrounds: {
      default: 'dark',
      values: [
        { name: 'dark', value: '#1E1F20' },
      ],
    },
    docs: {
      description: {
        component: 'A comprehensive details panel for displaying regional statistics including traffic, power consumption, employment, and real estate data.',
      },
    },
  },
  tags: ['autodocs'],
  argTypes: {
    name: {
      control: 'text',
      description: 'Region name',
    },
    nameJp: {
      control: 'text',
      description: 'Japanese name',
    },
    type: {
      control: 'text',
      description: 'Region type',
    },
    color: {
      control: 'color',
      description: 'Region color',
    },
    stats: {
      control: 'object',
      description: 'Region statistics',
    },
  },
  args: {
    name: 'Kikuyo',
    nameJp: '菊陽町',
    type: 'Town',
    color: '#E85D4C',
    stats: kikuyoStats,
  },
  decorators: [
    (Story) => (
      <div style={{ width: '280px' }}>
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<PlaygroundProps>;

/* ==================== Stories ==================== */

/**
 * The default playground for the RegionDetails component.
 */
export const Playground: Story = {
  render: (args) => <RegionDetails {...args} />,
};

/**
 * Kikuyo region with high activity levels.
 */
export const Kikuyo: Story = {
  args: {
    name: 'Kikuyo',
    nameJp: '菊陽町',
    type: 'Town',
    color: '#E85D4C',
    stats: kikuyoStats,
  },
};

/**
 * Koshi region with moderate activity.
 */
export const Koshi: Story = {
  args: {
    name: 'Koshi',
    nameJp: '合志市',
    type: 'City',
    color: '#4A90D9',
    stats: koshiStats,
  },
};

/**
 * Ozu region with lower activity.
 */
export const Ozu: Story = {
  args: {
    name: 'Ozu',
    nameJp: '大津町',
    type: 'Town',
    color: '#5DBB63',
    stats: {
      traffic: {
        flowWeekdayEvening: 5400,
        unit: 'vehicles/hour',
        level: 'low' as const,
      },
      power: {
        dailyConsumptionKwh: 42000,
        industrialPct: 38,
      },
      stationTraffic: {
        dailyCommuters: 4800,
      },
      employment: {
        totalJobs: 18500,
        growthYoyPct: 5.2,
      },
      realEstate: {
        landPricePerTsubo: 480000,
        landPriceTrendYoyPct: 7.5,
      },
    },
  },
};
