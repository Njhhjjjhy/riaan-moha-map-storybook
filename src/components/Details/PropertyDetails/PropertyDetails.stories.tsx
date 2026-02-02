import React from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { action } from 'storybook/actions';
import {
  PropertyDetails,
  type PropertyDetailsProps,
  type PropertyAnalysis,
  type OwnedPropertyInfo,
} from './PropertyDetails';

/* ==================== Types ==================== */

type PlaygroundProps = PropertyDetailsProps;

/* ==================== Sample Data ==================== */

const sampleAnalysis: PropertyAnalysis = {
  zone: 'growth',
  riskFlags: ['Flood zone proximity'],
  landBand: '¥800K-¥1M/tsubo',
  rentBand: '¥5K-¥7K/tsubo',
  recommendation: {
    decision: 'pursue',
    product: 'RC Apartment 3F',
  },
  proFormaDefaults: {
    landPricePerTsubo: 900000,
    far: 2.0,
    targetRentPerTsubo: 6000,
    constructionType: 'RC',
  },
};

const sampleProperty: OwnedPropertyInfo = {
  addressJp: '熊本県菊池郡菊陽町大字津久礼2456-1',
  mapcode: '123-456-789',
  lotSizeTsubo: 150,
  lotSizeSqm: 495,
  buildingSizeTsubo: 120,
  buildingSizeSqm: 396,
  layout: '3LDK',
  price: 24880000,
  acquisitionDate: '2024-03-15',
  pdfUrl: 'https://example.com/property.pdf',
};

const coreZoneAnalysis: PropertyAnalysis = {
  zone: 'core',
  riskFlags: [],
  landBand: '¥1.2M-¥1.5M/tsubo',
  rentBand: '¥8K-¥10K/tsubo',
  recommendation: {
    decision: 'pursue',
    product: 'RC Apartment 5F',
  },
  proFormaDefaults: {
    landPricePerTsubo: 1350000,
    far: 2.5,
    targetRentPerTsubo: 9000,
    constructionType: 'RC',
  },
};

const avoidZoneAnalysis: PropertyAnalysis = {
  zone: 'avoid',
  riskFlags: ['Flood zone', 'Limited access', 'Zoning restrictions'],
  landBand: '¥300K-¥500K/tsubo',
  rentBand: '¥2K-¥3K/tsubo',
  recommendation: {
    decision: 'no-go',
    product: 'N/A',
  },
  proFormaDefaults: {
    landPricePerTsubo: 400000,
    far: 1.5,
    targetRentPerTsubo: 2500,
    constructionType: 'Wooden',
  },
};

/* ==================== Meta ==================== */

