import React from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { FactoryDetails, type FactoryDetailsProps } from './FactoryDetails';

/* ==================== Types ==================== */

type PlaygroundProps = FactoryDetailsProps;

/* ==================== Meta ==================== */

const meta: Meta<PlaygroundProps> = {
  title: 'Components/Details/FactoryDetails',
  component: FactoryDetails,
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
        component: 'A details panel component for displaying factory information including employee count, investment amount, and technology specifications.',
      },
    },
  },
  tags: ['autodocs'],
  argTypes: {
    name: {
      control: 'text',
      description: 'Factory name',
    },
    type: {
      control: 'select',
      options: ['tsmc', 'other'],
      description: 'Factory type',
    },
    employees: {
      control: 'number',
      description: 'Number of employees',
    },
    investment: {
      control: 'number',
      description: 'Investment amount in yen',
    },
    technology: {
      control: 'text',
      description: 'Technology node',
    },
    refs: {
      control: 'object',
      description: 'Reference links for data sources',
    },
  },
  args: {
    name: 'TSMC JASM Fab 1',
    type: 'tsmc',
    employees: 1700,
    investment: 8600000000,
    technology: '12nm / 16nm',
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
 * The default playground for the FactoryDetails component.
 */
export const Playground: Story = {
  render: (args) => <FactoryDetails {...args} />,
};

/**
 * TSMC factory with all details and references.
 */
export const TSMCWithReferences: Story = {
  args: {
    name: 'TSMC JASM Fab 1',
    type: 'tsmc',
    employees: 1700,
    investment: 8600000000,
    technology: '12nm / 16nm',
    refs: {
      employees: {
        url: 'https://example.com/tsmc-employees',
        label: 'TSMC Annual Report 2024',
      },
      investment: {
        url: 'https://example.com/tsmc-investment',
        label: 'METI Press Release',
      },
      technology: {
        url: 'https://example.com/tsmc-tech',
        label: 'TSMC Technology Roadmap',
      },
    },
  },
};

/**
 * Other technology manufacturer factory.
 */
export const OtherFactory: Story = {
  args: {
    name: 'Sony Semiconductor Fab',
    type: 'other',
    employees: 2500,
    investment: 12000000000,
    technology: 'Image Sensors',
    refs: {
      employees: {
        url: 'https://example.com/sony',
        label: 'Sony Corp Report',
      },
    },
  },
};

/**
 * Factory without technology information.
 */
export const WithoutTechnology: Story = {
  args: {
    name: 'Denso Manufacturing',
    type: 'other',
    employees: 850,
    investment: 5000000000,
  },
};

/**
 * Factory with large investment amount.
 */
export const LargeInvestment: Story = {
  args: {
    name: 'Intel Fab Japan',
    type: 'other',
    employees: 3500,
    investment: 20000000000,
    technology: '7nm EUV',
  },
};
