'use client';

import React, { forwardRef } from 'react';
import './EmptyState.css';

/* ==================== Types ==================== */

export interface EmptyStateProps {
  /** Logo image source URL */
  logoSrc?: string;
  /** Alt text for the logo */
  logoAlt?: string;
  /** Main title text */
  title?: string;
  /** Description text */
  description?: string;
}

/* ==================== Component ==================== */

export const EmptyState = forwardRef<HTMLDivElement, EmptyStateProps>(
  (
    {
      logoSrc = '/logo.svg',
      logoAlt = 'Logo',
      title = 'Select a Region or Landmark',
      description = 'Click on a town region or landmark marker on the map to view detailed statistics.',
    },
    ref
  ) => {
    return (
      <div ref={ref} className="empty-state">
        <div className="empty-state__logo">
          <img src={logoSrc} alt={logoAlt} width={48} height={48} />
        </div>
        <h3 className="empty-state__title">{title}</h3>
        <p className="empty-state__description">{description}</p>
      </div>
    );
  }
);

EmptyState.displayName = 'EmptyState';
