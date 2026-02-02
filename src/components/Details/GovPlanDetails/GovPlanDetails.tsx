'use client';

import React, { forwardRef } from 'react';
import { Building2, Plane, MapPin, Route, ExternalLink } from 'lucide-react';
import './GovPlanDetails.css';

/* ==================== Types ==================== */

export interface Reference {
  url: string;
  label?: string;
}

export interface Anchor {
  id: string;
  name: string;
  nameJp: string;
  type: 'city-center' | 'factory' | 'airport';
}

export interface Circle {
  id: string;
  name: string;
  nameJp: string;
  color: string;
  description: string[];
  ref?: Reference;
}

export interface Corridor {
  id: string;
  name: string;
  nameJp: string;
  color: string;
  purpose: string;
  ref?: Reference;
}

export interface GovPlanDetailsProps {
  /** Key location anchors */
  anchors: Anchor[];
  /** TSMC impact zone circle data */
  tsmcCircle?: Circle;
  /** Airport development zone circle data */
  airportCircle?: Circle;
  /** Road corridor data */
  corridors: Corridor[];
  /** Custom class name */
  className?: string;
}

/* ==================== Helper Components ==================== */

function AnchorIcon({ type }: { type: Anchor['type'] }) {
  switch (type) {
    case 'city-center':
      return <MapPin className="gov-plan__icon gov-plan__icon--amber" />;
    case 'factory':
      return <Building2 className="gov-plan__icon gov-plan__icon--red" />;
    case 'airport':
      return <Plane className="gov-plan__icon gov-plan__icon--blue" />;
  }
}

function ReferenceLink({ reference, className = '' }: { reference: Reference; className?: string }) {
  return (
    <a
      href={reference.url}
      target="_blank"
      rel="noopener noreferrer"
      className={`gov-plan__ref-link ${className}`}
      title={`Source: ${reference.label || reference.url}`}
    >
      (ref)
      <ExternalLink className="gov-plan__external-icon" />
    </a>
  );
}

/* ==================== Component ==================== */

