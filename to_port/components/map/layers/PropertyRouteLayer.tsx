'use client';

import { useEffect, useRef, useCallback } from 'react';
import { COLORS } from '@/lib/constants';

interface PropertyRouteLayerProps {
  propertyPosition: { lat: number; lng: number };
  tsmcPosition: { lat: number; lng: number };
  map: google.maps.Map;
  onRouteCalculated?: (distance: { km: number; minutes: number }) => void;
}

/**
 * PropertyRouteLayer renders an animated polyline from a selected property to TSMC
 * Uses Google Maps Directions API for actual road routes with flowing dots animation
 */
export function PropertyRouteLayer({
  propertyPosition,
  tsmcPosition,
  map,
  onRouteCalculated,
}: PropertyRouteLayerProps) {
  const polylineRef = useRef<google.maps.Polyline | null>(null);
  const animationRef = useRef<number | null>(null);
  const offsetRef = useRef(0);
  const directionsServiceRef = useRef<google.maps.DirectionsService | null>(null);

  const createAnimatedPolyline = useCallback((path: google.maps.LatLng[]) => {
    // Create polyline with animated flowing dots (matching TrafficLayer style)
    const polyline = new google.maps.Polyline({
      path,
      strokeColor: COLORS.brand.gold,
      strokeWeight: 6,
      strokeOpacity: 0, // Hide the base stroke, show only icons
      zIndex: 150,
      icons: [
        {
          // Flowing dots (main animation) - matching TrafficLayer
          icon: {
            path: google.maps.SymbolPath.CIRCLE,
            scale: 4,
            fillColor: COLORS.brand.orange,
            fillOpacity: 0.8,
            strokeColor: '#ffffff',
            strokeWeight: 1,
            strokeOpacity: 0.6,
          },
          offset: '0%',
          repeat: '30px',
        },
        {
          // Base line (subtle, to show the route path)
          icon: {
            path: 'M 0,-1 0,1',
            scale: 6 * 0.8,
            strokeColor: COLORS.brand.gold,
            strokeOpacity: 0.3,
            strokeWeight: 6,
          },
          offset: '0',
          repeat: '1px',
        },
      ],
      map,
    });

    return polyline;
  }, [map]);

  const startAnimation = useCallback((polyline: google.maps.Polyline) => {
    let lastTime = 0;
    const animationSpeed = 100; // Speed matching TrafficLayer medium speed

    const animate = (timestamp: number) => {
      if (timestamp - lastTime > 50) { // 50ms interval like TrafficLayer
        offsetRef.current = (offsetRef.current + 1) % 100;
        lastTime = timestamp;

        // Update icon offset to create flowing animation (matching TrafficLayer)
        const dashOffset = ((offsetRef.current * animationSpeed) / 100) % 30;
        const icons = polyline.get('icons');
        if (icons && icons[0]) {
          icons[0].offset = `${dashOffset}%`;
          polyline.set('icons', icons);
        }
      }
      animationRef.current = requestAnimationFrame(animate);
    };

    animationRef.current = requestAnimationFrame(animate);
  }, []);

  useEffect(() => {
    // Track if component is still mounted to prevent stale callbacks
    let isMounted = true;

    // Clean up any existing polyline first
    if (polylineRef.current) {
      polylineRef.current.setMap(null);
      polylineRef.current = null;
    }
    if (animationRef.current) {
      cancelAnimationFrame(animationRef.current);
      animationRef.current = null;
    }

    // Initialize DirectionsService
    if (!directionsServiceRef.current) {
      directionsServiceRef.current = new google.maps.DirectionsService();
    }

    const directionsService = directionsServiceRef.current;

    // Request directions from property to TSMC
    const request: google.maps.DirectionsRequest = {
      origin: propertyPosition,
      destination: tsmcPosition,
      travelMode: google.maps.TravelMode.DRIVING,
    };

    directionsService.route(request, (result, status) => {
      // Don't create polyline if component unmounted or props changed
      if (!isMounted) return;

      if (status === google.maps.DirectionsStatus.OK && result) {
        const route = result.routes[0];
        const leg = route.legs[0];

        // Get the actual path from the route
        const path = route.overview_path;

        // Calculate distance and duration from the directions result
        const distanceKm = (leg.distance?.value || 0) / 1000;
        const durationMinutes = Math.round((leg.duration?.value || 0) / 60);

        // Call callback with actual route values
        if (onRouteCalculated) {
          onRouteCalculated({ km: distanceKm, minutes: durationMinutes });
        }

        // Create animated polyline with the actual road path
        polylineRef.current = createAnimatedPolyline(path);
        startAnimation(polylineRef.current);
      } else {
        // Fallback to straight line if directions fail
        console.warn('Directions request failed:', status);
        const straightPath = [
          new google.maps.LatLng(propertyPosition.lat, propertyPosition.lng),
          new google.maps.LatLng(tsmcPosition.lat, tsmcPosition.lng),
        ];

        // Calculate straight-line distance as fallback
        const R = 6371;
        const dLat = ((tsmcPosition.lat - propertyPosition.lat) * Math.PI) / 180;
        const dLng = ((tsmcPosition.lng - propertyPosition.lng) * Math.PI) / 180;
        const a =
          Math.sin(dLat / 2) * Math.sin(dLat / 2) +
          Math.cos((propertyPosition.lat * Math.PI) / 180) *
            Math.cos((tsmcPosition.lat * Math.PI) / 180) *
            Math.sin(dLng / 2) *
            Math.sin(dLng / 2);
        const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
        const distanceKm = R * c;
        const estimatedMinutes = Math.round((distanceKm / 40) * 60);

        if (onRouteCalculated) {
          onRouteCalculated({ km: distanceKm, minutes: estimatedMinutes });
        }

        polylineRef.current = createAnimatedPolyline(straightPath);
        startAnimation(polylineRef.current);
      }
    });

    // Cleanup on unmount or when props change
    return () => {
      isMounted = false;
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
        animationRef.current = null;
      }
      if (polylineRef.current) {
        polylineRef.current.setMap(null);
        polylineRef.current = null;
      }
    };
  }, [propertyPosition, tsmcPosition, map, onRouteCalculated, createAnimatedPolyline, startAnimation]);

  return null;
}
