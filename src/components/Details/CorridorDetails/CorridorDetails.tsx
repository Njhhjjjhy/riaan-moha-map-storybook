'use client';

import React, { forwardRef } from 'react';
import { Route, ExternalLink, ArrowLeft, MapPin, Clock, Navigation } from 'lucide-react';
import './CorridorDetails.css';

/* ==================== Types ==================== */

export interface DataReference {
  url: string;
  label?: string;
}

export interface CorridorDistance {
  /** Distance in kilometers */
  km: number;
  /** Estimated travel time in minutes */
  minutes: number;
}

export interface Corridor {
  /** Unique corridor identifier */
  id: string;
  /** Display name */
  name: string;
  /** Japanese name */
  nameJp: string;
  /** Purpose description */
  purpose: string;
  /** Corridor color for styling */
  color: string;
  /** Reference link */
  ref?: DataReference;
}

export interface DestinationInfo {
  /** Origin point */
  from: string;
  /** Destination point */
  to: string;
  /** Icon type */
  icon: 'factory' | 'airport' | 'highway' | 'route';
}

export interface CorridorDetailsProps {
  /** Corridor data */
  corridor: Corridor;
  /** Distance information */
  distance?: CorridorDistance;
  /** Destination info (if not provided, will be derived from corridor id) */
  destinationInfo?: DestinationInfo;
  /** Callback when back button is clicked */
  onBack?: () => void;
}

/* ==================== Helper ==================== */

function getDefaultDestinationInfo(corridorId: string): DestinationInfo {
  switch (corridorId) {
    case 'north-liaison-road':
      return {
        from: 'Kumamoto City Center',
        to: 'JASM / TSMC Factory',
        icon: 'factory',
      };
    case 'airport-liaison-road':
      return {
        from: 'Kumamoto City Center',
        to: 'Kumamoto Airport',
        icon: 'airport',
      };
    case 'middle-kyushu-expressway':
      return {
        from: 'JASM / TSMC Factory',
        to: 'Kumamoto IC (North)',
        icon: 'highway',
      };
    default:
      return {
        from: 'Start',
        to: 'End',
        icon: 'route',
      };
  }
}

/* ==================== Component ==================== */

export const CorridorDetails = forwardRef<HTMLDivElement, CorridorDetailsProps>(
  ({ corridor, distance, destinationInfo, onBack }, ref) => {
    const destInfo = destinationInfo || getDefaultDestinationInfo(corridor.id);

    return (
      <div ref={ref} className="corridor-details">
        {/* Back button */}
        {onBack && (
          <button onClick={onBack} className="corridor-details__back-btn">
            <ArrowLeft className="corridor-details__back-icon" />
            <span>Back to Overview</span>
          </button>
        )}

        {/* Header */}
        <div className="corridor-details__header">
          <span
            className="corridor-details__indicator"
            style={{ backgroundColor: corridor.color }}
          />
          <div className="corridor-details__title-group">
            <h2 className="corridor-details__name">{corridor.name}</h2>
            <p className="corridor-details__name-jp">{corridor.nameJp}</p>
          </div>
        </div>

        {/* Route Info */}
        <div className="corridor-details__route-card">
          <div className="corridor-details__route-header">
            <Navigation className="corridor-details__icon" />
            <span>Route:</span>
          </div>

          <div className="corridor-details__route-path">
            <div className="corridor-details__route-markers">
              <MapPin className="corridor-details__marker corridor-details__marker--origin" />
              <div className="corridor-details__route-line" />
              <MapPin
                className="corridor-details__marker"
                style={{ color: corridor.color }}
              />
            </div>
            <div className="corridor-details__route-labels">
              <div className="corridor-details__route-point">
                <p className="corridor-details__point-name">{destInfo.from}</p>
                <p className="corridor-details__point-label">Origin</p>
              </div>
              <div className="corridor-details__route-point">
                <p className="corridor-details__point-name">{destInfo.to}</p>
                <p className="corridor-details__point-label">Destination</p>
              </div>
            </div>
          </div>
        </div>

        {/* Distance & Time */}
        {distance && (
          <div className="corridor-details__stats-grid">
            <div className="corridor-details__stat-card">
              <div className="corridor-details__stat-header">
                <Route className="corridor-details__icon" />
                <span>Distance</span>
              </div>
              <p className="corridor-details__stat-value">{distance.km} km</p>
            </div>
            <div className="corridor-details__stat-card">
              <div className="corridor-details__stat-header">
                <Clock className="corridor-details__icon" />
                <span>Est. Drive Time</span>
              </div>
              <p className="corridor-details__stat-value">{distance.minutes} min</p>
            </div>
          </div>
        )}

        {/* Purpose */}
        <div className="corridor-details__section">
          <h3 className="corridor-details__section-title">Purpose</h3>
          <div className="corridor-details__purpose-card">
            <p className="corridor-details__purpose-text">{corridor.purpose}</p>
          </div>
        </div>

        {/* Reference */}
        {corridor.ref && (
          <div className="corridor-details__section">
            <h3 className="corridor-details__section-title">Source</h3>
            <a
              href={corridor.ref.url}
              target="_blank"
              rel="noopener noreferrer"
              className="corridor-details__link"
            >
              <ExternalLink className="corridor-details__link-icon" />
              <span>{corridor.ref.label || corridor.ref.url}</span>
            </a>
          </div>
        )}

        {/* Map Legend Reminder */}
        <div className="corridor-details__legend">
          <h4 className="corridor-details__legend-title">Route Type</h4>
          <div className="corridor-details__legend-item">
            <span
              className="corridor-details__legend-line"
              style={{ backgroundColor: corridor.color }}
            />
            <span className="corridor-details__legend-label">{corridor.name}</span>
          </div>
          <p className="corridor-details__legend-hint">
            Click anywhere on the map to deselect
          </p>
        </div>
      </div>
    );
  }
);

CorridorDetails.displayName = 'CorridorDetails';
