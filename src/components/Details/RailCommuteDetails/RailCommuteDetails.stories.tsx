import type { Meta, StoryObj } from '@storybook/react';
import { RailCommuteDetails } from './RailCommuteDetails';

const meta: Meta<typeof RailCommuteDetails> = {
  title: 'Components/Details/RailCommuteDetails',
  component: RailCommuteDetails,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: 'Displays rail commute information including travel times and distances from Kumamoto Station to key destinations along the JR Hohi Main Line.',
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
type Story = StoryObj<typeof RailCommuteDetails>;

// Mock data
const mockRoutes = [
  {
    id: 'route-haramizu',
    toStation: 'haramizu' as const,
    distanceKm: 18.5,
    travelTimeMin: 25,
    color: '#4A90D9',
    ref: { url: 'https://example.com/haramizu', label: 'JR Kyushu Timetable' },
  },
  {
    id: 'route-hikarinomori',
    toStation: 'hikarinomori' as const,
    distanceKm: 14.2,
    travelTimeMin: 20,
    color: '#5DBB63',
    ref: { url: 'https://example.com/hikarinomori', label: 'JR Kyushu Timetable' },
  },
  {
    id: 'route-higo-ozu',
    toStation: 'higo-ozu' as const,
    distanceKm: 22.8,
    travelTimeMin: 35,
    color: '#E85D4C',
    ref: { url: 'https://example.com/higo-ozu', label: 'JR Kyushu Timetable' },
  },
];

export const Default: Story = {
  args: {
    originStation: 'Kumamoto Station',
    originStationJp: '熊本駅',
    lineName: 'JR Hohi Main Line',
    routes: mockRoutes,
  },
};

export const SingleRoute: Story = {
  args: {
    originStation: 'Kumamoto Station',
    originStationJp: '熊本駅',
    lineName: 'JR Hohi Main Line',
    routes: [mockRoutes[2]], // Only Higo-Ozu (TSMC area)
  },
  parameters: {
    docs: {
      description: {
        story: 'Single route display showing only the TSMC area destination.',
      },
    },
  },
};

export const WithoutReferences: Story = {
  args: {
    originStation: 'Kumamoto Station',
    originStationJp: '熊本駅',
    lineName: 'JR Hohi Main Line',
    routes: mockRoutes.map(r => ({ ...r, ref: undefined })),
  },
  parameters: {
    docs: {
      description: {
        story: 'Rail commute details without reference links.',
      },
    },
  },
};

export const CustomOrigin: Story = {
  args: {
    originStation: 'Shin-Kumamoto Station',
    originStationJp: '新熊本駅',
    lineName: 'Kyushu Shinkansen',
    routes: [
      {
        id: 'shinkansen-hakata',
        toStation: 'hakata',
        distanceKm: 118,
        travelTimeMin: 42,
        color: '#0066CC',
      },
    ],
  },
  parameters: {
    docs: {
      description: {
        story: 'Example with custom origin station and line name.',
      },
    },
  },
};

export const TwoRoutes: Story = {
  args: {
    originStation: 'Kumamoto Station',
    originStationJp: '熊本駅',
    lineName: 'JR Hohi Main Line',
    routes: [mockRoutes[1], mockRoutes[2]], // Hikarinomori and Higo-Ozu
  },
  parameters: {
    docs: {
      description: {
        story: 'Shows two key routes: closest station and TSMC area station.',
      },
    },
  },
};
