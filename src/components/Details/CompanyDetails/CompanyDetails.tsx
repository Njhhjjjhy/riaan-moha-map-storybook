'use client';

import React, { forwardRef } from 'react';
import { ArrowLeft, ExternalLink, Building2, DollarSign } from 'lucide-react';
import './CompanyDetails.css';

/* ==================== Types ==================== */

export interface InvestorReference {
  name: string;
  url: string;
  label?: string;
}

export interface DataReference {
  url: string;
  label?: string;
}

export interface CompanyDetailsProps {
  /** Company name */
  name: string;
  /** Japanese name */
  nameJp?: string;
  /** Company logo URL */
  logo: string;
  /** Investment amount display string */
  investmentSize: string;
  /** Investment breakdown details */
  investmentDetails?: string[];
  /** Google Maps URL for location */
  googleMapsUrl: string;
  /** Main reference link */
  ref?: DataReference;
  /** Investor reference links */
  investorRefs?: InvestorReference[];
  /** Callback when back button is clicked */
  onBack?: () => void;
}

/* ==================== Component ==================== */

export const CompanyDetails = forwardRef<HTMLDivElement, CompanyDetailsProps>(
  (
    {
      name,
      nameJp,
      logo,
      investmentSize,
      investmentDetails,
      googleMapsUrl,
      ref: mainRef,
      investorRefs,
      onBack,
    },
    forwardedRef
  ) => {
    return (
      <div ref={forwardedRef} className="company-details">
        {/* Back button */}
        {onBack && (
          <button onClick={onBack} className="company-details__back-btn">
            <ArrowLeft className="company-details__back-icon" />
            <span>Back to Overview</span>
          </button>
        )}

        {/* Header with Logo */}
        <div className="company-details__header">
          <div className="company-details__logo-container">
            <img
              src={logo}
              alt={name}
              className="company-details__logo"
              width={48}
              height={48}
            />
          </div>
          <div className="company-details__title-group">
            <h2 className="company-details__name">{name}</h2>
            {nameJp && <p className="company-details__name-jp">{nameJp}</p>}
          </div>
        </div>

        {/* Investment Size */}
        <div className="company-details__investment-card">
          <div className="company-details__card-header">
            <DollarSign className="company-details__card-icon company-details__card-icon--gold" />
            <span className="company-details__card-label">Total Investment</span>
          </div>
          <p className="company-details__investment-value">{investmentSize}</p>
        </div>

        {/* Investment Details */}
        {investmentDetails && investmentDetails.length > 0 && (
          <div className="company-details__section">
            <h3 className="company-details__section-title">
              <Building2 className="company-details__section-icon" />
              Investment Breakdown
            </h3>
            <div className="company-details__breakdown-card">
              <ul className="company-details__breakdown-list">
                {investmentDetails.map((detail, index) => (
                  <li key={index} className="company-details__breakdown-item">
                    <span className="company-details__bullet" />
                    <span>{detail}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}

        {/* Source Links */}
        <div className="company-details__section">
          <h3 className="company-details__section-title">Sources</h3>
          <div className="company-details__links">
            <a
              href={googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="company-details__link"
            >
              <ExternalLink className="company-details__link-icon" />
              <span>View on Google Maps</span>
            </a>
            {mainRef && (
              <a
                href={mainRef.url}
                target="_blank"
                rel="noopener noreferrer"
                className="company-details__link"
              >
                <ExternalLink className="company-details__link-icon" />
                <span>{mainRef.label || 'Investment Reference'}</span>
              </a>
            )}
            {investorRefs &&
              investorRefs.map((investorRef, index) => (
                <a
                  key={index}
                  href={investorRef.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="company-details__link"
                >
                  <ExternalLink className="company-details__link-icon" />
                  <span>{investorRef.label || investorRef.name}</span>
                </a>
              ))}
          </div>
        </div>
      </div>
    );
  }
);

CompanyDetails.displayName = 'CompanyDetails';
