import React from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { action } from 'storybook/actions';
import { CorridorDetails, type CorridorDetailsProps } from './CorridorDetails';

/* ==================== Types ==================== */

type PlaygroundProps = CorridorDetailsProps;

/* ==================== Sample Data ==================== */

const northLiaisonRoad = {
  id: 'north-liaison-road',
  name: 'North Liaison Road',
  nameJp: '北連絡道路',
  purpose: 'Key corridor connecting Kumamoto City Center to the semiconductor manufacturing hub in Kikuyo, facilitating worker commutes and logistics for TSMC/JASM operations.',
  color: '#E85D4C',
  ref: {
    url: 'https://example.com/north-liaison',
    label: 'Kumamoto Prefecture Infrastructure Plan',
  },
};

const airportLiaisonRoad = {
  id: 'airport-liaison-road',
  name: 'Airport Liaison Road',
  nameJp: '空港連絡道路',
  purpose: 'Strategic route connecting Kumamoto City to Kumamoto Airport, supporting business travel and cargo logistics for the semiconductor industry.',
  color: '#4A90D9',
  ref: {
    url: 'https://example.com/airport-liaison',
    label: 'Airport Connectivity Report',
  },
};

const middleKyushuExpressway = {
  id: 'middle-kyushu-expressway',
  name: 'Middle Kyushu Expressway',
  nameJp: '中九州自動車道',
  purpose: 'High-speed expressway linking the JASM/TSMC factory area to the broader Kyushu highway network, enabling efficient regional distribution.',
  color: '#5DBB63',
};

/* ==================== Meta ==================== */

const meta: Meta<PlaygroundProps> = {
  title: 'Components/Details/CorridorDetails',
  component: CorridorDetails,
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
        component: 'A details panel for displaying transportation corridor information including route, distance, travel time, and purpose.',
      },
    },
  },
  tags: ['autodocs'],
  argTypes: {
    corridor: {
      control: 'object',
      description: 'Corridor data object',
    },
    distance: {
      control: 'object',
      description: 'Distance and travel time information',
    },
    destinationInfo: {
      control: 'object',
      description: 'Custom origin/destination information',
    },
    onBack: {
      action: 'back clicked',
      description: 'Callback when back button is clicked',
    },
  },
  args: {
    corridor: northLiaisonRoad,
    distance: {
      km: 18.5,
      minutes: 25,
    },
    onBack: action('back clicked'),
  },
  decorators: [
    (Story) => (
      <div style={{ width: '320px', padding: '16px', backgroundColor: 'var(--color-neutral-900)', borderRadius: '8px' }}>
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<PlaygroundProps>;

/* ==================== Stories ==================== */

/**
 * The default playground for the CorridorDetails component.
 */
export const Playground: Story = {
  render: (args) => <CorridorDetails {...args} />,
};

/**
 * North Liaison Road - primary route to TSMC factory.
 */
export const NorthLiaisonRoad: Story = {
  args: {
    corridor: northLiaisonRoad,
    distance: {
      km: 18.5,
      minutes: 25,
    },
    onBack: action('back clicked'),
  },
};

/**
 * Airport Liaison Road - route to Kumamoto Airport.
 */
export const AirportLiaisonRoad: Story = {
  args: {
    corridor: airportLiaisonRoad,
    distance: {
      km: 12.3,
      minutes: 18,
    },
    onBack: action('back clicked'),
  },
};

/**
 * Middle Kyushu Expressway without reference link.
 */
export const MiddleKyushuExpressway: Story = {
  args: {
    corridor: middleKyushuExpressway,
    distance: {
      km: 8.2,
      minutes: 10,
    },
    onBack: action('back clicked'),
  },
};

/**
 * Corridor without distance information.
 */
export const WithoutDistance: Story = {
  args: {
    corridor: northLiaisonRoad,
    onBack: action('back clicked'),
  },
};

/**
 * Custom destination info override.
 */
export const CustomDestination: Story = {
  args: {
    corridor: {
      id: 'custom-route',
      name: 'Custom Industrial Route',
      nameJp: 'カスタム産業ルート',
      purpose: 'A custom industrial transportation corridor for demonstration purposes.',
      color: '#9B59B6',
    },
    distance: {
      km: 15.0,
      minutes: 20,
    },
    destinationInfo: {
      from: 'Industrial Zone A',
      to: 'Distribution Center B',
      icon: 'highway',
    },
    onBack: action('back clicked'),
  },
};

/**
 * Corridor without back button.
 */
export const WithoutBackButton: Story = {
  args: {
    corridor: northLiaisonRoad,
    distance: {
      km: 18.5,
      minutes: 25,
    },
  },
};