const meta: Meta<PlaygroundProps> = {
  title: 'Components/Details/PropertyDetails',
  component: PropertyDetails,
  parameters: {
    layout: 'centered',
    backgrounds: {
      default: 'dark',
      values: [
        { name: 'dark', value: '#1E1F20' },
        { name: 'light', value: '#F9F9F9' },
      ],
    },
    docs: {
      description: {
        component: `
A comprehensive property details panel that displays property information, analysis, and investment metrics.

## Features
- **Status Badge**: Shows property status (Owned, Under Construction, Planning)
- **Distance to TSMC**: Shows proximity to the TSMC factory
- **Key Data**: Zone classification, land band, and rent band
- **Recommendation**: Investment decision and product recommendation
- **Pro Forma Snapshot**: Financial projections with scenario analysis
- **Returns Matrix**: Bear/Base/Bull scenario comparison
- **Investment Analysis Panel**: Detailed investment calculations
- **PDF Link**: Quick access to property documents

## Property Types
- **Owned**: Properties already acquired
- **Construction**: Properties under development
- **Planning**: Properties in the planning stage

## Zone Classification
- **Core**: Premium locations with highest returns
- **Growth**: Areas with strong appreciation potential
- **Avoid**: High-risk locations not recommended for investment
        `,
      },
    },
  },
  tags: ['autodocs'],
  argTypes: {
    name: {
      control: 'text',
      description: 'Property name',
    },
    type: {
      control: 'radio',
      options: ['owned', 'construction', 'planning'],
      description: 'Property type',
    },
    addressJp: {
      control: 'text',
      description: 'Address in Japanese',
    },
    property: {
      control: 'object',
      description: 'Owned property details',
    },
    analysis: {
      control: 'object',
      description: 'Property analysis data',
    },
    distanceToTsmc: {
      control: 'object',
      description: 'Distance to TSMC factory',
    },
    pdfUrl: {
      control: 'text',
      description: 'URL to property PDF document',
    },
    onViewPdf: {
      action: 'onViewPdf',
      description: 'Callback when PDF button is clicked',
    },
  },
  args: {
    name: 'Kikuyo Property A',
    type: 'owned',
    onViewPdf: action('onViewPdf'),
  },
  decorators: [
    (Story) => (
      <div style={{ width: '340px', padding: '16px' }}>
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<PlaygroundProps>;

/* ==================== Stories ==================== */

/**
 * The default playground for the PropertyDetails component.
 * Includes all sections: distance, key data, recommendation, pro forma, and investment analysis.
 */
export const Playground: Story = {
  render: ({ ...args }) => {
    return <PropertyDetails {...args} />;
  },
  args: {
    name: 'Kikuyo Property A',
    type: 'owned',
    property: sampleProperty,
    analysis: sampleAnalysis,
    distanceToTsmc: { km: 5.2, minutes: 12 },
  },
};

/**
 * An owned property with complete information and analysis.
 */
export const OwnedProperty: Story = {
  args: {
    name: 'Kikuyo Investment Property',
    type: 'owned',
    property: sampleProperty,
    analysis: sampleAnalysis,
    distanceToTsmc: { km: 5.2, minutes: 12 },
  },
};

/**
 * A property currently under construction.
 */
export const UnderConstruction: Story = {
  args: {
    name: 'New Development Site B',
    type: 'construction',
    addressJp: '熊本県菊池郡菊陽町大字原水123-4',
    analysis: coreZoneAnalysis,
    distanceToTsmc: { km: 3.1, minutes: 8 },
  },
};

/**
 * A property in the planning stage.
 */
export const PlanningStage: Story = {
  args: {
    name: 'Future Development C',
    type: 'planning',
    addressJp: '熊本県菊池郡菊陽町津久礼789',
    analysis: sampleAnalysis,
    distanceToTsmc: { km: 7.5, minutes: 18 },
  },
};

/**
 * A property in the core zone with premium metrics.
 */
export const CoreZone: Story = {
  args: {
    name: 'Premium Core Location',
    type: 'owned',
    property: {
      ...sampleProperty,
      price: 45000000,
    },
    analysis: coreZoneAnalysis,
    distanceToTsmc: { km: 2.0, minutes: 5 },
  },
};

/**
 * A property in the avoid zone with negative recommendation.
 */
export const AvoidZone: Story = {
  args: {
    name: 'High Risk Property',
    type: 'planning',
    addressJp: '熊本県菊池郡大津町外牧456',
    analysis: avoidZoneAnalysis,
    distanceToTsmc: { km: 15.0, minutes: 35 },
  },
};

/**
 * Property without distance information.
 */
export const WithoutDistance: Story = {
  args: {
    name: 'Remote Property',
    type: 'owned',
    property: sampleProperty,
    analysis: sampleAnalysis,
  },
};

/**
 * Property without analysis data - shows minimal information.
 */
export const WithoutAnalysis: Story = {
  args: {
    name: 'Basic Property Info',
    type: 'owned',
    property: sampleProperty,
    distanceToTsmc: { km: 8.0, minutes: 20 },
  },
};

/**
 * Property with PDF document link.
 */
export const WithPdfLink: Story = {
  args: {
    name: 'Documented Property',
    type: 'owned',
    property: sampleProperty,
    analysis: sampleAnalysis,
    distanceToTsmc: { km: 5.2, minutes: 12 },
    pdfUrl: 'https://example.com/property-report.pdf',
  },
};

/**
 * Minimal property with only required fields.
 */
export const Minimal: Story = {
  args: {
    name: 'Simple Property',
    type: 'planning',
    addressJp: '熊本県菊池郡',
  },
};
