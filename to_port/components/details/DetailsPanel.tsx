'use client';

import { useMapStore } from '@/store/useMapStore';
import { useLayerStore } from '@/store/useLayerStore';
import { regions, landmarks } from '@/data';
import { EmptyState } from './EmptyState';
import { RegionDetails } from './RegionDetails';
import { FactoryDetails } from './FactoryDetails';
import { StationDetails } from './StationDetails';
import { RailCommuteDetails } from './RailCommuteDetails';
import { GovPlanDetails } from './GovPlanDetails';
import { CorridorDetails } from './CorridorDetails';
import { CompanyDetails } from './CompanyDetails';
import { PropertyDetails } from './PropertyDetails';
import { RiskZoneDetails } from './RiskZoneDetails';
import { FutureCircleDetails } from './FutureCircleDetails';
import { InvestmentAreaDetails } from './InvestmentAreaDetails';
import { FactoryLandmark, StationLandmark, OwnedLandmark, ConstructionLandmark, PlanningLandmark, InvestmentAreaLandmark } from '@/lib/types';

export function DetailsPanel() {
  const selectedRegion = useMapStore((state) => state.selectedRegion);
  const selectedLandmark = useMapStore((state) => state.selectedLandmark);
  const selectedCorridor = useMapStore((state) => state.selectedCorridor);
  const selectedCompany = useMapStore((state) => state.selectedCompany);
  const selectedCircle = useMapStore((state) => state.selectedCircle);
  const routeDistance = useMapStore((state) => state.routeDistance);
  const activeLayer = useLayerStore((state) => state.activeLayer);

  // Show rail commute details when that layer is active
  if (activeLayer === 'railcommute') {
    return <RailCommuteDetails />;
  }

  // Show future circle details when a circle is selected (within govplan layer)
  if (activeLayer === 'govplan' && selectedCircle) {
    return <FutureCircleDetails />;
  }

  // Show company details when a company is selected (within govplan or employment layer)
  if ((activeLayer === 'govplan' || activeLayer === 'employment') && selectedCompany) {
    return <CompanyDetails />;
  }

  // Show corridor details when a corridor is selected (within govplan layer)
  if (activeLayer === 'govplan' && selectedCorridor) {
    return <CorridorDetails />;
  }

  // Show government plan details when that layer is active
  if (activeLayer === 'govplan') {
    return <GovPlanDetails />;
  }

  // Show risk zone details when that layer is active
  if (activeLayer === 'risk') {
    return <RiskZoneDetails />;
  }

  if (selectedRegion) {
    const region = regions[selectedRegion];
    return <RegionDetails region={region} />;
  }

  if (selectedLandmark) {
    const landmark = landmarks.find((l) => l.id === selectedLandmark);
    if (!landmark) return <EmptyState />;

    // Show PropertyDetails for owned/construction/planning properties
    if (landmark.type === 'owned' || landmark.type === 'construction' || landmark.type === 'planning') {
      return (
        <PropertyDetails
          landmark={landmark as OwnedLandmark | ConstructionLandmark | PlanningLandmark}
          distanceToTsmc={routeDistance ?? undefined}
        />
      );
    }

    // Show InvestmentAreaDetails for investment-area landmarks
    if (landmark.type === 'investment-area') {
      return <InvestmentAreaDetails landmark={landmark as InvestmentAreaLandmark} />;
    }

    if (landmark.type === 'tsmc' || landmark.type === 'other') {
      return <FactoryDetails factory={landmark as FactoryLandmark} />;
    }

    if (landmark.type === 'station' || landmark.type === 'planned') {
      return <StationDetails station={landmark as StationLandmark} />;
    }
  }

  return <EmptyState />;
}
