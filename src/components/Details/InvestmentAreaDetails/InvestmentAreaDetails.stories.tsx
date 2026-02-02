import type { Meta, StoryObj } from '@storybook/react';
import { InvestmentAreaDetails } from './InvestmentAreaDetails';

const meta: Meta<typeof InvestmentAreaDetails> = {
  title: 'Components/Details/InvestmentAreaDetails',
  component: InvestmentAreaDetails,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: 'Displays investment area information including nearby transit, walking radius, and key investment highlights for property evaluation.',
      },
    },
  },
  tags: ['autodocs'],
  decorators: [
    (Story) => (
      <div style={{ width: '320px', padding: '16px', backgroundColor: 'var(--color-bg-secondary)', borderRadius: '8px' }}>
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof InvestmentAreaDetails>;

export const Default: Story = {
  args: {
    name: 'Hikarinomori Station Area',
    nameJp: '光の森駅周辺',
    description: 'Prime investment zone near Hikarinomori Station with excellent transit access to both Kumamoto city center and the TSMC semiconductor facility. High growth potential due to increasing workforce demand.',
    radiusM: 800,
    nearbyStation: 'Hikarinomori',
    nearbyStationData: {
      name: 'Hikarinomori Station',
      dailyPassengers: 8500,
    },
  },
};

export const WithCustomHighlights: Story = {
  args: {
    name: 'Higo-Ozu Station Area',
    nameJp: '肥後大津駅周辺',
    description: 'Strategic location directly serving the TSMC manufacturing complex. Ideal for employee housing and supporting commercial development.',
    radiusM: 1000,
    nearbyStation: 'Higo-Ozu',
    nearbyStationData: {
      name: 'Higo-Ozu Station',
      dailyPassengers: 12000,
    },
    highlights: [
      {
        icon: 'building',
        title: 'TSMC proximity',
        description: 'Direct access to semiconductor manufacturing hub',
      },
      {
        icon: 'users',
        title: 'Employee housing demand',
        description: 'Growing need for quality residential units',
      },
      {
        icon: 'trending',
        title: 'Infrastructure investment',
        description: 'Government priority area with planned improvements',
      },
    ],
  },
};

export const UnderReview: Story = {
  args: {
    name: 'Haramizu Station Area',
    nameJp: '原水駅周辺',
    description: 'Emerging investment area with moderate transit connectivity and lower land costs compared to closer station areas.',
    radiusM: 600,
    nearbyStation: 'Haramizu',
    nearbyStationData: {
      name: 'Haramizu Station',
      dailyPassengers: 3200,
    },
    status: 'Under review',
    statusDescription: 'Analyzing market data',
  },
};

export const Approved: Story = {
  args: {
    name: 'Central Kumamoto Area',
    nameJp: '熊本中心部',
    description: 'Established commercial district with stable rental yields and strong tenant demand. Ideal for income-generating investments.',
    radiusM: 500,
    nearbyStation: 'Kumamoto Station',
    nearbyStationData: {
      name: 'Kumamoto Station',
      dailyPassengers: 45000,
    },
    status: 'Approved',
    statusDescription: 'Active investment zone',
    highlights: [
      {
        icon: 'trending',
        title: 'Stable yields',
        description: 'Consistent rental income from established tenants',
      },
      {
        icon: 'building',
        title: 'Commercial demand',
        description: 'High occupancy rates in the business district',
      },
      {
        icon: 'users',
        title: 'Diverse tenants',
        description: 'Mix of retail, office, and residential',
      },
    ],
  },
};

export const WithoutStationData: Story = {
  args: {
    name: 'Rural Development Zone',
    nameJp: '郊外開発エリア',
    description: 'Greenfield development opportunity with potential for new construction projects.',
    radiusM: 1500,
    nearbyStation: 'Local Bus Stop',
    status: 'Preliminary assessment',
    statusDescription: 'Feasibility study in progress',
  },
  parameters: {
    docs: {
      description: {
        story: 'Investment area without detailed station passenger data.',
      },
    },
  },
};

export const SingleHighlight: Story = {
  args: {
    name: 'Tech Park Adjacent',
    nameJp: 'テクノパーク隣接',
    description: 'Area bordering the technology park with potential for commercial development.',
    radiusM: 400,
    nearbyStation: 'Tech Park Shuttle',
    highlights: [
      {
        icon: 'building',
        title: 'Tech sector growth',
        description: 'Expanding technology company presence driving demand',
      },
    ],
  },
  parameters: {
    docs: {
      description: {
        story: 'Minimal configuration with a single investment highlight.',
      },
    },
  },
};
