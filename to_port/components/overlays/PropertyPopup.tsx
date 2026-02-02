'use client';

import { OverlayBackdrop } from './OverlayBackdrop';
import { useUIStore } from '@/store/useUIStore';
import { getOwnedProperty } from '@/data';
import { formatCurrency } from '@/lib/utils';

export function PropertyPopup() {
  const activeOverlay = useUIStore((state) => state.activeOverlay);
  const selectedPropertyId = useUIStore((state) => state.selectedPropertyId);
  const closeOverlay = useUIStore((state) => state.closeOverlay);

  if (activeOverlay !== 'property' || !selectedPropertyId) return null;

  const ownedLandmark = getOwnedProperty(selectedPropertyId);
  if (!ownedLandmark) return null;

  const property = ownedLandmark.property;

  return (
    <OverlayBackdrop>
      <div className="bg-bg-secondary border border-border-primary rounded-xl max-w-lg w-full mx-4 animate-fade-in">
        {/* Header */}
        <div className="flex items-center justify-between p-5 border-b border-border-primary">
          <h2 className="text-xl font-semibold text-white flex items-center gap-2">
            <span className="w-4 h-4 rounded-full bg-moha-gold ring-2 ring-moha-orange" />
            <span>My Property</span>
          </h2>
          <button
            onClick={closeOverlay}
            className="w-8 h-8 flex items-center justify-center text-text-muted hover:text-white transition-colors"
            aria-label="Close"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>

        {/* Content */}
        <div className="p-5">
          {/* Property name and address */}
          <div className="mb-5">
            <h3 className="text-lg font-semibold text-white mb-1">{ownedLandmark.name}</h3>
            <p className="text-sm text-text-muted">{property.addressJp}</p>
            <p className="text-xs text-text-secondary mt-1">MAPCODE: {property.mapcode}</p>
          </div>

          {/* Value section */}
          <div className="bg-gradient-to-r from-moha-gold/20 to-moha-orange/20 border border-moha-gold/30 rounded-lg p-4 mb-5">
            <div className="text-xs text-text-muted mb-1">Purchase Price</div>
            <div className="flex items-baseline gap-2">
              <span className="text-3xl font-bold text-moha-gold font-mono">
                {formatCurrency(property.price)}
              </span>
            </div>
            {property.acquisitionDate && (
              <div className="text-xs text-text-muted mt-2">
                Acquisition Date: {property.acquisitionDate}
              </div>
            )}
          </div>

          {/* Details grid */}
          <div className="grid grid-cols-2 gap-3">
            <PropertyStat label="Layout" value={property.layout} />
            <PropertyStat
              label="Lot Size"
              value={`${property.lotSizeTsubo.toFixed(2)} tsubo`}
              sub={`${property.lotSizeSqm.toFixed(2)} m²`}
            />
            {property.buildingSizeTsubo && property.buildingSizeSqm && (
              <PropertyStat
                label="Building Size"
                value={`${property.buildingSizeTsubo.toFixed(2)} tsubo`}
                sub={`${property.buildingSizeSqm.toFixed(2)} m²`}
              />
            )}
          </div>

          {/* PDF Link Button */}
          <div className="mt-5">
            <a
              href={property.pdfUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 w-full py-3 px-4 bg-moha-gold hover:bg-moha-orange text-bg-primary font-semibold rounded-lg transition-colors"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                <polyline points="14 2 14 8 20 8" />
                <line x1="16" y1="13" x2="8" y2="13" />
                <line x1="16" y1="17" x2="8" y2="17" />
                <polyline points="10 9 9 9 8 9" />
              </svg>
              View Property Document (PDF)
            </a>
          </div>
        </div>
      </div>
    </OverlayBackdrop>
  );
}

interface PropertyStatProps {
  label: string;
  value: string;
  sub?: string;
}

function PropertyStat({ label, value, sub }: PropertyStatProps) {
  return (
    <div className="bg-bg-tertiary border border-border-primary rounded-lg p-3">
      <div className="text-xs text-text-muted mb-1">{label}</div>
      <div className="text-sm font-medium text-white">{value}</div>
      {sub && <div className="text-xs text-text-secondary">{sub}</div>}
    </div>
  );
}
