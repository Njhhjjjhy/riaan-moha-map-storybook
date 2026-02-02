import React from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { StatCard, type StatCardProps } from './StatCard';
import { Car, Zap, TrainFront, Briefcase, Home, Users, CircleDollarSign, Cpu } from 'lucide-react';

/* ==================== Types ==================== */

type PlaygroundProps = StatCardProps;

/* ==================== Meta ==================== */

const meta: Meta<PlaygroundProps> = {
  title: 'Components/Details/StatCard',
  component: StatCard,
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
        component: 'A statistics card component for displaying key metrics with optional trend indicators, progress bars, and data source references.',
      },
    },
  },
  tags: ['autodocs'],
  argTypes: {
    icon: {
      control: false,
      description: 'Icon to display in the header',
    },
    title: {
      control: 'text',
      description: 'Title of the statistic',
    },
    value: {
      control: 'text',
      description: 'Main value to display',
    },
    unit: {
      control: 'text',
      description: 'Unit label for the value',
    },
    trend: {
      control: 'object',
      description: 'Trend indicator with value, direction, and optional label',
    },
    bar: {
      control: 'object',
      description: 'Progress bar with percentage and level',
    },
    reference: {
      control: 'object',
      description: 'Reference link to data source',
    },
  },
  args: {
    icon: <Car className="w-4 h-4" />,
    title: 'Traffic Flow',
    value: 12500,
    unit: 'vehicles/hour',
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
 * The default playground for the StatCard component.
 */
export const Playground: Story = {
  render: (args) => <StatCard {...args} />,
};

/**
 * StatCard with a trend indicator showing positive growth.
 */
export const WithTrendUp: Story = {
  args: {
    icon: <Briefcase className="w-4 h-4" />,
    title: 'Employment',
    value: 45000,
    unit: 'jobs',
    trend: {
      value: 12.5,
      direction: 'up',
      label: 'YoY',
    },
  },
};

/**
 * StatCard with a trend indicator showing decline.
 */
export const WithTrendDown: Story = {
  args: {
    icon: <Users className="w-4 h-4" />,
    title: 'Population',
    value: 32500,
    unit: 'residents',
    trend: {
      value: 2.3,
      direction: 'down',
      label: 'YoY',
    },
  },
};

/**
 * StatCard with a high-level progress bar.
 */
export const WithBarHigh: Story = {
  args: {
    icon: <Car className="w-4 h-4" />,
    title: 'Traffic Flow (5-7pm)',
    value: 15800,
    unit: 'vehicles/hour',
    bar: {
      percentage: 90,
      level: 'high',
    },
  },
};

/**
 * StatCard with a medium-level progress bar.
 */
export const WithBarMedium: Story = {
  args: {
    icon: <Zap className="w-4 h-4" />,
    title: 'Power Consumption',
    value: 45000,
    unit: 'kWh',
    bar: {
      percentage: 60,
      level: 'medium',
    },
  },
};

/**
 * StatCard with a low-level progress bar.
 */
export const WithBarLow: Story = {
  args: {
    icon: <TrainFront className="w-4 h-4" />,
    title: 'Station Capacity',
    value: 8500,
    unit: 'passengers',
    bar: {
      percentage: 30,
      level: 'low',
    },
  },
};

/**
 * StatCard with a reference link.
 */
export const WithReference: Story = {
  args: {
    icon: <Home className="w-4 h-4" />,
    title: 'Land Price',
    value: '¥850,000',
    unit: '/tsubo',
    reference: {
      url: 'https://example.com/data',
      label: 'Land Registry 2024',
    },
  },
};

/**
 * StatCard with currency value.
 */
export const CurrencyValue: Story = {
  args: {
    icon: <CircleDollarSign className="w-4 h-4" />,
    title: 'Investment',
    value: '¥8.6B',
    reference: {
      url: 'https://example.com/investment',
      label: 'TSMC Annual Report',
    },
  },
};

/**
 * StatCard with technology information.
 */
export const TechnologyInfo: Story = {
  args: {
    icon: <Cpu className="w-4 h-4" />,
    title: 'Technology',
    value: '12nm / 16nm',
    reference: {
      url: 'https://example.com/tech',
    },
  },
};

/**
 * Multiple StatCards in a list layout.
 */
export const CardList: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '0' }}>
      <StatCard
        icon={<Car className="w-4 h-4" />}
        title="Traffic Flow"
        value={12500}
        unit="vehicles/hour"
        bar={{ percentage: 75, level: 'medium' }}
      />
      <StatCard
        icon={<Briefcase className="w-4 h-4" />}
        title="Employment"
        value={45000}
        unit="jobs"
        trend={{ value: 8.2, direction: 'up', label: 'YoY' }}
      />
      <StatCard
        icon={<Home className="w-4 h-4" />}
        title="Land Price"
        value="¥850,000"
        unit="/tsubo"
        trend={{ value: 15.3, direction: 'up', label: 'YoY' }}
        reference={{ url: '#', label: 'Source' }}
      />
    </div>
  ),
};
