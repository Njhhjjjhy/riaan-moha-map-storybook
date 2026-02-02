'use client';

import { useEffect, useRef } from 'react';
import { RailCommuteRoute } from '@/lib/types';

interface RailCommuteLayerProps {
  routes: RailCommuteRoute[];
  map: google.maps.Map;
}

export function RailCommuteLayer({ routes, map }: RailCommuteLayerProps) {
  const polylinesRef = useRef<google.maps.Polyline[]>([]);
  const animationRef = useRef<number | null>(null);
  const offsetRef = useRef(0);

  useEffect(() => {
    // Create polylines for each route with dense flowing dots
    routes.forEach((route) => {
      // Railway track base (dark sleepers effect)
      const trackBase = new google.maps.Polyline({
        path: route.path,
        strokeColor: '#1a1a2e',
        strokeWeight: 10,
        strokeOpacity: 0.9,
        zIndex: 40,
        map,
      });
      polylinesRef.current.push(trackBase);

      // Railway track rails (parallel lines effect using dashed pattern)
      const trackRails = new google.maps.Polyline({
        path: route.path,
        strokeColor: '#444466',
        strokeWeight: 6,
        strokeOpacity: 0,
        zIndex: 41,
        icons: [
          {
            icon: {
              path: 'M 0,-2.5 L 0,2.5',
              scale: 1,
              strokeColor: '#666688',
              strokeOpacity: 0.8,
              strokeWeight: 6,
            },
            offset: '0',
            repeat: '12px',
          },
        ],
        map,
      });
      polylinesRef.current.push(trackRails);

      // Animated flowing dots (like traffic layer)
      const flowingDots = new google.maps.Polyline({
        path: route.path,
        strokeColor: route.color,
        strokeWeight: 5,
        strokeOpacity: 0,
        zIndex: 42,
        icons: [
          {
            icon: {
              path: google.maps.SymbolPath.CIRCLE,
              scale: 4,
              fillColor: route.color,
              fillOpacity: 0.9,
              strokeColor: '#ffffff',
              strokeWeight: 1,
              strokeOpacity: 0.6,
            },
            offset: '0%',
            repeat: '30px',
          },
          {
            icon: {
              path: 'M 0,-1 0,1',
              scale: 4,
              strokeColor: route.color,
              strokeOpacity: 0.3,
              strokeWeight: 5,
            },
            offset: '0',
            repeat: '1px',
          },
        ],
        map,
      });
      polylinesRef.current.push(flowingDots);
    });

    // Animation loop for flowing dots
    let lastTime = 0;
    const animate = (timestamp: number) => {
      if (timestamp - lastTime > 50) {
        offsetRef.current = (offsetRef.current + 1) % 100;
        lastTime = timestamp;

        // Update icon offsets for animation - skip track base and rails (indices 0,1 per route)
        polylinesRef.current.forEach((polyline, index) => {
          // Each route has 3 polylines: trackBase (0), trackRails (1), flowingDots (2)
          // Only animate the flowing dots (every 3rd starting from index 2)
          if (index % 3 === 2) {
            const speed = 100; // Animation speed
            const dashOffset = ((offsetRef.current * speed) / 100) % 30;
            const icons = polyline.get('icons');
            if (icons && icons[0]) {
              icons[0].offset = `${dashOffset}%`;
              polyline.set('icons', icons);
            }
          }
        });
      }
      animationRef.current = requestAnimationFrame(animate);
    };

    animationRef.current = requestAnimationFrame(animate);

    // Cleanup
    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
      polylinesRef.current.forEach((polyline) => polyline.setMap(null));
      polylinesRef.current = [];
    };
  }, [map, routes]);

  return null;
}
