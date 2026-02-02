'use client';

import { useCallback, useRef, useEffect, useState } from 'react';
import { GoogleMap } from '@react-google-maps/api';
import { useGoogleMaps } from '@/hooks/useGoogleMaps';
import { useMapStore } from '@/store/useMapStore';
import { useLayerStore } from '@/store/useLayerStore';
import { darkMapStyles } from '@/lib/mapStyles';
import { MIN_ZOOM, MAX_ZOOM } from '@/lib/constants';
import { regions, landmarks, layerData } from '@/data';
import { TownRegion } from './TownRegion';
import { LandmarkMarker } from './LandmarkMarker';
import { TrafficLayer } from './layers/TrafficLayer';
import { RailCommuteLayer } from './layers/RailCommuteLayer';
import { PowerLayer } from './layers/PowerLayer';
import { EmploymentLayer } from './layers/EmploymentLayer';
import { RealEstateLayer } from './layers/RealEstateLayer';
import { GovPlanLayer } from './layers/GovPlanLayer';
import { RiskLayer } from './layers/RiskLayer';
import { PropertyRouteLayer } from './layers/PropertyRouteLayer';
import { InvestmentCircleLayer } from './layers/InvestmentCircleLayer';
import { AlertTriangle, Loader2 } from 'lucide-react';

const mapContainerStyle = {
  width: '100%',
  height: '100%',
};

const mapOptions: google.maps.MapOptions = {
  mapTypeControl: false,
  streetViewControl: false,
  fullscreenControl: false,
  zoomControl: false,
  keyboardShortcuts: false,
  styles: darkMapStyles,
  minZoom: MIN_ZOOM,
  maxZoom: MAX_ZOOM,
  gestureHandling: 'greedy',
};

