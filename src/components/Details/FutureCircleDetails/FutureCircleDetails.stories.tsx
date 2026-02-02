import React from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { action } from 'storybook/actions';
import { FutureCircleDetails, type FutureCircleDetailsProps } from './FutureCircleDetails';

/* ==================== Types ==================== */

type PlaygroundProps = FutureCircleDetailsProps;

/* ==================== Sample Data ==================== */

const semiConValley = {
  id: 'semi-con-valley',
  name: 'Semi-Con Valley Development Zone',
  nameJp: 'セミコンバレー開発区域',
  center: { lat: 32.8847, lng: 130.8521 },
  radiusKm: 5,
  color: '#E85D4C',
  description: [
    'Integrated semiconductor manufacturing cluster',
    'Supporting industries and supplier park',
    'Research and development facilities',
    'Workforce housing development',
    'Transportation infrastructure improvements',
  ],
  ref: {
    url: 'https://example.com/semi-con-valley',
    label: 'Kumamoto Prefecture Development Plan',
  },
};

const airportBusinessZone = {
  id: 'airport-business-zone',
  name: 'Airport Business Zone',
  nameJp: '空港ビジネスゾーン',
  center: { lat: 32.8372, lng: 130.8551 },
  radiusKm: 3,
  color: '#4A90D9',
  description: [
    'Logistics hub for semiconductor exports',
    'Business hotel and conference facilities',
    'Cargo handling expansion',
  ],
  ref: {
    url: 'https://example.com/airport-zone',
    label: 'Airport Expansion Plan',
  },
};

const techParkZone = {
  id: 'tech-park',
  name: 'Kumamoto Tech Park',
  center: { lat: 32.8650, lng: 130.8200 },
  radiusKm: 2,
  color: '#5DBB63',
  description: [
    'Startup incubation facilities',
    'University-industry collaboration center',
  ],
};

/* ==================== Meta ==================== */

const meta: Meta<PlaygroundProps> = {
  title: 'Components/Details/FutureCircleDetails',
  component: FutureCircleDetails,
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
        component: 'A details panel for displaying future development zone information including radius, coordinates, and planned developments.',
      },
    },
  },
  tags: ['autodocs'],
  argTypes: {
    circle: {
      control: 'object',
      description: 'Future circle data object',
    },
    onBack: {
      action: 'back clicked',
      description: 'Callback when back button is clicked',
    },
  },
  args: {
    circle: semiConValley,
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
 * The default playground for the FutureCircleDetails component.
 */
export const Playground: Story = {
  render: (args) => <FutureCircleDetails {...args} />,
};

/**
 * Semi-Con Valley - main semiconductor development zone.
 */
export const SemiConValley: Story = {
  args: {
    circle: semiConValley,
    onBack: action('back clicked'),
  },
};

/**
 * Airport Business Zone - logistics and business facilities.
 */
export const AirportBusinessZone: Story = {
  args: {
    circle: airportBusinessZone,
    onBack: action('back clicked'),
  },
};

/**
 * Tech Park - smaller zone without Japanese name or reference.
 */
export const TechPark: Story = {
  args: {
    circle: techParkZone,
    onBack: action('back clicked'),
  },
};

/**
 * Zone without description.
 */
export const WithoutDescription: Story = {
  args: {
    circle: {
      id: 'basic-zone',
      name: 'Basic Development Zone',
      center: { lat: 32.8500, lng: 130.8300 },
      radiusKm: 1.5,
      color: '#9B59B6',
    },
    onBack: action('back clicked'),
  },
};

/**
 * Zone without back button.
 */
export const WithoutBackButton: Story = {
  args: {
    circle: semiConValley,
  },
};
