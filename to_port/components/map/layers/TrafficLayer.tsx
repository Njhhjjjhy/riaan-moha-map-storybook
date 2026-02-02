'use client';

import { useEffect, useRef } from 'react';
import { TrafficRoute } from '@/lib/types';
import { COLORS } from '@/lib/constants';

interface TrafficLayerProps {
  routes: TrafficRoute[];
  map: google.maps.Map;
}

const levelStyles = {
  high: { color: COLORS.layers.trafficHigh, weight: 6, opacity: 0.8 },
  medium: { color: COLORS.layers.trafficMedium, weight: 5, opacity: 0.8 },
  low: { color: COLORS.layers.trafficLow, weight: 4, opacity: 0.8 },
};

const animationSpeeds = {
  high: 80,
  medium: 120,
  low: 180,
};

export function TrafficLayer({ routes, map }: TrafficLayerProps) {
  const polylinesRef = useRef<google.maps.Polyline[]>([]);
  const animationRef = useRef<number | null>(null);
  const offsetRef = useRef(0);

  useEffect(() => {
    // Create polylines
    routes.forEach((route) => {
      const style = levelStyles[route.level];
      const polyline = new google.maps.Polyline({
        path: route.path,
        strokeColor: style.color,
        strokeWeight: style.weight,
        strokeOpacity: 0,
        zIndex: route.level === 'high' ? 30 : route.level === 'medium' ? 20 : 10,
        icons: [
          {
            icon: {
              path: google.maps.SymbolPath.CIRCLE,
              scale: route.level === 'high' ? 4 : route.level === 'medium' ? 3 : 2.5,
              fillColor: style.color,
              fillOpacity: style.opacity,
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
              scale: style.weight * 0.8,
              strokeColor: style.color,
              strokeOpacity: 0.3,
              strokeWeight: style.weight,
            },
            offset: '0',
            repeat: '1px',
          },
        ],
        map,
      });
      polylinesRef.current.push(polyline);
    });

    // Animation loop
    let lastTime = 0;
    const animate = (timestamp: number) => {
      if (timestamp - lastTime > 50) {
        offsetRef.current = (offsetRef.current + 1) % 100;
        lastTime = timestamp;

        // Update icon offsets for animation
        polylinesRef.current.forEach((polyline, index) => {
          const route = routes[index];
          const speed = animationSpeeds[route.level];
          const dashOffset = ((offsetRef.current * speed) / 100) % 30;
          const icons = polyline.get('icons');
          if (icons && icons[0]) {
            icons[0].offset = `${dashOffset}%`;
            polyline.set('icons', icons);
          }
        });
      }
      animationRef.current = requestAnimationFrame(animate);
    };

    animationRef.current = requestAnimationFrame(animate);

    // Cleanup on unmount
    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
      polylinesRef.current.forEach((polyline) => {
        polyline.setMap(null);
      });
      polylinesRef.current = [];
    };
  }, [map, routes]);

  return null;
}
