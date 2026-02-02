import React from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { StationDetails, type StationDetailsProps } from './StationDetails';

/* ==================== Types ==================== */

type PlaygroundProps = StationDetailsProps;

/* ==================== Meta ==================== */

const meta: Meta<PlaygroundProps> = {
  title: 'Components/Details/StationDetails',
  component: StationDetails,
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
        component: 'A details panel component for displaying railway station information including passenger counts and line details.',
      },
    },
  },
  tags: ['autodocs'],
  argTypes: {
    name: {
      control: 'text',
      description: 'Station name',
    },
    type: {
      control: 'select',
      options: ['station', 'planned'],
      description: 'Station type',
    },
    dailyPassengers: {
      control: 'number',
      description: 'Daily passenger count',
    },
    line: {
      control: 'text',
      description: 'Railway line name',
    },
    passengerRef: {
      control: 'object',
      description: 'Reference for passenger data',
    },
  },
  args: {
    name: 'Higo-Ozu Station',
    type: 'station',
    dailyPassengers: 4500,
    line: 'JR Hohi Main Line',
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
 * The default playground for the StationDetails component.
 */
export const Playground: Story = {
  render: (args) => <StationDetails {...args} />,
};

/**
 * Existing station with high traffic.
 */
export const HighTrafficStation: Story = {
  args: {
    name: 'Kumamoto Station',
    type: 'station',
    dailyPassengers: 28500,
    line: 'JR Kagoshima Main Line',
    passengerRef: {
      url: 'https://example.com/kumamoto-station',
      label: 'JR Kyushu Annual Report',
    },
  },
};

/**
 * Existing station with moderate traffic.
 */
export const ModerateTrafficStation: Story = {
  args: {
    name: 'Hikarinomori Station',
    type: 'station',
    dailyPassengers: 8200,
    line: 'JR Hohi Main Line',
  },
};

/**
 * Planned station (no passenger data).
 */
export const PlannedStation: Story = {
  args: {
    name: 'New TSMC Station',
    type: 'planned',
    dailyPassengers: null,
    line: 'JR Hohi Main Line Extension',
  },
};

/**
 * Station without line information.
 */
export const WithoutLine: Story = {
  args: {
    name: 'Haramizu Station',
    type: 'station',
    dailyPassengers: 3200,
  },
};
