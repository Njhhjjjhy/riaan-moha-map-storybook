'use client';

import React, { forwardRef } from 'react';
import { ArrowLeft, ExternalLink, MapPin, Sparkles, Target } from 'lucide-react';
import './FutureCircleDetails.css';

/* ==================== Types ==================== */

export interface DataReference {
  url: string;
  label?: string;
}

export interface LatLng {
  lat: number;
  lng: number;
}

export interface FutureCircle {
  /** Unique identifier */
  id: string;
  /** Display name */
  name: string;
  /** Japanese name */
  nameJp?: string;
  /** Center coordinates */
  center: LatLng;
  /** Radius in kilometers */
  radiusKm: number;
  /** Circle color for styling */
  color: string;
  /** Description points */
  description?: string[];
  /** Reference link */
  ref?: DataReference;
}

export interface FutureCircleDetailsProps {
  /** Future circle data */
  circle: FutureCircle;
  /** Callback when back button is clicked */
  onBack?: () => void;
}

/* ==================== Component ==================== */

export const FutureCircleDetails = forwardRef<HTMLDivElement, FutureCircleDetailsProps>(
  ({ circle, onBack }, ref) => {
    return (
      <div ref={ref} className="future-circle-details">
        {/* Back button */}
        {onBack && (
          <button onClick={onBack} className="future-circle-details__back-btn">
            <ArrowLeft className="future-circle-details__back-icon" />
            <span>Back to Overview</span>
          </button>
        )}

        {/* Header with sparkle icon */}
        <div className="future-circle-details__header">
          <div
            className="future-circle-details__icon-container"
            style={{ backgroundColor: `${circle.color}20` }}
          >
            <Sparkles
              className="future-circle-details__sparkle-icon"
              style={{ color: circle.color }}
            />
          </div>
          <div className="future-circle-details__title-group">
            <span className="future-circle-details__badge">Future</span>
            <h2 className="future-circle-details__name">{circle.name}</h2>
            {circle.nameJp && (
              <p className="future-circle-details__name-jp">{circle.nameJp}</p>
            )}
          </div>
        </div>

        {/* Zone Info */}
        <div className="future-circle-details__zone-card">
          <div className="future-circle-details__zone-header">
            <Target
              className="future-circle-details__icon"
              style={{ color: circle.color }}
            />
            <span>Development Zone</span>
          </div>
          <div className="future-circle-details__zone-content">
            <div className="future-circle-details__zone-radius">
              <p
                className="future-circle-details__radius-value"
                style={{ color: circle.color }}
              >
                {circle.radiusKm} km
              </p>
              <p className="future-circle-details__radius-label">Radius</p>
            </div>
            <div className="future-circle-details__zone-divider" />
            <div className="future-circle-details__zone-coords">
              <MapPin className="future-circle-details__coord-icon" />
              <div className="future-circle-details__coord-values">
                <p>{circle.center.lat.toFixed(4)}°N</p>
                <p>{circle.center.lng.toFixed(4)}°E</p>
              </div>
            </div>
          </div>
        </div>

        {/* Description */}
        {circle.description && circle.description.length > 0 && (
          <div className="future-circle-details__section">
            <h3 className="future-circle-details__section-title">
              <Sparkles className="future-circle-details__section-icon" />
              Future Development Plans
            </h3>
            <div className="future-circle-details__plans-card">
              <ul className="future-circle-details__plans-list">
                {circle.description.map((desc, index) => (
                  <li key={index} className="future-circle-details__plan-item">
                    <span
                      className="future-circle-details__bullet"
                      style={{ backgroundColor: circle.color }}
                    />
                    <span>{desc}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}

        {/* Source Links */}
        {circle.ref && (
          <div className="future-circle-details__section">
            <h3 className="future-circle-details__section-title">Sources</h3>
            <a
              href={circle.ref.url}
              target="_blank"
              rel="noopener noreferrer"
              className="future-circle-details__link"
            >
              <ExternalLink className="future-circle-details__link-icon" />
              <span>{circle.ref.label || 'Reference'}</span>
            </a>
          </div>
        )}
      </div>
    );
  }
);

FutureCircleDetails.displayName = 'FutureCircleDetails';
