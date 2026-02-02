'use client';

import { useEffect, useRef, useState } from 'react';
import { EmploymentHotspot, CompanyInvestment } from '@/lib/types';
import { COLORS } from '@/lib/constants';
import { EmploymentTimeView } from '@/store/useLayerStore';
import { useMapStore } from '@/store/useMapStore';

interface EmploymentLayerProps {
  semiHotspots: EmploymentHotspot[];
  otherHotspots: EmploymentHotspot[];
  futureCompany?: CompanyInvestment;
  timeView: EmploymentTimeView;
  map: google.maps.Map;
}

// Factory function to create the overlay class when google is available
function createAnimatedMarkerOverlay(company: CompanyInvestment, onClick: () => void) {
  class AnimatedMarkerOverlay extends google.maps.OverlayView {
    private position: google.maps.LatLng;
    private div: HTMLDivElement | null = null;
    private company: CompanyInvestment;
    private onClick: () => void;

    constructor(position: google.maps.LatLngLiteral, companyData: CompanyInvestment, onClickHandler: () => void) {
      super();
      this.position = new google.maps.LatLng(position.lat, position.lng);
      this.company = companyData;
      this.onClick = onClickHandler;
    }

    onAdd() {
      this.div = document.createElement('div');
      this.div.className = 'future-employment-marker';
      this.div.innerHTML = `
        <div class="future-marker-container">
          <div class="future-marker-pulse"></div>
          <div class="future-marker-pulse future-marker-pulse-delay"></div>
          <div class="future-marker-core">
            <img src="${this.company.logo}" alt="${this.company.name}" class="future-marker-logo" />
          </div>
          <div class="future-marker-label">
            <span class="future-marker-badge">FUTURE</span>
          </div>
        </div>
      `;

      // Add click handler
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
        this.div.style.zIndex = '100';
      }
    }

    onRemove() {
      if (this.div) {
        this.div.parentNode?.removeChild(this.div);
        this.div = null;
      }
    }
  }

  return new AnimatedMarkerOverlay(company.position, company, onClick);
}