export function MohaMap() {
  const { isLoaded, loadError } = useGoogleMaps();
  const mapRef = useRef<google.maps.Map | null>(null);
  const [map, setMap] = useState<google.maps.Map | null>(null);

  const center = useMapStore((state) => state.center);
  const zoom = useMapStore((state) => state.zoom);
  const selectedRegion = useMapStore((state) => state.selectedRegion);
  const selectedLandmark = useMapStore((state) => state.selectedLandmark);
  const hoveredRegion = useMapStore((state) => state.hoveredRegion);
  const selectRegion = useMapStore((state) => state.selectRegion);
  const selectLandmark = useMapStore((state) => state.selectLandmark);
  const setRouteDistance = useMapStore((state) => state.setRouteDistance);
  const activeLayer = useLayerStore((state) => state.activeLayer);
  const employmentTimeView = useLayerStore((state) => state.employmentTimeView);
  const infraTimeView = useLayerStore((state) => state.infraTimeView);

  const onLoad = useCallback((map: google.maps.Map) => {
    mapRef.current = map;
    setMap(map);
  }, []);

  const onUnmount = useCallback(() => {
    mapRef.current = null;
    setMap(null);
  }, []);

  const handleMapClick = useCallback(() => {
    selectRegion(null);
    selectLandmark(null);
  }, [selectRegion, selectLandmark]);

  // Sync map center/zoom with store
  useEffect(() => {
    if (mapRef.current) {
      mapRef.current.panTo(center);
      mapRef.current.setZoom(zoom);
    }
  }, [center, zoom]);

  if (loadError) {
    return (
      <div className="w-full h-full flex items-center justify-center bg-bg-primary">
        <div className="text-center">
          <AlertTriangle className="w-12 h-12 text-moha-orange mx-auto mb-4" />
          <p className="text-text-muted">Failed to load Google Maps</p>
        </div>
      </div>
    );
  }

  if (!isLoaded) {
    return (
      <div className="w-full h-full flex items-center justify-center bg-bg-primary">
        <div className="text-center">
          <Loader2 className="w-12 h-12 text-moha-gold mx-auto mb-4 animate-spin" />
          <p className="text-text-muted">Loading map...</p>
        </div>
      </div>
    );
  }

  return (
    <GoogleMap
      mapContainerStyle={mapContainerStyle}
      center={center}
      zoom={zoom}
      options={mapOptions}
      onLoad={onLoad}
      onUnmount={onUnmount}
      onClick={handleMapClick}
    >
      {/* Town regions - only show when no data layer is active */}
      {activeLayer === 'none' && Object.values(regions).map((region) => (
        <TownRegion
          key={region.id}
          region={region}
          isSelected={selectedRegion === region.id}
          isHovered={hoveredRegion === region.id}
        />
      ))}

      {/* Landmark markers - Sony is filtered out, shown only via Employment layer "Future" toggle */}
      {/* New Station (planned) is filtered when govplan layer is active - shown via GovPlanLayer "Future" toggle */}
      {landmarks
        .filter((landmark) => {
          if (landmark.id === 'sony') return false;
          // Hide planned station when govplan layer is active (it will be shown in future view)
          if (landmark.id === 'new-station' && activeLayer === 'govplan') return false;
          return true;
        })
        .map((landmark) => (
          <LandmarkMarker
            key={landmark.id}
            landmark={landmark}
            isSelected={selectedLandmark === landmark.id}
          />
        ))}

      {/* Layer overlays - pass map instance for imperative control */}
      {map && activeLayer === 'traffic' && (
        <TrafficLayer key={`traffic-${activeLayer}`} routes={layerData.traffic.routes} map={map} />
      )}
      {map && activeLayer === 'railcommute' && (
        <RailCommuteLayer key={`railcommute-${activeLayer}`} routes={layerData.railCommute.routes} map={map} />
      )}
      {map && activeLayer === 'power' && (
        <PowerLayer
          key={`power-${activeLayer}`}
          zones={layerData.power.zones}
          regions={regions}
          map={map}
        />
      )}
      {map && activeLayer === 'employment' && (() => {
        const sonyCompany = layerData.govPlan.companies?.find(c => c.id === 'sony');
        // Filter out Sony from otherHotspots - it will only show in "future" mode via animated marker
        const filteredOtherHotspots = layerData.employment.otherHotspots.filter(hotspot => {
          if (!sonyCompany) return true;
          // Check if this hotspot matches Sony's position
          const isSonyLocation =
            Math.abs(hotspot.position.lat - sonyCompany.position.lat) < 0.001 &&
            Math.abs(hotspot.position.lng - sonyCompany.position.lng) < 0.001;
          return !isSonyLocation;
        });

        return (
          <EmploymentLayer
            key={`employment-${activeLayer}-${employmentTimeView}`}
            semiHotspots={layerData.employment.semiHotspots}
            otherHotspots={filteredOtherHotspots}
            futureCompany={sonyCompany}
            timeView={employmentTimeView}
            map={map}
          />
        );
      })()}
      {map && activeLayer === 'realestate' && (
        <RealEstateLayer
          key={`realestate-${activeLayer}`}
          zones={layerData.realEstate.zones}
          regions={regions}
          map={map}
        />
      )}
      {map && activeLayer === 'govplan' && (() => {
        // Find the planned station from landmarks
        const plannedStation = landmarks.find((l) => l.id === 'new-station' && l.type === 'planned');

        return (
          <GovPlanLayer
            key={`govplan-${activeLayer}-${infraTimeView}`}
            circles={layerData.govPlan.circles}
            corridors={layerData.govPlan.corridors}
            anchors={layerData.govPlan.anchors}
            companies={layerData.govPlan.companies}
            futureCircles={layerData.govPlan.futureCircles}
            futureIndustries={layerData.govPlan.futureIndustries}
            plannedStation={plannedStation as import('@/lib/types').StationLandmark | undefined}
            timeView={infraTimeView}
            map={map}
          />
        );
      })()}
      {map && activeLayer === 'risk' && layerData.risk && (
        <RiskLayer
          key={`risk-${activeLayer}`}
          zones={layerData.risk.zones}
          map={map}
        />
      )}

      {/* Property route to TSMC - show when a property landmark is selected */}
      {map && selectedLandmark && (() => {
        const landmark = landmarks.find((l) => l.id === selectedLandmark);
        const tsmcLandmark = landmarks.find((l) => l.id === 'tsmc');

        if (landmark && tsmcLandmark &&
            (landmark.type === 'owned' || landmark.type === 'construction' || landmark.type === 'planning')) {
          return (
            <PropertyRouteLayer
              key={`property-route-${selectedLandmark}`}
              propertyPosition={landmark.position}
              tsmcPosition={tsmcLandmark.position}
              map={map}
              onRouteCalculated={setRouteDistance}
            />
          );
        }
        return null;
      })()}

      {/* Investment area circle - show when investment-area landmark is selected */}
      {map && selectedLandmark && (() => {
        const landmark = landmarks.find((l) => l.id === selectedLandmark);
        if (landmark && landmark.type === 'investment-area') {
          return (
            <InvestmentCircleLayer
              key={`investment-circle-${selectedLandmark}`}
              landmark={landmark as any}
              map={map}
            />
          );
        }
        return null;
      })()}
    </GoogleMap>
  );
}
