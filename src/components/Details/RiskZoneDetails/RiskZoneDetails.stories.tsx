import type { Meta, StoryObj } from '@storybook/react';
import { useState } from 'react';
import { RiskZoneDetails, type RiskZone } from './RiskZoneDetails';

const meta: Meta<typeof RiskZoneDetails> = {
  title: 'Components/Details/RiskZoneDetails',
  component: RiskZoneDetails,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: 'Displays risk zone information for property investment areas, including flood risk and narrow road access issues with video survey capabilities.',
      },
    },
  },
  tags: ['autodocs'],
  decorators: [
    (Story) => (
      <div style={{ width: '360px', padding: '16px', backgroundColor: 'var(--color-bg-secondary)', borderRadius: '8px' }}>
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof RiskZoneDetails>;

// Mock data
const mockZones: RiskZone[] = [
  {
    id: 'flood-zone-1',
    name: 'Shirakawa River Area',
    nameJp: '白川河川域',
    riskType: 'flood',
    riskLevel: 'high',
    radiusM: 500,
    description: 'Area prone to flooding during heavy rainfall events.',
    depth: '0.5m - 3.0m',
    source: 'Kumamoto City Hazard Map',
    ref: 'https://example.com/hazard-map',
  },
  {
    id: 'narrow-road-1',
    name: 'Old Town Access Road',
    nameJp: '旧市街アクセス道路',
    riskType: 'narrow-road',
    riskLevel: 'medium',
    radiusM: 200,
    description: 'Narrow road with limited emergency vehicle access.',
    source: 'Field Survey 2024',
    ref: 'https://example.com/survey',
  },
  {
    id: 'flood-zone-2',
    name: 'Midorikawa Basin',
    nameJp: '緑川流域',
    riskType: 'flood',
    riskLevel: 'medium',
    radiusM: 800,
    description: 'Secondary flood risk area with moderate historical flooding.',
    depth: '0.3m - 1.0m',
    source: 'Prefectural Flood Records',
  },
];

// Interactive story component
function InteractiveRiskZone() {
  const [selectedZone, setSelectedZone] = useState<RiskZone | null>(null);
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <RiskZoneDetails
      zones={mockZones}
      selectedZone={selectedZone}
      onSelectZone={setSelectedZone}
      showVideo={true}
      isExpanded={isExpanded}
      onExpandClick={() => setIsExpanded(!isExpanded)}
    />
  );
}

export const Default: Story = {
  render: () => <InteractiveRiskZone />,
};

export const WithSelectedFloodZone: Story = {
  args: {
    zones: mockZones,
    selectedZone: mockZones[0],
  },
  parameters: {
    docs: {
      description: {
        story: 'Risk zones with a flood zone selected, showing depth information.',
      },
    },
  },
};

export const WithSelectedNarrowRoad: Story = {
  args: {
    zones: mockZones,
    selectedZone: mockZones[1],
    showVideo: false,
  },
  parameters: {
    docs: {
      description: {
        story: 'Risk zones with narrow road selected (video disabled for demo).',
      },
    },
  },
};

export const HighRiskOnly: Story = {
  args: {
    zones: mockZones.filter(z => z.riskLevel === 'high'),
    selectedZone: null,
  },
  parameters: {
    docs: {
      description: {
        story: 'Filtered view showing only high risk zones.',
      },
    },
  },
};

export const SingleZone: Story = {
  args: {
    zones: [mockZones[0]],
    selectedZone: mockZones[0],
  },
  parameters: {
    docs: {
      description: {
        story: 'Single risk zone display.',
      },
    },
  },
};

export const NoSelection: Story = {
  args: {
    zones: mockZones,
    selectedZone: null,
  },
  parameters: {
    docs: {
      description: {
        story: 'Risk zones list without any zone selected.',
      },
    },
  },
};

export const MixedRiskLevels: Story = {
  args: {
    zones: [
      {
        id: 'high-flood',
        name: 'High Risk Flood Zone',
        nameJp: '高リスク洪水域',
        riskType: 'flood',
        riskLevel: 'high',
        radiusM: 300,
        depth: '2.0m+',
        source: 'Emergency Services',
      },
      {
        id: 'medium-narrow',
        name: 'Medium Risk Access',
        nameJp: '中リスクアクセス',
        riskType: 'narrow-road',
        riskLevel: 'medium',
        radiusM: 150,
        source: 'City Planning',
      },
      {
        id: 'low-flood',
        name: 'Low Risk Area',
        nameJp: '低リスク地域',
        riskType: 'flood',
        riskLevel: 'low',
        radiusM: 600,
        depth: '0.1m - 0.3m',
        source: 'Historical Data',
      },
    ],
  },
  parameters: {
    docs: {
      description: {
        story: 'Mix of all risk levels to demonstrate badge styling.',
      },
    },
  },
};