export function EmploymentLayer({
  semiHotspots,
  otherHotspots,
  futureCompany,
  timeView,
  map
}: EmploymentLayerProps) {
  const selectCompany = useMapStore((state) => state.selectCompany);
  const circlesRef = useRef<google.maps.Circle[]>([]);
  const overlayRef = useRef<google.maps.OverlayView | null>(null);
  const [stylesInjected, setStylesInjected] = useState(false);

  // Inject CSS styles for the animated marker
  useEffect(() => {
    if (stylesInjected) return;

    const styleId = 'future-employment-marker-styles';
    if (document.getElementById(styleId)) {
      setStylesInjected(true);
      return;
    }

    const style = document.createElement('style');
    style.id = styleId;
    style.textContent = `
      .future-employment-marker {
        pointer-events: auto;
        cursor: pointer;
      }

      .future-marker-container {
        position: relative;
        display: flex;
        flex-direction: column;
        align-items: center;
      }

      .future-marker-pulse {
        position: absolute;
        width: 80px;
        height: 80px;
        border-radius: 50%;
        background: radial-gradient(circle, rgba(251, 185, 49, 0.4) 0%, rgba(251, 185, 49, 0) 70%);
        animation: futurePulse 2s ease-out infinite;
      }

      .future-marker-pulse-delay {
        animation-delay: 1s;
      }

      @keyframes futurePulse {
        0% {
          transform: scale(0.8);
          opacity: 1;
        }
        100% {
          transform: scale(2.5);
          opacity: 0;
        }
      }

      .future-marker-core {
        position: relative;
        width: 48px;
        height: 48px;
        border-radius: 50%;
        background: linear-gradient(135deg, #1a1a2e 0%, #16162a 100%);
        border: 3px solid #fbb931;
        display: flex;
        align-items: center;
        justify-content: center;
        box-shadow:
          0 0 20px rgba(251, 185, 49, 0.5),
          0 0 40px rgba(251, 185, 49, 0.3),
          inset 0 0 15px rgba(251, 185, 49, 0.1);
        animation: coreGlow 1.5s ease-in-out infinite alternate;
        z-index: 2;
      }

      @keyframes coreGlow {
        0% {
          box-shadow:
            0 0 20px rgba(251, 185, 49, 0.5),
            0 0 40px rgba(251, 185, 49, 0.3),
            inset 0 0 15px rgba(251, 185, 49, 0.1);
          border-color: #fbb931;
        }
        100% {
          box-shadow:
            0 0 30px rgba(251, 185, 49, 0.8),
            0 0 60px rgba(251, 185, 49, 0.5),
            inset 0 0 20px rgba(251, 185, 49, 0.2);
          border-color: #ffd700;
        }
      }

      .future-marker-logo {
        width: 28px;
        height: 28px;
        object-fit: contain;
        filter: brightness(0) invert(1);
      }

      .future-marker-label {
        margin-top: 8px;
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 2px;
        white-space: nowrap;
      }

      .future-marker-badge {
        background: linear-gradient(135deg, #fbb931 0%, #e85d4c 100%);
        color: #0f0f1a;
        font-size: 9px;
        font-weight: 700;
        padding: 2px 6px;
        border-radius: 4px;
        letter-spacing: 1px;
        animation: badgePulse 2s ease-in-out infinite;
      }

      @keyframes badgePulse {
        0%, 100% {
          opacity: 1;
          transform: scale(1);
        }
        50% {
          opacity: 0.8;
          transform: scale(1.05);
        }
      }

    `;
    document.head.appendChild(style);
    setStylesInjected(true);
  }, [stylesInjected]);

  useEffect(() => {
    // Create semiconductor hotspot circles
    semiHotspots.forEach((hotspot) => {
      const circle = new google.maps.Circle({
        center: hotspot.position,
        radius: 500 + hotspot.intensity * 1000,
        fillColor: COLORS.layers.employmentSemi,
        fillOpacity: 0.2 + hotspot.intensity * 0.3,
        strokeColor: COLORS.layers.employmentSemi,
        strokeOpacity: 0.8,
        strokeWeight: 2,
        zIndex: 60 + Math.round(hotspot.intensity * 10),
        map,
      });
      circlesRef.current.push(circle);
    });

    // Create other industry hotspot circles
    otherHotspots.forEach((hotspot) => {
      const circle = new google.maps.Circle({
        center: hotspot.position,
        radius: 400 + hotspot.intensity * 800,
        fillColor: COLORS.layers.employmentOther,
        fillOpacity: 0.2 + hotspot.intensity * 0.3,
        strokeColor: COLORS.layers.employmentOther,
        strokeOpacity: 0.8,
        strokeWeight: 2,
        zIndex: 55 + Math.round(hotspot.intensity * 10),
        map,
      });
      circlesRef.current.push(circle);
    });

    // Cleanup on unmount
    return () => {
      circlesRef.current.forEach((circle) => {
        circle.setMap(null);
      });
      circlesRef.current = [];
    };
  }, [map, semiHotspots, otherHotspots]);

  // Handle future marker overlay
  useEffect(() => {
    // Remove existing overlay if any
    if (overlayRef.current) {
      overlayRef.current.setMap(null);
      overlayRef.current = null;
    }

    // Only show when timeView is 'future' and we have the company data
    if (timeView === 'future' && futureCompany) {
      overlayRef.current = createAnimatedMarkerOverlay(futureCompany, () => {
        selectCompany(futureCompany);
      });
      overlayRef.current.setMap(map);
    }

    return () => {
      if (overlayRef.current) {
        overlayRef.current.setMap(null);
        overlayRef.current = null;
      }
    };
  }, [map, timeView, futureCompany, selectCompany]);

  return null;
}
