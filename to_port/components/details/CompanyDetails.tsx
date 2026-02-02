'use client';

import { useMapStore } from '@/store/useMapStore';
import { ArrowLeft, ExternalLink, Building2, DollarSign } from 'lucide-react';
import Image from 'next/image';

export function CompanyDetails() {
  const selectedCompany = useMapStore((state) => state.selectedCompany);
  const selectCompany = useMapStore((state) => state.selectCompany);

  if (!selectedCompany) return null;

  return (
    <div className="space-y-4">
      {/* Back button */}
      <button
        onClick={() => selectCompany(null)}
        className="flex items-center gap-2 text-sm text-text-muted hover:text-text-primary transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Back to Overview</span>
      </button>

      {/* Header with Logo */}
      <div className="flex items-center gap-4">
        <div className="w-16 h-16 bg-white rounded-lg p-2 flex items-center justify-center">
          <Image
            src={selectedCompany.logo}
            alt={selectedCompany.name}
            width={48}
            height={48}
            className="object-contain"
          />
        </div>
        <div>
          <h2 className="text-lg font-semibold text-text-primary">{selectedCompany.name}</h2>
          {selectedCompany.nameJp && (
            <p className="text-sm text-text-muted">{selectedCompany.nameJp}</p>
          )}
        </div>
      </div>

      {/* Investment Size */}
      <div className="p-3 rounded-lg bg-bg-primary border border-border-primary">
        <div className="flex items-center gap-2 mb-2">
          <DollarSign className="w-4 h-4 text-moha-gold" />
          <span className="text-xs font-semibold text-text-muted uppercase tracking-wider">
            Total Investment
          </span>
        </div>
        <p className="text-lg font-semibold text-moha-gold">{selectedCompany.investmentSize}</p>
      </div>

      {/* Investment Details */}
      {selectedCompany.investmentDetails && selectedCompany.investmentDetails.length > 0 && (
        <div className="space-y-2">
          <h3 className="text-xs font-semibold text-text-muted uppercase tracking-wider flex items-center gap-2">
            <Building2 className="w-4 h-4" />
            Investment Breakdown
          </h3>
          <div className="p-3 rounded-lg bg-bg-primary border border-border-primary">
            <ul className="space-y-2">
              {selectedCompany.investmentDetails.map((detail, index) => (
                <li key={index} className="text-sm text-text-muted flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-moha-gold mt-1.5 flex-shrink-0" />
                  <span>{detail}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}

      {/* Source Links */}
      <div className="space-y-2">
        <h3 className="text-xs font-semibold text-text-muted uppercase tracking-wider">
          Sources
        </h3>
        <div className="space-y-2">
          <a
            href={selectedCompany.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 p-3 rounded-lg bg-bg-primary border border-border-primary hover:border-moha-gold/50 transition-colors group"
          >
            <ExternalLink className="w-4 h-4 text-text-muted group-hover:text-moha-gold" />
            <span className="text-sm text-text-muted group-hover:text-moha-gold">
              View on Google Maps
            </span>
          </a>
          {selectedCompany.ref && (
            <a
              href={selectedCompany.ref.url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 p-3 rounded-lg bg-bg-primary border border-border-primary hover:border-moha-gold/50 transition-colors group"
            >
              <ExternalLink className="w-4 h-4 text-text-muted group-hover:text-moha-gold" />
              <span className="text-sm text-text-muted group-hover:text-moha-gold">
                {selectedCompany.ref.label || 'Investment Reference'}
              </span>
            </a>
          )}
          {selectedCompany.investorRefs && selectedCompany.investorRefs.length > 0 && (
            <>
              {selectedCompany.investorRefs.map((investorRef, index) => (
                <a
                  key={index}
                  href={investorRef.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 p-3 rounded-lg bg-bg-primary border border-border-primary hover:border-moha-gold/50 transition-colors group"
                >
                  <ExternalLink className="w-4 h-4 text-text-muted group-hover:text-moha-gold" />
                  <span className="text-sm text-text-muted group-hover:text-moha-gold">
                    {investorRef.label || investorRef.name}
                  </span>
                </a>
              ))}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
