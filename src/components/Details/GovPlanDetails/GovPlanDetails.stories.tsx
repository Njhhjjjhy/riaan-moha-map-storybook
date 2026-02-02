import type { Meta, StoryObj } from '@storybook/react';
import { GovPlanDetails } from './GovPlanDetails';

const meta: Meta<typeof GovPlanDetails> = {
  title: 'Components/Details/GovPlanDetails',
  component: GovPlanDetails,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: 'Displays government infrastructure plan information including key locations, development zones, and road corridors for the 10-Minute/20-Minute Concept.',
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
type Story = StoryObj<typeof GovPlanDetails>;

// Mock data
const mockAnchors = [
  { id: 'city-center', name: 'Kumamoto City Center', nameJp: '熊本市中心部', type: 'city-center' as const },
  { id: 'tsmc-factory', name: 'TSMC JASM Factory', nameJp: 'TSMC JASM工場', type: 'factory' as const },
  { id: 'kumamoto-airport', name: 'Kumamoto Airport', nameJp: '熊本空港', type: 'airport' as const },
];

const mockTsmcCircle = {
  id: 'tsmc-impact-zone',
  name: 'TSMC Impact Zone',
  nameJp: 'TSMC影響圏',
  color: '#E85D4C',
  description: [
    'Semiconductor manufacturing hub',
    'Major employment center for tech workers',
    'Driving regional real estate demand',
    'Infrastructure development priority area',
  ],
  ref: { url: 'https://example.com/tsmc-zone', label: 'TSMC Zone Reference' },
};

const mockAirportCircle = {
  id: 'airport-development-zone',
  name: 'Airport Development Zone',
  nameJp: '空港開発圏',
  color: '#4A90D9',
  description: [
    'Terminal expansion underway',
    'New cargo facilities planned',
    'Improved international connectivity',
    'Business district development',
  ],
  ref: { url: 'https://example.com/airport-zone', label: 'Airport Zone Reference' },
};

const mockCorridors = [
  {
    id: 'north-liaison',
    name: 'North Liaison Road',
    nameJp: '北連絡道路',
    color: '#FBB931',
    purpose: 'Connects TSMC factory area directly to highway interchange, reducing commute times and improving logistics.',
    ref: { url: 'https://example.com/north-road', label: 'North Road Reference' },
  },
  {
    id: 'airport-liaison',
    name: 'Airport Liaison Road',
    nameJp: '空港連絡道路',
    color: '#00D4FF',
    purpose: 'Direct route between airport and city center, supporting business travel and cargo movement.',
  },
  {
    id: 'middle-kyushu',
    name: 'Middle Kyushu Expressway',
    nameJp: '中九州横断道路',
    color: '#5DBB63',
    purpose: 'Regional expressway connecting Kumamoto to central Kyushu, enhancing economic connectivity.',
    ref: { url: 'https://example.com/expressway', label: 'Expressway Reference' },
  },
];

export const Default: Story = {
  args: {
    anchors: mockAnchors,
    tsmcCircle: mockTsmcCircle,
    airportCircle: mockAirportCircle,
    corridors: mockCorridors,
  },
};

export const WithoutZones: Story = {
  args: {
    anchors: mockAnchors,
    corridors: mockCorridors,
  },
  parameters: {
    docs: {
      description: {
        story: 'Government plan details showing only key locations and corridors, without development zones.',
      },
    },
  },
};

export const TsmcZoneOnly: Story = {
  args: {
    anchors: mockAnchors,
    tsmcCircle: mockTsmcCircle,
    corridors: mockCorridors,
  },
  parameters: {
    docs: {
      description: {
        story: 'Highlighting TSMC development zone without airport zone information.',
      },
    },
  },
};

export const MinimalAnchors: Story = {
  args: {
    anchors: [mockAnchors[0], mockAnchors[1]],
    corridors: [mockCorridors[0]],
  },
  parameters: {
    docs: {
      description: {
        story: 'Minimal configuration with only essential location and corridor data.',
      },
    },
  },
};

export const NoReferences: Story = {
  args: {
    anchors: mockAnchors,
    tsmcCircle: {
      ...mockTsmcCircle,
      ref: undefined,
    },
    airportCircle: {
      ...mockAirportCircle,
      ref: undefined,
    },
    corridors: mockCorridors.map(c => ({ ...c, ref: undefined })),
  },
  parameters: {
    docs: {
      description: {
        story: 'Version without any reference links.',
      },
    },
  },
};