export const GovPlanDetails = forwardRef<HTMLDivElement, GovPlanDetailsProps>(
  ({ anchors, tsmcCircle, airportCircle, corridors, className = '' }, ref) => {
    return (
      <div ref={ref} className={`gov-plan ${className}`}>
        {/* Header */}
        <div className="gov-plan__header">
          <h2 className="gov-plan__title">Government infrastructure plan</h2>
          <p className="gov-plan__subtitle">10-Minute / 20-Minute Concept (10 / 20)</p>
        </div>

        {/* Plan Overview */}
        <div className="gov-plan__overview">
          <h4 className="gov-plan__section-label gov-plan__section-label--amber">Plan overview</h4>
          <div className="gov-plan__overview-content">
            <p><span className="gov-plan__highlight">10 Minutes:</span> City Center to Highway IC</p>
            <p><span className="gov-plan__highlight">20 Minutes:</span> City Center to Kumamoto Airport</p>
          </div>
        </div>

        {/* Key Locations */}
        <div className="gov-plan__section">
          <h3 className="gov-plan__section-title">Key locations</h3>
          {anchors.map((anchor) => (
            <div key={anchor.id} className="gov-plan__anchor-card">
              <AnchorIcon type={anchor.type} />
              <div>
                <p className="gov-plan__anchor-name">{anchor.name}</p>
                <p className="gov-plan__anchor-name-jp">{anchor.nameJp}</p>
              </div>
            </div>
          ))}
        </div>

        {/* TSMC Impact Zone */}
        {tsmcCircle && (
          <div className="gov-plan__section">
            <h3 className="gov-plan__section-title gov-plan__section-title--with-indicator">
              <span
                className="gov-plan__indicator"
                style={{ backgroundColor: tsmcCircle.color }}
              />
              {tsmcCircle.name}
              {tsmcCircle.ref && <ReferenceLink reference={tsmcCircle.ref} />}
            </h3>
            <div className="gov-plan__circle-card">
              <p className="gov-plan__circle-name-jp">{tsmcCircle.nameJp}</p>
              <ul className="gov-plan__circle-list">
                {tsmcCircle.description.map((item, index) => (
                  <li key={index} className="gov-plan__circle-item">
                    {item.startsWith('') ? (
                      <span className="gov-plan__circle-item--primary">{item}</span>
                    ) : (
                      <span>
                        <span className="gov-plan__bullet gov-plan__bullet--red"></span> {item}
                      </span>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}

        {/* Airport Development Zone */}
        {airportCircle && (
          <div className="gov-plan__section">
            <h3 className="gov-plan__section-title gov-plan__section-title--with-indicator">
              <span
                className="gov-plan__indicator"
                style={{ backgroundColor: airportCircle.color }}
              />
              {airportCircle.name}
              {airportCircle.ref && <ReferenceLink reference={airportCircle.ref} />}
            </h3>
            <div className="gov-plan__circle-card">
              <p className="gov-plan__circle-name-jp">{airportCircle.nameJp}</p>
              <ul className="gov-plan__circle-list">
                {airportCircle.description.map((item, index) => (
                  <li key={index} className="gov-plan__circle-item">
                    {item.startsWith('') ? (
                      <span className="gov-plan__circle-item--primary">{item}</span>
                    ) : (
                      <span>
                        <span className="gov-plan__bullet gov-plan__bullet--blue"></span> {item}
                      </span>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}

        {/* New Road Corridors */}
        <div className="gov-plan__section">
          <h3 className="gov-plan__section-title gov-plan__section-title--with-icon">
            <Route className="gov-plan__section-icon" />
            New road corridors
          </h3>

          {corridors.map((corridor) => (
            <div key={corridor.id} className="gov-plan__corridor-card">
              <div className="gov-plan__corridor-header">
                <span
                  className="gov-plan__indicator"
                  style={{ backgroundColor: corridor.color }}
                />
                <div className="gov-plan__corridor-info">
                  <div className="gov-plan__corridor-title-row">
                    <p className="gov-plan__corridor-name">{corridor.name}</p>
                    {corridor.ref && <ReferenceLink reference={corridor.ref} />}
                  </div>
                  <p className="gov-plan__corridor-name-jp">{corridor.nameJp}</p>
                </div>
              </div>
              <p className="gov-plan__corridor-purpose">{corridor.purpose}</p>
            </div>
          ))}
        </div>

        {/* Legend */}
        <div className="gov-plan__legend">
          <h4 className="gov-plan__legend-title">Map legend</h4>
          <div className="gov-plan__legend-items">
            <div className="gov-plan__legend-item">
              <span className="gov-plan__legend-dot gov-plan__legend-dot--red" />
              <span className="gov-plan__legend-label">TSMC Semiconductor Hub Zone</span>
            </div>
            <div className="gov-plan__legend-item">
              <span className="gov-plan__legend-dot gov-plan__legend-dot--blue" />
              <span className="gov-plan__legend-label">Airport Development Zone</span>
            </div>
            <div className="gov-plan__legend-item">
              <span className="gov-plan__legend-line gov-plan__legend-line--amber" />
              <span className="gov-plan__legend-label">North Liaison Road</span>
            </div>
            <div className="gov-plan__legend-item">
              <span className="gov-plan__legend-line gov-plan__legend-line--cyan" />
              <span className="gov-plan__legend-label">Airport Liaison Road</span>
            </div>
            <div className="gov-plan__legend-item">
              <span className="gov-plan__legend-line gov-plan__legend-line--green" />
              <span className="gov-plan__legend-label">Middle Kyushu Expressway</span>
            </div>
          </div>
        </div>
      </div>
    );
  }
);

GovPlanDetails.displayName = 'GovPlanDetails';
