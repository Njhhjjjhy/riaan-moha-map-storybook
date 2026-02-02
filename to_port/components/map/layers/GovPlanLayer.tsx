'use client';

import { useEffect, useRef, useMemo, useCallback, useState } from 'react';
import { GovPlanCircle, GovPlanCorridor, GovPlanAnchor, CompanyInvestment, LatLng, StationLandmark } from '@/lib/types';
import { useMapStore, CorridorRouteInfo } from '@/store/useMapStore';
import { InfraTimeView } from '@/store/useLayerStore';

interface GovPlanLayerProps {
  circles: GovPlanCircle[];
  corridors: GovPlanCorridor[];
  anchors: GovPlanAnchor[];
  companies?: CompanyInvestment[];
  futureCircles?: GovPlanCircle[];
  futureIndustries?: CompanyInvestment[];
  plannedStation?: StationLandmark;
  timeView: InfraTimeView;
  map: google.maps.Map;
}

interface CorridorRouteData {
  corridor: GovPlanCorridor;
  path: google.maps.LatLng[];
  distance: { km: number; minutes: number } | null;
}

export function GovPlanLayer({
  circles,
  corridors,
  anchors,
  companies = [],
  futureCircles = [],
  futureIndustries = [],
  plannedStation,
  timeView,
  map
}: GovPlanLayerProps) {
  const selectCorridor = useMapStore((state) => state.selectCorridor);
  const selectedCorridor = useMapStore((state) => state.selectedCorridor);
  const selectCompany = useMapStore((state) => state.selectCompany);
  const selectLandmark = useMapStore((state) => state.selectLandmark);
  const selectCircle = useMapStore((state) => state.selectCircle);

  const anchorIcons = useMemo(() => ({
    'city-center': {
      path: google.maps.SymbolPath.CIRCLE,
      scale: 10,
      fillColor: '#FBB931',
      fillOpacity: 1,
      strokeColor: '#ffffff',
      strokeWeight: 2,
    },
    factory: {
      path: google.maps.SymbolPath.CIRCLE,
      scale: 12,
      fillColor: '#E85D4C',
      fillOpacity: 1,
      strokeColor: '#ffffff',
      strokeWeight: 2,
    },
    airport: {
      path: google.maps.SymbolPath.CIRCLE,
      scale: 12,
      fillColor: '#4A90D9',
      fillOpacity: 1,
      strokeColor: '#ffffff',
      strokeWeight: 2,
    },
  }), []);

  const circlesRef = useRef<google.maps.Circle[]>([]);
  const futureCirclesRef = useRef<google.maps.Circle[]>([]);
  const futureCircleOverlaysRef = useRef<google.maps.OverlayView[]>([]);
  const polylinesRef = useRef<google.maps.Polyline[]>([]);
  const hitAreaPolylinesRef = useRef<google.maps.Polyline[]>([]);
  const markersRef = useRef<google.maps.Marker[]>([]);
  const companyMarkersRef = useRef<google.maps.marker.AdvancedMarkerElement[]>([]);
  const futureIndustryMarkersRef = useRef<google.maps.marker.AdvancedMarkerElement[]>([]);
  const plannedStationMarkerRef = useRef<google.maps.marker.AdvancedMarkerElement | null>(null);
  const animationRef = useRef<number | null>(null);
  const offsetRef = useRef(0);
  const corridorRoutesRef = useRef<CorridorRouteData[]>([]);
  const directionsServiceRef = useRef<google.maps.DirectionsService | null>(null);
  const [stylesInjected, setStylesInjected] = useState(false);

  // Inject CSS styles for the future markers
  useEffect(() => {
    if (stylesInjected) return;

    const styleId = 'future-infra-marker-styles';
    if (document.getElementById(styleId)) {
      setStylesInjected(true);
      return;
    }

    const style = document.createElement('style');
    style.id = styleId;
    style.textContent = `
      .future-infra-marker {
        pointer-events: auto;
        cursor: pointer;
      }

      .future-infra-container {
        position: relative;
        display: flex;
        flex-direction: column;
        align-items: center;
      }

      .future-infra-pulse {
        position: absolute;
        width: 60px;
        height: 60px;
        border-radius: 50%;
        background: radial-gradient(circle, rgba(251, 185, 49, 0.3) 0%, rgba(251, 185, 49, 0) 70%);
        animation: futureInfraPulse 2s ease-out infinite;
      }

      .future-infra-pulse-delay {
        animation-delay: 1s;
      }

      @keyframes futureInfraPulse {
        0% {
          transform: scale(0.8);
          opacity: 1;
        }
        100% {
          transform: scale(2);
          opacity: 0;
        }
      }

      .future-infra-core {
        position: relative;
        width: 40px;
        height: 40px;
        border-radius: 50%;
        background: linear-gradient(135deg, #1a1a2e 0%, #16162a 100%);
        border: 2px solid #fbb931;
        display: flex;
        align-items: center;
        justify-content: center;
        box-shadow:
          0 0 15px rgba(251, 185, 49, 0.4),
          0 0 30px rgba(251, 185, 49, 0.2);
        z-index: 2;
      }

      .future-infra-logo {
        width: 24px;
        height: 24px;
        object-fit: contain;
        filter: brightness(1.1);
      }

      .future-infra-label {
        margin-top: 6px;
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 2px;
        white-space: nowrap;
      }

      .future-infra-badge {
        background: linear-gradient(135deg, #fbb931 0%, #e85d4c 100%);
        color: #0f0f1a;
        font-size: 8px;
        font-weight: 700;
        padding: 2px 5px;
        border-radius: 3px;
        letter-spacing: 0.5px;
      }

      .future-station-marker {
        pointer-events: auto;
        cursor: pointer;
      }

      .future-station-container {
        position: relative;
        display: flex;
        flex-direction: column;
        align-items: center;
      }

      .future-station-pulse {
        position: absolute;
        width: 50px;
        height: 50px;
        border-radius: 50%;
        background: radial-gradient(circle, rgba(74, 144, 217, 0.3) 0%, rgba(74, 144, 217, 0) 70%);
        animation: futureStationPulse 2s ease-out infinite;
      }

      @keyframes futureStationPulse {
        0% {
          transform: scale(0.8);
          opacity: 1;
        }
        100% {
          transform: scale(2);
          opacity: 0;
        }
      }

      .future-station-core {
        position: relative;
        width: 32px;
        height: 32px;
        border-radius: 50%;
        background: linear-gradient(135deg, #4A90D9 0%, #357ABD 100%);
        border: 2px solid #ffffff;
        display: flex;
        align-items: center;
        justify-content: center;
        box-shadow:
          0 0 10px rgba(74, 144, 217, 0.5),
          0 0 20px rgba(74, 144, 217, 0.3);
        z-index: 2;
      }

      .future-station-icon {
        color: white;
        font-size: 14px;
        font-weight: bold;
      }

      .future-station-label {
        margin-top: 6px;
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 2px;
        white-space: nowrap;
      }

      .future-station-name {
        background: rgba(15, 15, 26, 0.9);
        color: #ffffff;
        font-size: 10px;
        font-weight: 600;
        padding: 3px 8px;
        border-radius: 4px;
        border: 1px solid #4A90D9;
      }

      .future-station-badge {
        background: linear-gradient(135deg, #4A90D9 0%, #357ABD 100%);
        color: #ffffff;
        font-size: 8px;
        font-weight: 700;
        padding: 2px 5px;
        border-radius: 3px;
        letter-spacing: 0.5px;
      }

      .future-circle-overlay {
        pointer-events: auto;
        cursor: pointer;
      }

      .future-circle-container {
        position: relative;
        display: flex;
        flex-direction: column;
        align-items: center;
      }

      .future-circle-glow-base {
        position: absolute;
        top: 50%;
        left: 50%;
        border-radius: 50%;
        opacity: 0;
        transform: translate(-50%, -50%) scale(0.3);
      }

      .future-circle-glow-animated {
        animation: futureCircleGlow 3s ease-out infinite;
      }

      .future-circle-glow-animated-delay {
        animation: futureCircleGlow 3s ease-out infinite;
        animation-delay: 1.5s;
      }

      @keyframes futureCircleGlow {
        0% {
          opacity: 0.6;
          transform: translate(-50%, -50%) scale(0.3);
        }
        100% {
          opacity: 0;
          transform: translate(-50%, -50%) scale(1);
        }
      }

      .future-circle-label {
        position: absolute;
        bottom: -35px;
        left: 50%;
        transform: translateX(-50%);
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 4px;
        white-space: nowrap;
      }

      .future-circle-name {
        background: rgba(15, 15, 26, 0.95);
        color: #ffffff;
        font-size: 11px;
        font-weight: 600;
        padding: 4px 10px;
        border-radius: 6px;
        border: 1px solid;
        max-width: 180px;
        text-align: center;
        overflow: hidden;
        text-overflow: ellipsis;
      }

      .future-circle-badge {
        background: linear-gradient(135deg, #fbb931 0%, #e85d4c 100%);
        color: #0f0f1a;
        font-size: 9px;
        font-weight: 700;
        padding: 3px 8px;
        border-radius: 4px;
        letter-spacing: 1px;
        animation: futureBadgePulse 2s ease-in-out infinite;
      }

      @keyframes futureBadgePulse {
        0%, 100% {
          opacity: 1;
          transform: scale(1);
        }
        50% {
          opacity: 0.85;
          transform: scale(1.05);
        }
      }
    `;
    document.head.appendChild(style);
    setStylesInjected(true);
  }, [stylesInjected]);

  // Fetch real route using Google Routes API with main road preference
  const fetchRealRoute = useCallback(async (
    corridor: GovPlanCorridor
  ): Promise<CorridorRouteData> => {
    const startPoint = corridor.path[0];
    const endPoint = corridor.path[corridor.path.length - 1];

    // Build intermediates (waypoints) for Routes API
    const intermediates = corridor.path.slice(1, -1).map(point => ({
      location: {
        latLng: {
          latitude: point.lat,
          longitude: point.lng,
        },
      },
    }));

    const apiKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY;

    try {
      const response = await fetch(
        `https://routes.googleapis.com/directions/v2:computeRoutes`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'X-Goog-Api-Key': apiKey || '',
            'X-Goog-FieldMask': 'routes.duration,routes.distanceMeters,routes.polyline.encodedPolyline',
          },
          body: JSON.stringify({
            origin: {
              location: {
                latLng: {
                  latitude: startPoint.lat,
                  longitude: startPoint.lng,
                },
              },
            },
            destination: {
              location: {
                latLng: {
                  latitude: endPoint.lat,
                  longitude: endPoint.lng,
                },
              },
            },
            intermediates: intermediates.length > 0 ? intermediates : undefined,
            travelMode: 'DRIVE',
            routingPreference: 'TRAFFIC_AWARE',
            routeModifiers: {
              avoidTolls: false,
              avoidHighways: false,
              avoidFerries: true,
            },
            polylineQuality: 'HIGH_QUALITY',
          }),
        }
      );

      if (!response.ok) {
        throw new Error(`Routes API error: ${response.status}`);
      }

      const data = await response.json();

      if (data.routes && data.routes.length > 0) {
        const route = data.routes[0];

        // Decode the polyline to get path points
        const decodedPath = google.maps.geometry.encoding.decodePath(
          route.polyline.encodedPolyline
        );

        // Parse duration (format: "123s")
        const durationSeconds = parseInt(route.duration?.replace('s', '') || '0', 10);
        const distanceMeters = route.distanceMeters || 0;

        return {
          corridor,
          path: decodedPath,
          distance: {
            km: Math.round(distanceMeters / 100) / 10,
            minutes: Math.round(durationSeconds / 60),
          },
        };
      }

      throw new Error('No routes returned');
    } catch (error) {
      console.warn(`Routes API failed for ${corridor.name}, falling back to Directions API:`, error);

      // Fallback to Directions API
      if (!directionsServiceRef.current) {
        directionsServiceRef.current = new google.maps.DirectionsService();
      }

      const waypoints = corridor.path.slice(1, -1).map(point => ({
        location: new google.maps.LatLng(point.lat, point.lng),
        stopover: false,
      }));

      return new Promise((resolve) => {
        directionsServiceRef.current!.route(
          {
            origin: new google.maps.LatLng(startPoint.lat, startPoint.lng),
            destination: new google.maps.LatLng(endPoint.lat, endPoint.lng),
            waypoints: waypoints.length > 0 ? waypoints : undefined,
            travelMode: google.maps.TravelMode.DRIVING,
          },
          (result, status) => {
            if (status === google.maps.DirectionsStatus.OK && result) {
              const route = result.routes[0];
              const path = route.overview_path;

              let totalDistance = 0;
              let totalDuration = 0;
              route.legs.forEach(l => {
                totalDistance += l.distance?.value || 0;
                totalDuration += l.duration?.value || 0;
              });

              resolve({
                corridor,
                path,
                distance: {
                  km: Math.round(totalDistance / 100) / 10,
                  minutes: Math.round(totalDuration / 60),
                },
              });
            } else {
              // Final fallback to original path
              const fallbackPath = corridor.path.map(
                p => new google.maps.LatLng(p.lat, p.lng)
              );
              resolve({
                corridor,
                path: fallbackPath,
                distance: null,
              });
            }
          }
        );
      });
    }
  }, []);

  // Handle corridor click
  const handleCorridorClick = useCallback((routeData: CorridorRouteData) => {
    const routePath: LatLng[] = routeData.path.map(p => ({
      lat: p.lat(),
      lng: p.lng(),
    }));

    const corridorInfo: CorridorRouteInfo = {
      corridor: routeData.corridor,
      routePath,
      distance: routeData.distance,
    };

    selectCorridor(corridorInfo);
  }, [selectCorridor]);

  // Create animated polyline for a corridor
  const createCorridorPolyline = useCallback((
    routeData: CorridorRouteData,
    isSelected: boolean
  ): google.maps.Polyline => {
    const { corridor, path } = routeData;

    return new google.maps.Polyline({
      path,
      strokeColor: corridor.color,
      strokeWeight: isSelected ? 8 : 6,
      strokeOpacity: 0,
      zIndex: isSelected ? 25 : 20,
      icons: [
        // Flowing dots animation
        {
          icon: {
            path: google.maps.SymbolPath.CIRCLE,
            scale: isSelected ? 5 : 4,
            fillColor: corridor.color,
            fillOpacity: 1,
            strokeColor: '#ffffff',
            strokeWeight: isSelected ? 2 : 1.5,
            strokeOpacity: isSelected ? 1 : 0.8,
          },
          offset: '0%',
          repeat: '25px',
        },
        // Base line for visibility
        {
          icon: {
            path: 'M 0,-1 0,1',
            scale: isSelected ? 6 : 5,
            strokeColor: corridor.color,
            strokeOpacity: isSelected ? 0.7 : 0.4,
            strokeWeight: isSelected ? 6 : 5,
          },
          offset: '0',
          repeat: '1px',
        },
      ],
      map,
    });
  }, [map]);

  // Create invisible hit area polyline for click detection
  const createHitAreaPolyline = useCallback((
    routeData: CorridorRouteData
  ): google.maps.Polyline => {
    const polyline = new google.maps.Polyline({
      path: routeData.path,
      strokeColor: 'transparent',
      strokeWeight: 20, // Wide hit area
      strokeOpacity: 0,
      zIndex: 30,
      clickable: true,
      map,
    });

    polyline.addListener('click', () => {
      handleCorridorClick(routeData);
    });

    polyline.addListener('mouseover', () => {
      map.getDiv().style.cursor = 'pointer';
    });

    polyline.addListener('mouseout', () => {
      map.getDiv().style.cursor = '';
    });

    return polyline;
  }, [map, handleCorridorClick]);

  useEffect(() => {
    // Create circles for impact zones
    circles.forEach((circle) => {
      const mapCircle = new google.maps.Circle({
        center: circle.center,
        radius: circle.radiusKm * 1000,
        strokeColor: circle.color,
        strokeOpacity: 0.8,
        strokeWeight: 3,
        fillColor: circle.color,
        fillOpacity: 0.1,
        zIndex: 5,
        map,
      });
      circlesRef.current.push(mapCircle);
    });

    // Create anchor markers
    anchors.forEach((anchor) => {
      const iconConfig = anchorIcons[anchor.type];
      const marker = new google.maps.Marker({
        position: anchor.position,
        icon: iconConfig,
        title: `${anchor.name}\n${anchor.nameJp}`,
        zIndex: 100,
        map,
      });
      markersRef.current.push(marker);
    });

    // Create company markers with logos as labels
    companies.forEach((company) => {
      // Create custom marker element with label style
      const markerContainer = document.createElement('div');
      markerContainer.style.cssText = `
        padding: 8px 12px;
        background: rgba(255, 255, 255, 0.5);
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
        display: flex;
        align-items: center;
        justify-content: center;
        cursor: pointer;
        transition: transform 0.2s ease, background 0.2s ease;
      `;

      const logoImg = document.createElement('img');
      logoImg.src = company.logo;
      logoImg.style.cssText = `
        width: 48px;
        height: 32px;
        object-fit: contain;
        filter: brightness(1.1);
      `;
      markerContainer.appendChild(logoImg);

      // Hover effects
      markerContainer.addEventListener('mouseenter', () => {
        markerContainer.style.transform = 'scale(1.1)';
        markerContainer.style.background = 'rgba(255, 255, 255, 0.7)';
        map.getDiv().style.cursor = 'pointer';
      });
      markerContainer.addEventListener('mouseleave', () => {
        markerContainer.style.transform = 'scale(1)';
        markerContainer.style.background = 'rgba(255, 255, 255, 0.5)';
        map.getDiv().style.cursor = '';
      });

      // Check if AdvancedMarkerElement is available
      if (google.maps.marker?.AdvancedMarkerElement) {
        const advancedMarker = new google.maps.marker.AdvancedMarkerElement({
          position: company.position,
          content: markerContainer,
          title: `${company.name}\n${company.investmentSize}`,
          zIndex: 250,
          map,
        });

        advancedMarker.addListener('click', () => {
          selectCompany(company);
        });

        companyMarkersRef.current.push(advancedMarker);
      } else {
        // Fallback to regular marker with icon
        const marker = new google.maps.Marker({
          position: company.position,
          icon: {
            url: company.logo,
            scaledSize: new google.maps.Size(48, 48),
            anchor: new google.maps.Point(24, 24),
          },
          title: `${company.name}\n${company.investmentSize}`,
          zIndex: 250,
          map,
        });

        marker.addListener('click', () => {
          selectCompany(company);
        });

        marker.addListener('mouseover', () => {
          map.getDiv().style.cursor = 'pointer';
        });

        marker.addListener('mouseout', () => {
          map.getDiv().style.cursor = '';
        });

        companyMarkersRef.current.push(marker as unknown as google.maps.marker.AdvancedMarkerElement);
      }
    });

    // Fetch real routes for all corridors
    const fetchAllRoutes = async () => {
      const routePromises = corridors.map(corridor => fetchRealRoute(corridor));
      const routes = await Promise.all(routePromises);
      corridorRoutesRef.current = routes;

      // Create polylines for each route
      routes.forEach((routeData) => {
        const isSelected = selectedCorridor?.corridor.id === routeData.corridor.id;
        const polyline = createCorridorPolyline(routeData, isSelected);
        polylinesRef.current.push(polyline);

        const hitArea = createHitAreaPolyline(routeData);
        hitAreaPolylinesRef.current.push(hitArea);
      });
    };

    fetchAllRoutes();

    // Animation loop for flowing roads
    let lastTime = 0;
    const animate = (timestamp: number) => {
      if (timestamp - lastTime > 40) {
        offsetRef.current = (offsetRef.current + 1) % 100;
        lastTime = timestamp;

        polylinesRef.current.forEach((polyline) => {
          const dashOffset = (offsetRef.current * 1.2) % 25;
          const icons = polyline.get('icons');
          if (icons && icons[0]) {
            icons[0].offset = `${dashOffset}px`;
            polyline.set('icons', icons);
          }
        });
      }
      animationRef.current = requestAnimationFrame(animate);
    };

    animationRef.current = requestAnimationFrame(animate);

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
      circlesRef.current.forEach((circle) => circle.setMap(null));
      polylinesRef.current.forEach((polyline) => polyline.setMap(null));
      hitAreaPolylinesRef.current.forEach((polyline) => polyline.setMap(null));
      markersRef.current.forEach((marker) => marker.setMap(null));
      companyMarkersRef.current.forEach((marker) => {
        if ('setMap' in marker) {
          (marker as unknown as google.maps.Marker).setMap(null);
        } else if ('map' in marker) {
          marker.map = null;
        }
      });
      circlesRef.current = [];
      polylinesRef.current = [];
      hitAreaPolylinesRef.current = [];
      markersRef.current = [];
      companyMarkersRef.current = [];
      corridorRoutesRef.current = [];
    };
  }, [map, circles, corridors, anchors, companies, anchorIcons, fetchRealRoute, createCorridorPolyline, createHitAreaPolyline, selectCompany, selectedCorridor?.corridor.id]);

  // Update polyline styles when selection changes
  useEffect(() => {
    polylinesRef.current.forEach((polyline, index) => {
      const routeData = corridorRoutesRef.current[index];
      if (!routeData) return;

      const isSelected = selectedCorridor?.corridor.id === routeData.corridor.id;
      const icons = polyline.get('icons');

      if (icons) {
        // Update dot icon
        if (icons[0]) {
          icons[0].icon.scale = isSelected ? 5 : 4;
          icons[0].icon.strokeWeight = isSelected ? 2 : 1.5;
          icons[0].icon.strokeOpacity = isSelected ? 1 : 0.8;
        }
        // Update base line icon
        if (icons[1]) {
          icons[1].icon.scale = isSelected ? 6 : 5;
          icons[1].icon.strokeOpacity = isSelected ? 0.7 : 0.4;
          icons[1].icon.strokeWeight = isSelected ? 6 : 5;
        }
        polyline.set('icons', icons);
      }

      polyline.setOptions({
        strokeWeight: isSelected ? 8 : 6,
        zIndex: isSelected ? 25 : 20,
      });
    });
  }, [selectedCorridor?.corridor.id]);

  // Handle future elements (circles, industries, planned station) based on timeView
  useEffect(() => {
    // Clean up existing future elements
    futureCirclesRef.current.forEach((circle) => circle.setMap(null));
    futureCirclesRef.current = [];

    futureCircleOverlaysRef.current.forEach((overlay) => overlay.setMap(null));
    futureCircleOverlaysRef.current = [];

    futureIndustryMarkersRef.current.forEach((marker) => {
      if ('setMap' in marker) {
        (marker as unknown as google.maps.Marker).setMap(null);
      } else if ('map' in marker) {
        marker.map = null;
      }
    });
    futureIndustryMarkersRef.current = [];

    if (plannedStationMarkerRef.current) {
      if ('setMap' in plannedStationMarkerRef.current) {
        (plannedStationMarkerRef.current as unknown as google.maps.Marker).setMap(null);
      } else if ('map' in plannedStationMarkerRef.current) {
        plannedStationMarkerRef.current.map = null;
      }
      plannedStationMarkerRef.current = null;
    }

    // Only show future elements when timeView is 'future'
    if (timeView !== 'future') return;

    // Create future circles with animated overlays
    futureCircles.forEach((circle) => {
      // Create the background circle (subtle fill)
      const mapCircle = new google.maps.Circle({
        center: circle.center,
        radius: circle.radiusKm * 1000,
        strokeColor: circle.color,
        strokeOpacity: 0.4,
        strokeWeight: 2,
        fillColor: circle.color,
        fillOpacity: 0.08,
        zIndex: 500,
        clickable: true,
        map,
      });

      // Add click listener to the circle
      mapCircle.addListener('click', () => {
        selectCircle(circle);
      });

      mapCircle.addListener('mouseover', () => {
        mapCircle.setOptions({
          fillOpacity: 0.15,
          strokeOpacity: 0.8,
          strokeWeight: 3,
        });
        map.getDiv().style.cursor = 'pointer';
      });

      mapCircle.addListener('mouseout', () => {
        mapCircle.setOptions({
          fillOpacity: 0.08,
          strokeOpacity: 0.4,
          strokeWeight: 2,
        });
        map.getDiv().style.cursor = '';
      });

      futureCirclesRef.current.push(mapCircle);

      // Create animated overlay at the center of the circle
      class FutureCircleOverlay extends google.maps.OverlayView {
        private position: google.maps.LatLng;
        private div: HTMLDivElement | null = null;
        private circleData: GovPlanCircle;
        private onClick: () => void;

        constructor(circleData: GovPlanCircle, onClickHandler: () => void) {
          super();
          this.position = new google.maps.LatLng(circleData.center.lat, circleData.center.lng);
          this.circleData = circleData;
          this.onClick = onClickHandler;
        }

        onAdd() {
          this.div = document.createElement('div');
          this.div.className = 'future-circle-overlay';
          // Hide initially until draw() positions it correctly
          this.div.style.visibility = 'hidden';

          // Size for the ripple - larger to be visible on the map
          const rippleSize = 200;

          // Don't add animation class yet - will be added in draw() after positioning
          this.div.innerHTML = `
            <div class="future-circle-container">
              <div class="future-circle-glow-base" style="
                width: ${rippleSize}px;
                height: ${rippleSize}px;
                background: radial-gradient(circle, ${this.circleData.color}80 0%, ${this.circleData.color}40 40%, transparent 70%);
              "></div>
              <div class="future-circle-glow-base" style="
                width: ${rippleSize}px;
                height: ${rippleSize}px;
                background: radial-gradient(circle, ${this.circleData.color}80 0%, ${this.circleData.color}40 40%, transparent 70%);
              "></div>
              <div class="future-circle-label">
                <span class="future-circle-name" style="border-color: ${this.circleData.color};">${this.circleData.name}</span>
                <span class="future-circle-badge">FUTURE</span>
              </div>
            </div>
          `;

          this.div.addEventListener('click', (e) => {
            e.stopPropagation();
            this.onClick();
          });

          const panes = this.getPanes();
          panes?.overlayMouseTarget.appendChild(this.div);
        }

        draw() {
          if (!this.div) return;
          const overlayProjection = this.getProjection();
          const pos = overlayProjection.fromLatLngToDivPixel(this.position);
          if (pos) {
            this.div.style.position = 'absolute';
            this.div.style.left = `${pos.x}px`;
            this.div.style.top = `${pos.y}px`;
            this.div.style.transform = 'translate(-50%, -50%)';
            this.div.style.zIndex = '1000';
            // Show now that it's positioned correctly
            this.div.style.visibility = 'visible';

            // Add animation classes now that element is positioned
            const glowElements = this.div.querySelectorAll('.future-circle-glow-base');
            if (glowElements.length >= 2) {
              glowElements[0].classList.add('future-circle-glow-animated');
              glowElements[1].classList.add('future-circle-glow-animated-delay');
            }
          }
        }

        onRemove() {
          if (this.div) {
            this.div.parentNode?.removeChild(this.div);
            this.div = null;
          }
        }
      }

      const overlay = new FutureCircleOverlay(circle, () => {
        selectCircle(circle);
      });
      overlay.setMap(map);
      futureCircleOverlaysRef.current.push(overlay);
    });

    // Create future industry markers with animated style
    futureIndustries.forEach((industry) => {
      const markerContainer = document.createElement('div');
      markerContainer.className = 'future-infra-marker';
      markerContainer.innerHTML = `
        <div class="future-infra-container">
          <div class="future-infra-pulse"></div>
          <div class="future-infra-pulse future-infra-pulse-delay"></div>
          <div class="future-infra-core">
            <img src="${industry.logo}" alt="${industry.name}" class="future-infra-logo" />
          </div>
          <div class="future-infra-label">
            <span class="future-infra-badge">FUTURE</span>
          </div>
        </div>
      `;

      if (google.maps.marker?.AdvancedMarkerElement) {
        const advancedMarker = new google.maps.marker.AdvancedMarkerElement({
          position: industry.position,
          content: markerContainer,
          title: `${industry.name}\n${industry.investmentSize}`,
          zIndex: 300,
          map,
        });

        advancedMarker.addListener('click', () => {
          selectCompany(industry);
        });

        futureIndustryMarkersRef.current.push(advancedMarker);
      }
    });

    // Create planned station marker
    if (plannedStation) {
      const stationContainer = document.createElement('div');
      stationContainer.className = 'future-station-marker';
      stationContainer.innerHTML = `
        <div class="future-station-container">
          <div class="future-station-pulse"></div>
          <div class="future-station-core">
            <span class="future-station-icon">🚉</span>
          </div>
          <div class="future-station-label">
            <span class="future-station-name">${plannedStation.name}</span>
            <span class="future-station-badge">PLANNED</span>
          </div>
        </div>
      `;

      if (google.maps.marker?.AdvancedMarkerElement) {
        const stationMarker = new google.maps.marker.AdvancedMarkerElement({
          position: plannedStation.position,
          content: stationContainer,
          title: `${plannedStation.name}\n${plannedStation.nameJp || ''}`,
          zIndex: 350,
          map,
        });

        stationMarker.addListener('click', () => {
          selectLandmark(plannedStation.id);
        });

        plannedStationMarkerRef.current = stationMarker;
      }
    }

    return () => {
      futureCirclesRef.current.forEach((circle) => circle.setMap(null));
      futureCirclesRef.current = [];

      futureCircleOverlaysRef.current.forEach((overlay) => overlay.setMap(null));
      futureCircleOverlaysRef.current = [];

      futureIndustryMarkersRef.current.forEach((marker) => {
        if ('setMap' in marker) {
          (marker as unknown as google.maps.Marker).setMap(null);
        } else if ('map' in marker) {
          marker.map = null;
        }
      });
      futureIndustryMarkersRef.current = [];

      if (plannedStationMarkerRef.current) {
        if ('setMap' in plannedStationMarkerRef.current) {
          (plannedStationMarkerRef.current as unknown as google.maps.Marker).setMap(null);
        } else if ('map' in plannedStationMarkerRef.current) {
          plannedStationMarkerRef.current.map = null;
        }
        plannedStationMarkerRef.current = null;
      }
    };
  }, [map, timeView, futureCircles, futureIndustries, plannedStation, selectCompany, selectLandmark, selectCircle]);

  return null;
}
