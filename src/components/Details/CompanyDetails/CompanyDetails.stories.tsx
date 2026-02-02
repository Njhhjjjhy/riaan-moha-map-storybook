import React from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { action } from 'storybook/actions';
import { CompanyDetails, type CompanyDetailsProps } from './CompanyDetails';

/* ==================== Types ==================== */

type PlaygroundProps = CompanyDetailsProps;

/* ==================== Meta ==================== */

const meta: Meta<PlaygroundProps> = {
  title: 'Components/Details/CompanyDetails',
  component: CompanyDetails,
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
        component: 'A details panel for displaying company investment information with breakdown details and source links.',
      },
    },
  },
  tags: ['autodocs'],
  argTypes: {
    name: {
      control: 'text',
      description: 'Company name',
    },
    nameJp: {
      control: 'text',
      description: 'Japanese name',
    },
    logo: {
      control: 'text',
      description: 'Company logo URL',
    },
    investmentSize: {
      control: 'text',
      description: 'Investment amount display string',
    },
    investmentDetails: {
      control: 'object',
      description: 'Investment breakdown details',
    },
    googleMapsUrl: {
      control: 'text',
      description: 'Google Maps URL',
    },
    onBack: {
      action: 'back clicked',
      description: 'Callback when back button is clicked',
    },
  },
  args: {
    name: 'Sony Semiconductor Solutions',
    nameJp: 'ソニーセミコンダクタソリューションズ',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/c/ca/Sony_logo.svg',
    investmentSize: '¥850 billion',
    investmentDetails: [
      'New fabrication facility construction',
      'Equipment and machinery investment',
      'R&D center expansion',
      'Workforce development programs',
    ],
    googleMapsUrl: 'https://maps.google.com',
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
 * The default playground for the CompanyDetails component.
 */
export const Playground: Story = {
  render: (args) => <CompanyDetails {...args} />,
};

/**
 * Company with multiple investor references.
 */
export const WithInvestorRefs: Story = {
  args: {
    name: 'TSMC Japan',
    nameJp: '台湾積体電路製造',
    logo: 'https://upload.wikimedia.org/wikipedia/en/6/63/Tsmc.svg',
    investmentSize: '¥8.6 billion',
    investmentDetails: [
      'First fab in Japan (Kikuyo)',
      '12nm/16nm node production',
      'Phase 2 expansion planned',
    ],
    googleMapsUrl: 'https://maps.google.com',
    ref: {
      url: 'https://example.com/tsmc',
      label: 'TSMC Press Release',
    },
    investorRefs: [
      {
        name: 'Sony',
        url: 'https://example.com/sony',
        label: 'Sony Investment Details',
      },
      {
        name: 'Denso',
        url: 'https://example.com/denso',
        label: 'Denso Partnership',
      },
    ],
    onBack: action('back clicked'),
  },
};

/**
 * Company without back button.
 */
export const WithoutBackButton: Story = {
  args: {
    name: 'Rohm Semiconductor',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/1/1a/Rohm_logo.svg',
    investmentSize: '¥120 billion',
    googleMapsUrl: 'https://maps.google.com',
    ref: {
      url: 'https://example.com/rohm',
      label: 'Rohm Press Release',
    },
  },
};

/**
 * Company without investment details.
 */
export const MinimalInfo: Story = {
  args: {
    name: 'Renesas Electronics',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/9/9e/Renesas_Electronics_logo.svg',
    investmentSize: '¥200 billion',
    googleMapsUrl: 'https://maps.google.com',
    onBack: action('back clicked'),
  },
};
