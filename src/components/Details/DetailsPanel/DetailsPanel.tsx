'use client';

import React, { forwardRef } from 'react';
import { EmptyState } from '../EmptyState';
import { RegionDetails, type RegionDetailsProps } from '../RegionDetails';
import { FactoryDetails, type FactoryDetailsProps } from '../FactoryDetails';
import { StationDetails, type StationDetailsProps } from '../StationDetails';
import { RailCommuteDetails } from '../RailCommuteDetails';
import { GovPlanDetails } from '../GovPlanDetails';
import { CorridorDetails, type CorridorDetailsProps } from '../CorridorDetails';
import { CompanyDetails, type CompanyDetailsProps } from '../CompanyDetails';
import { PropertyDetails, type PropertyDetailsProps } from '../PropertyDetails';
import { RiskZoneDetails } from '../RiskZoneDetails';
import { FutureCircleDetails, type FutureCircleDetailsProps } from '../FutureCircleDetails';
import { InvestmentAreaDetails, type InvestmentAreaDetailsProps } from '../InvestmentAreaDetails';
import './DetailsPanel.css';

/* ==================== Types ==================== */

export type LayerType =
  | 'none'
  | 'traffic'
  | 'railcommute'
  | 'power'
  | 'employment'
  | 'realestate'
  | 'govplan'
  | 'risk';

export type SelectionType =
  | 'none'
  | 'region'
  | 'factory'
  | 'station'
  | 'property'
  | 'corridor'
  | 'company'
  | 'circle'
  | 'investment-area';

export interface DetailsPanelProps {
  /** Active map layer */
  activeLayer?: LayerType;
  /** Current selection type */
  selectionType?: SelectionType;
  /** Region details data */
  regionData?: RegionDetailsProps;
  /** Factory details data */
  factoryData?: FactoryDetailsProps;
  /** Station details data */
  stationData?: StationDetailsProps;
  /** Property details data */
  propertyData?: PropertyDetailsProps;
  /** Corridor details data */
  corridorData?: CorridorDetailsProps;
  /** Company details data */
  companyData?: CompanyDetailsProps;
  /** Future circle details data */
  circleData?: FutureCircleDetailsProps;
  /** Investment area details data */
  investmentAreaData?: InvestmentAreaDetailsProps;
  /** Custom class name */
  className?: string;
}

/* ==================== Main Component ==================== */

export const DetailsPanel = forwardRef<HTMLDivElement, DetailsPanelProps>(
  (
    {
      activeLayer = 'none',
      selectionType = 'none',
      regionData,
      factoryData,
      stationData,
      propertyData,
      corridorData,
      companyData,
      circleData,
      investmentAreaData,
      className = '',
    },
    ref
  ) => {
    // Render the appropriate details component based on layer and selection
    const renderContent = () => {
      // Layer-specific views (take precedence)
      if (activeLayer === 'railcommute') {
        return <RailCommuteDetails />;
      }

      if (activeLayer === 'govplan' && selectionType === 'circle' && circleData) {
        return <FutureCircleDetails {...circleData} />;
      }

      if (
        (activeLayer === 'govplan' || activeLayer === 'employment') &&
        selectionType === 'company' &&
        companyData
      ) {
        return <CompanyDetails {...companyData} />;
      }

      if (activeLayer === 'govplan' && selectionType === 'corridor' && corridorData) {
        return <CorridorDetails {...corridorData} />;
      }

      if (activeLayer === 'govplan' && selectionType === 'none') {
        return <GovPlanDetails />;
      }

      if (activeLayer === 'risk') {
        return <RiskZoneDetails />;
      }

      // Selection-based views
      if (selectionType === 'region' && regionData) {
        return <RegionDetails {...regionData} />;
      }

      if (selectionType === 'property' && propertyData) {
        return <PropertyDetails {...propertyData} />;
      }

      if (selectionType === 'investment-area' && investmentAreaData) {
        return <InvestmentAreaDetails {...investmentAreaData} />;
      }

      if (selectionType === 'factory' && factoryData) {
        return <FactoryDetails {...factoryData} />;
      }

      if (selectionType === 'station' && stationData) {
        return <StationDetails {...stationData} />;
      }

      // Default empty state
      return <EmptyState />;
    };

    return (
      <div ref={ref} className={`details-panel ${className}`}>
        {renderContent()}
      </div>
    );
  }
);

DetailsPanel.displayName = 'DetailsPanel';
